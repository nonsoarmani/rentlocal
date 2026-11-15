// src/lib/deep-content.ts — extra, in-depth sections for machines where we want to out-do generic pages.
// Right now: boom lifts (the machine closest to page 1 in Search Console).
//
// Sources: price classes are a rough guide drawn from published U.S. rental cost guides (DOZR, updated 2026);
// safety points paraphrase OSHA's "Aerial Lifts" fact sheet (osha.gov/Publications/aerial-lifts-factsheet.pdf).
import { money, type Faq } from './content';

export interface DeepContent {
  intro: string; // one extra sentence with the alternative names people search for
  types: Array<{ name: string; summary: string; bestFor: string }>;
  powerNote: string;
  priceByHeight: Array<{ label: string; min: number; max: number }>;
  priceNote: string;
  choose: string[];
  safety: string[];
  safetyLink: { href: string; text: string };
  extraFaqs: Faq[];
}

/** Other names people type into Google for each machine. Used in intros and meta descriptions. */
export const EQUIPMENT_ALIASES: Record<string, string> = {
  'boom-lift-rental': 'man lift, aerial lift or cherry picker',
  'skid-steer-rental': 'skid loader or compact track loader',
  'mini-excavator-rental': 'compact excavator or mini digger',
  'excavator-rental': 'track hoe or digger',
  'telehandler-rental': 'telescopic handler',
  'scissor-lift-rental': 'aerial work platform',
};

export function getDeepContent(slug: string, city: string): DeepContent | null {
  if (slug !== 'boom-lift-rental') return null;

  const priceByHeight = [
    { label: 'Small booms (about 30–40 ft)', min: 200, max: 400 },
    { label: 'Medium booms (about 40–60 ft)', min: 350, max: 700 },
    { label: 'Large booms (about 60–120 ft)', min: 600, max: 1500 },
    { label: 'Towable boom lifts', min: 150, max: 350 },
  ];

  return {
    intro:
      'A boom lift is also known as a man lift, aerial lift or cherry picker. It lifts a platform on an extending arm, so workers can reach high or hard-to-access areas for painting, roofing, signage, tree work, electrical and maintenance.',
    types: [
      {
        name: 'Articulating (knuckle) boom',
        summary: 'A jointed arm that bends, so it can reach up and over obstacles.',
        bestFor: 'Working around buildings, trees, equipment and other obstructions.',
      },
      {
        name: 'Telescopic (straight) boom',
        summary: 'An arm that extends in a straight line and usually gives the greatest horizontal reach.',
        bestFor: 'Open sites, high steel, and reaching far out to large exteriors.',
      },
      {
        name: 'Towable boom lift',
        summary: 'A compact lift towed behind a pickup truck. Lighter and cheaper to rent.',
        bestFor: 'Lower, lighter jobs such as tree work, signs and small exterior repairs.',
      },
    ],
    powerNote:
      'Electric lifts are quiet and produce no exhaust, so they suit indoor work on firm, level floors. Diesel or dual-fuel rough-terrain lifts with four-wheel drive are built for uneven outdoor ground.',
    priceByHeight,
    priceNote:
      'A rough guide based on published U.S. rental cost guides. Articulating booms often cost around 10–20% more than telescopic ones at the same reach. Weekly and 4-week rentals are much cheaper per day.',
    choose: [
      'Height: decide the highest point you must reach. Choose by working height, which is roughly the platform height plus about 6 feet of reach for the person standing on it, and add a safety margin.',
      'Outreach: if you must reach over a roof, a fence or a machine, check the horizontal outreach, not just the height. This is where an articulating boom helps.',
      'Ground: electric for indoor, firm floors; diesel or dual-fuel with four-wheel drive for mud, gravel or slopes.',
      'Access: measure gates, doorways and any tight spots. Towable lifts fit where a large self-propelled lift can’t.',
      'Time: if you need it for more than a few days, ask for weekly or 4-week pricing instead of stacking daily rentals.',
    ],
    safety: [
      'Only trained and authorized people may operate an aerial lift.',
      'Inspect the lift before each work shift. Never use one with a defect.',
      'Wear a body harness or restraining belt with a lanyard attached to the boom or basket.',
      'Treat overhead power lines as live and stay at least 10 feet away.',
      'If the lift has outriggers, set them on pads or on level, solid ground.',
      'Never climb on or lean over the guardrails, or use planks or ladders on the platform.',
    ],
    safetyLink: { href: 'https://www.osha.gov/Publications/aerial-lifts-factsheet.pdf', text: 'OSHA Aerial Lifts fact sheet' },
    extraFaqs: [
      {
        q: 'What is the difference between an articulating and a telescopic boom lift?',
        a: 'An articulating (knuckle) boom bends at joints, so it can reach up and over obstacles such as buildings, trees and equipment. A telescopic (straight) boom extends in a straight line and usually gives the greatest horizontal reach, which suits open sites and far-out, high work. Articulating models often cost around 10–20% more than telescopic ones at the same reach.',
      },
      {
        q: `How high a boom lift do I need for a job in ${city}?`,
        a: 'Work out the highest point you need to reach, then choose by working height, which is roughly the platform height plus about 6 feet of reach for the person on it. Add a safety margin, and check the horizontal outreach too if you must reach over obstacles. Give the supplier your height and outreach in your quote request.',
      },
      {
        q: `How much does it cost to rent a 40 ft or 60 ft boom lift in ${city}?`,
        a: `As a rough guide in the U.S., small booms (about 30–40 ft) run around ${money(200)}–${money(400)} per day and medium booms (about 40–60 ft) around ${money(350)}–${money(700)} per day. Larger booms of 60–120 ft cost more, roughly ${money(600)}–${money(1500)} per day. Weekly and 4-week rates are much cheaper per day, and final prices vary by supplier.`,
      },
      {
        q: 'Can I use a boom lift indoors or on rough ground?',
        a: 'Electric boom lifts are quiet and produce no exhaust, so they suit indoor work on firm, level floors. Diesel or dual-fuel rough-terrain models with four-wheel drive are made for uneven outdoor ground. Tell the supplier where it will be used so the right machine is sent, and check floor load limits for indoor jobs.',
      },
      {
        q: 'Do I need training or a harness to use a rented boom lift?',
        a: 'Yes. OSHA says only trained and authorized people may operate an aerial lift, and workers should wear a body harness or restraining belt with a lanyard attached to the boom or basket. Many suppliers ask for proof of training before they release a lift, so mention it when you request your quote.',
      },
    ],
  };
}
