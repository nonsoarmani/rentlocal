// src/pages/api/supplier.ts — receives "featured / exclusive supplier slot" inquiries from rental companies.
// They are stored in the same leads table (lead_type = 'supplier') so they show up in /admin/leads.
import type { APIRoute } from 'astro';
import { getAllEquipment } from '../../lib/db';
import { ensureLeadSchema, insertSupplierLead } from '../../lib/leads';
import { notifyNewSupplier } from '../../lib/notify';
import { slugify, stateFromCode } from '../../lib/us-states';

export const prerender = false;

const json = (body: object, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
const clean = (v: FormDataEntryValue | null, max = 200) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

const INTEREST: Record<string, string> = {
  exclusive: 'Exclusive slot (only supplier for a machine in my city)',
  featured: 'Featured supplier (shared, several cities or states)',
  not_sure: 'Not sure yet, tell me more',
};

export const POST: APIRoute = async ({ request, locals }) => {
  const wantsJson = (request.headers.get('accept') ?? '').includes('application/json');
  const fail = (error: string, status = 400) => (wantsJson ? json({ error }, status) : new Response(error, { status }));

  const form = await request.formData();
  if (clean(form.get('company_website'))) return wantsJson ? json({ ok: true }) : new Response(null, { status: 204 }); // honeypot

  if (form.get('consent') !== 'on') return fail('Please tick the box to agree to be contacted about your inquiry.');

  const company = clean(form.get('company'), 120);
  const name = clean(form.get('name'), 100);
  const phone = clean(form.get('phone'), 30);
  const email = clean(form.get('email'), 150);
  let website = clean(form.get('website'), 200);
  const stateCode = clean(form.get('state'), 2).toUpperCase();
  const cityText = clean(form.get('city_text'), 60);
  const interest = clean(form.get('interest'), 20);
  const message = clean(form.get('message'), 1000);

  if (!company || !name || !phone || !email || !stateCode || !cityText) return fail('Please fill in every required field.');
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return fail('Please enter a valid email address.');
  if (phone.replace(/\D/g, '').length < 7) return fail('Please enter a valid phone number.');
  if (!stateFromCode(stateCode)) return fail('Please choose a state.');
  const city_slug = slugify(cityText);
  if (!city_slug) return fail('Please enter your city.');
  if (website && !/^https?:\/\//i.test(website)) website = `https://${website}`;
  if (website && !/^https?:\/\/[^\s.]+\.[^\s]+$/i.test(website)) website = '';

  const db = locals.runtime.env.DB;
  try {
    await ensureLeadSchema(db);
    const equipment = await getAllEquipment(db);
    const chosen = form.getAll('machines').map((v) => String(v)).filter((slug) => equipment.some((e) => e.slug === slug));
    const names = chosen.map((slug) => equipment.find((e) => e.slug === slug)!.name);
    const details = [
      `Interested in: ${INTEREST[interest] ?? INTEREST.not_sure}`,
      `Machines they rent: ${names.length ? names.join(', ') : 'not specified'}`,
      message ? `Message: ${message}` : '',
    ].filter(Boolean).join('\n');

    await insertSupplierLead(db, {
      company, name, phone, email, website,
      state: stateCode,
      city_slug,
      equipment_slug: chosen[0] ?? 'any',
      details,
    });
    await notifyNewSupplier(locals.runtime.env, { company, name, phone, email, website, state: stateCode, city_slug, details }, new URL(request.url).origin);
  } catch (err) {
    console.error('supplier insert failed', err);
    return fail('We could not save your inquiry. Please try again.', 500);
  }

  if (wantsJson) return json({ ok: true });
  return new Response(null, { status: 303, headers: { Location: '/for-rental-companies?sent=1#apply' } });
};
