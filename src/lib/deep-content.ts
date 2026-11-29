// src/lib/deep-content.ts — extra, in-depth sections for machines where we want to out-do generic pages.
// Boom lifts, scissor lifts, excavators, mini excavators and skid steers.
//
// Sources: price classes are a rough guide drawn from published U.S. rental cost guides (DOZR, updated 2026);
// safety points paraphrase OSHA's Aerial Lifts, Scissor Lifts (OSHA 3842) and Trench & Excavation fact sheets.
import { money, type Faq } from './content';

export interface DeepContent {
  intro: string; // one extra sentence with the alternative names people search for
  types: Array<{ name: string; summary: string; bestFor: string }>;
  noteLabel: string; // e.g. "Power" or "Attachments"
  powerNote: string;
  priceByHeight: Array<{ label: string; min: number; max: number }>;
  priceNote: string;
  choose: string[];
  safety: string[];
  safetyLink: { href: string; text: string } | null;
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
  if (slug === 'boom-lift-rental') return boomLift(city);
  if (slug === 'scissor-lift-rental') return scissorLift(city);
  if (slug === 'excavator-rental') return excavator(city);
  if (slug === 'mini-excavator-rental') return miniExcavator(city);
  if (slug === 'skid-steer-rental') return skidSteer(city);
  return null;
}

function boomLift(city: string): DeepContent {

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
    noteLabel: 'Power',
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

function scissorLift(city: string): DeepContent {
  return {
    intro:
      'A scissor lift is an aerial work platform that rises straight up on crossing supports. It gives a large, stable platform for painting, ceiling and lighting work, sprinklers, signage and warehouse maintenance.',
    types: [
      {
        name: 'Electric (slab) scissor lift',
        summary: 'Battery powered, quiet, with no exhaust, built for smooth, level floors.',
        bestFor: 'Indoor work in stores, warehouses, offices and finished buildings.',
      },
      {
        name: 'Rough-terrain scissor lift',
        summary: 'Diesel or dual-fuel with larger tires, and usually four-wheel drive.',
        bestFor: 'Outdoor sites with gravel, dirt and uneven ground.',
      },
      {
        name: 'Narrow or compact scissor lift',
        summary: 'A small-footprint electric lift that fits through doorways and aisles.',
        bestFor: 'Tight indoor spaces and light overhead work.',
      },
    ],
    noteLabel: 'Straight up only',
    powerNote:
      'A scissor lift goes up and down but cannot reach out sideways. If you need to reach over an obstacle, a boom lift is usually the better choice.',
    priceByHeight: [
      { label: '19 ft platform height', min: 105, max: 195 },
      { label: '26 ft platform height', min: 140, max: 220 },
      { label: '32 ft platform height', min: 160, max: 290 },
      { label: '40 ft platform height', min: 250, max: 425 },
    ],
    priceNote:
      'A rough guide based on published U.S. rental price lists, which vary by city and may have risen since. Rough-terrain lifts usually cost more than electric ones. Weekly and 4-week rentals are much cheaper per day.',
    choose: [
      'Height: the platform height is not the height you can reach. Add about 6 feet for a person standing on it to get the working height, and check the spec sheet.',
      'Floor or ground: electric for smooth, firm indoor floors; rough-terrain for dirt, gravel and outdoor sites.',
      'Capacity: a larger lift carries more weight. Add up the people, tools and materials going on the platform.',
      'Access: measure doors, aisles and elevators. Check the floor can take the lift’s weight.',
      'Time: if the job might slip, a weekly rental is often only slightly more than a few days.',
    ],
    safety: [
      'Confirm the guardrails are in place before use, and only stand on the platform floor, never on the rails.',
      'Never go over the manufacturer’s load rating.',
      'Test the controls and brakes before each use.',
      'Use only on firm, level ground away from holes, drop-offs and slopes.',
      'Follow the manufacturer’s rules for moving the lift while it is raised. These usually forbid it.',
      'Keep at least 10 feet from power lines, and avoid outdoor use in strong wind.',
      'Only trained workers should operate a scissor lift.',
    ],
    safetyLink: { href: 'https://osha.gov/Publications/OSHA3842.pdf', text: 'OSHA scissor lift hazard alert (OSHA 3842)' },
    extraFaqs: [
      {
        q: 'What is the difference between a scissor lift and a boom lift?',
        a: 'A scissor lift raises a large platform straight up and down, so it suits work directly overhead, such as ceilings and lighting. A boom lift has an arm that can reach out and over obstacles. If you only need to go up, a scissor lift is usually cheaper and has more room on the platform.',
      },
      {
        q: `How much does it cost to rent a 19 ft or 26 ft scissor lift in ${city}?`,
        a: `As a rough U.S. guide, a 19 ft scissor lift runs around ${money(105)}–${money(195)} per day and a 26 ft lift around ${money(140)}–${money(220)} per day. A 32 ft lift is about ${money(160)}–${money(290)} and a 40 ft lift about ${money(250)}–${money(425)}. Weekly and 4-week rates are much cheaper per day, and final prices vary by supplier.`,
      },
      {
        q: 'What size scissor lift do I need?',
        a: 'Work out the highest point you need to reach, then add a safety margin. The platform height is lower than the height you can reach, which is roughly the platform height plus about 6 feet for the person standing on it. Tell the supplier your working height and where it will be used, and they can recommend the right size.',
      },
      {
        q: 'Can I use a scissor lift outdoors or on rough ground?',
        a: 'Electric scissor lifts are made for smooth, firm floors. For dirt, gravel or other uneven ground you need a rough-terrain lift, and even those should only be used on firm, level surfaces. Outdoor use in strong wind is not safe, so check the manufacturer’s wind limit.',
      },
      {
        q: 'Do I need training to use a rented scissor lift?',
        a: 'OSHA says only trained workers should operate scissor lifts, and training should cover the manufacturer’s instructions, load limits and site hazards. Many suppliers ask for proof of training before releasing a lift, so mention it in your quote request.',
      },
    ],
  };
}

function excavator(city: string): DeepContent {
  return {
    intro:
      'An excavator is a tracked digging machine with a boom, arm and bucket that rotates on its base. It is used for trenches, foundations, ponds, site clearing, demolition and loading trucks.',
    types: [
      {
        name: 'Mini (compact) excavator',
        summary: 'Roughly 1.5 to 4 tons. Small enough to tow on a trailer and work in tight yards.',
        bestFor: 'Utility trenches, landscaping, pools and small foundations.',
      },
      {
        name: 'Midsize excavator',
        summary: 'Roughly 13 to 25 tons. A good balance of reach, power and transport cost.',
        bestFor: 'Commercial excavation, larger trenches and house foundations.',
      },
      {
        name: 'Large excavator',
        summary: 'Roughly 30 to 50 tons. Needs heavy-haul delivery and a large site.',
        bestFor: 'Big earthmoving, quarry and road work.',
      },
    ],
    noteLabel: 'Attachments',
    powerNote:
      'A standard bucket usually comes with the machine. Other tools such as a hydraulic thumb, auger or breaker are often extra, typically adding around $50–$300 a day depending on the tool.',
    priceByHeight: [
      { label: 'Mini excavators (about 1.5–4 ton)', min: 150, max: 400 },
      { label: 'Small excavators (about 5–10 ton)', min: 400, max: 700 },
      { label: 'Midsize excavators (about 13–25 ton)', min: 700, max: 1500 },
      { label: 'Large excavators (about 30–50 ton)', min: 1500, max: 3000 },
    ],
    priceNote:
      'A rough guide based on published U.S. rental cost guides. The largest machines can cost more than the top figure. Fuel, delivery and a damage waiver are usually extra, and weekly and 4-week rentals are much cheaper per day.',
    choose: [
      'Rent the smallest machine that can handle the job. A bigger one costs more per day and is harder to move.',
      'Size up one class if you are unsure, since a machine that is too small burns more fuel and takes longer.',
      'Check dig depth and reach against your trench or hole, and ask for the machine’s spec sheet.',
      'Think about ground and access. Tracked machines suit soft or uneven ground, and large ones need a wide path and a heavy-haul trailer.',
      'Ask what is included: bucket size, attachments, fuel policy and delivery.',
    ],
    safety: [
      'Find out where underground utilities are before you dig. In the U.S., call 811 a few days ahead so they can be marked.',
      'A protective system is required for trenches 5 feet or deeper, unless the dig is in stable rock.',
      'A competent person must inspect a trench daily and whenever conditions change, before anyone enters.',
      'Keep spoil piles and materials at least 2 feet back from the trench edge.',
      'Never let people stand or work within the swing and reach of the machine.',
      'Only trained operators should use an excavator.',
    ],
    safetyLink: { href: 'https://osha.gov/sites/default/files/publications/trench_excavation_fs.pdf', text: 'OSHA trenching and excavation fact sheet' },
    extraFaqs: [
      {
        q: `How much does it cost to rent an excavator in ${city} by size?`,
        a: `As a rough U.S. guide, mini excavators (about 1.5–4 ton) run ${money(150)}–${money(400)} per day, small ones (5–10 ton) ${money(400)}–${money(700)}, and midsize machines (13–25 ton) ${money(700)}–${money(1500)}. Large machines of 30–50 ton cost ${money(1500)} or more. Weekly and 4-week rates are much cheaper per day.`,
      },
      {
        q: 'What size excavator do I need?',
        a: 'Rent the smallest machine that can handle the job. As a rough guide, 1.5–3 ton minis suit landscaping, 2–4 ton suit utility trenching, and 3–5 ton suit pool digs. If you are unsure, going up one size is usually safer than too small. Give the supplier your dig depth and site access in your quote request.',
      },
      {
        q: 'What costs extra when renting an excavator?',
        a: 'Delivery and pickup, fuel, a damage waiver (often around 10–15% of the rental), and attachments such as a thumb, auger or breaker. A standard bucket is usually included. Ask for the full price in writing, including how fuel and cleaning are charged.',
      },
      {
        q: 'Can I rent an excavator with an operator?',
        a: 'Some suppliers offer an operated rental, which costs extra per day. Many only rent the machine bare, so say in your quote request if you need an operator.',
      },
      {
        q: 'Do I need to call before I dig?',
        a: 'In the U.S., yes. Call 811 a few days before you dig so underground utilities are marked. For trenches 5 feet or deeper, OSHA also requires a protective system and a daily inspection by a competent person.',
      },
    ],
  };
}

function miniExcavator(city: string): DeepContent {
  return {
    intro:
      'A mini excavator, also called a compact excavator or mini digger, is a small tracked digging machine. It fits through gates and works in tight yards where a full-size excavator cannot.',
    types: [
      {
        name: 'Conventional mini excavator',
        summary: 'The standard compact machine with a rear that swings out past the tracks.',
        bestFor: 'Open yards, trenches and general digging.',
      },
      {
        name: 'Zero or reduced tail-swing mini',
        summary: 'The body stays inside the width of the tracks as it turns.',
        bestFor: 'Working close to walls, fences and buildings.',
      },
      {
        name: 'Retractable-track mini',
        summary: 'The tracks narrow so the machine fits through standard gates.',
        bestFor: 'Backyards and tight access sites.',
      },
    ],
    noteLabel: 'Attachments',
    powerNote:
      'A standard bucket usually comes with the machine. A hydraulic thumb, auger, breaker or compaction wheel is often extra, typically adding around $50–$300 a day depending on the tool.',
    priceByHeight: [
      { label: 'Small minis (about 4,000–6,000 lb)', min: 240, max: 320 },
      { label: 'Mid-size minis (about 6,000–8,000 lb)', min: 270, max: 395 },
      { label: 'Large minis (about 8,000–10,000 lb)', min: 350, max: 575 },
    ],
    priceNote:
      'A rough guide based on published U.S. city price lists, which vary by city and may have risen since. Smaller micro minis can cost less. Weekly and 4-week rentals are much cheaper per day, and delivery, fuel and a damage waiver are usually extra.',
    choose: [
      'Match the size to the job. A 1.5–3 ton mini suits landscaping, 2–4 ton suits utility trenching, and 3–5 ton suits pool digs.',
      'If you are unsure, size up one class. A machine that is too small burns more fuel and takes longer.',
      'Measure your gate, the narrowest path, and the ground it will cross. Retractable tracks help in tight spots.',
      'Check dig depth on the machine’s spec sheet against your trench or hole.',
      'Ask whether you need a truck and trailer to tow it, or whether delivery is included.',
    ],
    safety: [
      'Find out where underground utilities are before you dig. In the U.S., call 811 a few days ahead so they can be marked.',
      'A protective system is required for trenches 5 feet or deeper, unless the dig is in stable rock.',
      'Keep spoil piles and materials at least 2 feet back from the trench edge.',
      'Keep people and pets out of the machine’s swing area.',
      'Be careful on slopes and soft ground, and never drive across a steep slope.',
      'Only trained operators should use a mini excavator.',
    ],
    safetyLink: { href: 'https://osha.gov/sites/default/files/publications/trench_excavation_fs.pdf', text: 'OSHA trenching and excavation fact sheet' },
    extraFaqs: [
      {
        q: `How much does it cost to rent a mini excavator in ${city} by size?`,
        a: `As a rough U.S. guide, a small mini (about 4,000–6,000 lb) runs around ${money(240)}–${money(320)} per day, a mid-size mini (6,000–8,000 lb) ${money(270)}–${money(395)}, and a larger mini (8,000–10,000 lb) ${money(350)}–${money(575)}. Weekly and 4-week rates are much cheaper per day, and final prices vary by supplier.`,
      },
      {
        q: 'What size mini excavator do I need?',
        a: 'As a rough guide, 1.5–3 ton minis suit landscaping, 2–4 ton suit utility trenching, and 3–5 ton suit pool digs. Rent the smallest machine that can handle the job, but size up one class if you are unsure. Tell the supplier your dig depth and gate width in your quote request.',
      },
      {
        q: 'Do I need a truck or trailer to move a mini excavator?',
        a: 'Most minis are moved on a trailer, and many rental companies will deliver for an extra fee. If you tow it yourself you need a suitable truck and trailer rated for the machine’s weight. Ask the supplier what they recommend.',
      },
      {
        q: 'What attachments can I rent with a mini excavator?',
        a: 'A bucket is the most common and usually comes with the machine. Other options include an auger for post holes, a breaker for concrete and rock, a hydraulic thumb for grabbing debris, and a compaction wheel. Attachments are usually extra, so ask for them when you request your quote.',
      },
      {
        q: 'Do I need to call before I dig?',
        a: 'In the U.S., yes. Call 811 a few days before you dig so underground utilities are marked. For trenches 5 feet or deeper, OSHA also requires a protective system.',
      },
    ],
  };
}

function skidSteer(city: string): DeepContent {
  return {
    intro:
      'A skid steer, also called a skid loader or Bobcat-style loader, is a compact machine with lift arms and an attachment plate. It is used for moving dirt, gravel and debris, grading, loading trucks, and with attachments such as augers, forks and brush cutters.',
    types: [
      {
        name: 'Wheeled skid steer',
        summary: 'Four wheels that skid to turn. Fast and nimble on firm ground.',
        bestFor: 'Dry, firm ground, paved surfaces and general site work.',
      },
      {
        name: 'Compact track loader',
        summary: 'Rubber tracks instead of wheels, with better grip and less ground pressure.',
        bestFor: 'Mud, sand, soft or uneven ground, and grading work.',
      },
      {
        name: 'Mini (stand-on) skid steer',
        summary: 'A smaller, narrower machine, often operated from a standing platform.',
        bestFor: 'Tight access, backyards and light landscaping.',
      },
    ],
    noteLabel: 'Attachments',
    powerNote:
      'A standard bucket usually comes with the machine. Pallet forks, augers, trenchers, brush cutters and grapples are common attachments, and they are often rented with the machine and priced separately.',
    priceByHeight: [
      { label: 'Wheeled skid steer', min: 200, max: 450 },
      { label: 'Compact track loader', min: 250, max: 700 },
    ],
    priceNote:
      'A rough guide based on published U.S. rental cost guides. Larger machines with a higher lift capacity cost more. Track loaders cost more than wheeled machines at every rental length. Weekly and 4-week rentals are much cheaper per day.',
    choose: [
      'Ground: tracks for mud, sand and soft ground; wheels for dry, firm ground and paved sites.',
      'Capacity: match the machine’s rated lifting capacity to your heaviest load, with some margin.',
      'Size: a smaller machine fits tight spaces, and a larger one works faster on big jobs. Do not rent bigger than you need.',
      'Attachments: decide what you will do (digging, lifting pallets, brush clearing) and ask for the right attachment.',
      'Transport: check whether you need a trailer, or whether delivery is included.',
    ],
    safety: [
      'Use the seat belt or restraint, and keep arms and legs inside the cab while operating.',
      'Carry loads low and travel slowly, especially when turning or on slopes.',
      'Avoid steep slopes and soft edges that could tip the machine.',
      'Use the lift-arm support when working under a raised arm, and never go under a raised bucket.',
      'Keep people clear of the machine and its work area.',
      'Only trained operators should use a skid steer.',
    ],
    safetyLink: null,
    extraFaqs: [
      {
        q: 'What is the difference between a skid steer and a compact track loader?',
        a: 'A skid steer has four wheels, and a compact track loader runs on rubber tracks. Tracks give better grip and less ground disturbance on mud, sand and soft ground, while wheels are cheaper and faster on firm, dry ground. Track loaders usually cost more to rent.',
      },
      {
        q: `How much does it cost to rent a skid steer in ${city}?`,
        a: `As a rough U.S. guide, a wheeled skid steer runs around ${money(200)}–${money(450)} per day and a compact track loader about ${money(250)}–${money(700)} per day. Weekly and 4-week rates are much cheaper per day. Attachments, delivery and a damage waiver are usually extra, and final prices vary by supplier.`,
      },
      {
        q: 'What size skid steer do I need?',
        a: 'Choose by the weight you need to lift and the space you have to work in. Larger machines lift more but are harder to move and use in tight areas. Tell the supplier what you will move and where, and they can recommend a size.',
      },
      {
        q: 'What attachments can I rent with a skid steer?',
        a: 'Common attachments include pallet forks, augers, trenchers, brush cutters, grapples and sweepers. Most rental companies rent attachments only with a machine, and they are usually charged separately, so ask for them when you request your quote.',
      },
      {
        q: 'Do I need a trailer to move a skid steer?',
        a: 'Skid steers are heavy, so they are moved on a trailer pulled by a suitable truck. Many rental companies deliver for an extra fee. If you tow it yourself, check the trailer rating and the towing vehicle’s capacity first.',
      },
    ],
  };
}
