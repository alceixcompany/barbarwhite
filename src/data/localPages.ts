/* Local SEO landing pages (area + service). One page per search intent:
   "<service> <town>" — keyword in URL, title, H1, first paragraph and headings.
   Facts used: 2433 Middle Country Road (NY-25), Centereach NY 11720 · (516) 274-2415 · est. 2005 ·
   walk-ins welcome · prices from the shop's own list. No invented hours, ratings or reviews. */

export type LocalSection = { h2: string; body: string[]; bullets?: string[] };
export type LocalFaq = { q: string; a: string };
export type LocalPage = {
  slug: string;
  kind: 'area' | 'service';
  short: string;          // label used in link lists
  keyword: string;
  title: string;          // <title> (brand is appended by pageMetadata)
  description: string;    // meta description ≤155
  eyebrow: string;
  h1: string;
  emphasis: string;
  lead: string;
  image: string;
  sections: LocalSection[];
  faqs: LocalFaq[];
  updated: string;        // ISO date of last content update
};

const UPDATED = '2026-12-05';

export const localPages: LocalPage[] = [
  {
    slug: 'barbershop-centereach-ny', kind: 'area', short: 'Barbershop in Centereach', keyword: 'barbershop centereach ny',
    title: 'Barbershop in Centereach, NY · $25 Haircuts',
    description: 'Light Barbershop on Middle Country Road in Centereach, NY: skin fades, tapers, beard trims and hot-towel shaves. $25 haircuts, walk-ins welcome.',
    eyebrow: 'Centereach, NY 11720', h1: 'Barbershop in Centereach,', emphasis: 'right on Middle Country Road.',
    lead: 'Looking for a barbershop in Centereach, NY? Light has been cutting hair at 2433 Middle Country Road since 2005 — classic cuts, clean fades and beard work, with $25 haircuts and walk-ins welcome.',
    image: '/light/barbershop-hero.webp',
    sections: [
      { h2: 'A neighborhood barbershop in Centereach since 2005', body: [
        'Light is the kind of barbershop Centereach regulars come back to for years: one chair-side conversation at the start, a cut that suits the way you actually wear your hair, and a clean finish before you head back out onto Middle Country Road.',
        'We keep the menu focused on what a men’s barbershop should do well — haircuts, fades, tapers, beard shaping, line-ups and traditional hot-towel work — and we post our prices so there are no surprises when you sit down.' ] },
      { h2: 'What you can get done at our Centereach shop', body: ['Every service is done by hand, at a pace that leaves room for the details.'], bullets: [
        'Haircuts — scissor cuts, clipper cuts and classic styles ($25)',
        'Skin fades, low/mid/high fades and tapers',
        'Beard trims and shaping ($20) and sharp shape-ups ($15)',
        'Haircut & beard combo ($45)',
        'Kids cuts ($25)',
        'Hot towel, wax, hair wash or face mask add-ons ($7 each)' ] },
      { h2: 'Finding us in Centereach', body: [
        'The shop is at 2433 Middle Country Road (NY-25) in Centereach, NY 11720 — easy to reach from anywhere along the NY-25 corridor and from the side streets that feed into it.',
        'Use the map on this page or tap “Get Directions” to open Google Maps with the address already filled in. If you’re unsure about parking or the wait, call (516) 274-2415 before you leave.' ] },
      { h2: 'Walk-ins welcome — or call ahead', body: [
        'You don’t need an appointment at Light. Walk in whenever it suits you; on busy days a quick call tells you how long the wait is, so you can time your visit around it.' ] },
      { h2: 'Who comes to Light in Centereach', body: ['Our chair sees a bit of everyone in Centereach: students who want a sharp fade before the weekend, professionals who need a clean, low-maintenance cut that holds up all week, dads bringing their kids in for back-to-school trims, and regulars who have been sitting in the same chair for years.', 'Whatever brings you in, the approach is the same — a few questions first, honest advice about what will suit your hair, and a finish you’re happy to walk out with.'] },
      { h2: 'Prices you can see before you sit down', body: ['We think you should know what a cut costs before the cape goes on. That’s why our full price list is on this page: $25 haircuts, skin fades and kids cuts, $20 beard trims, $15 shape-ups, $45 for a haircut and beard together, and $7 add-ons for a hot towel, wax, hair wash or face mask.', 'Prices can change over time, so if you’re planning a bigger visit for the whole family, a quick call to (516) 274-2415 confirms everything.'] },
    ],
    faqs: [
      { q: 'Where is Light Barbershop in Centereach?', a: 'We’re at 2433 Middle Country Road, Centereach, NY 11720 — on NY-25. Tap “Get Directions” for a Google Maps route.' },
      { q: 'How much is a haircut in Centereach at Light?', a: 'Haircuts are $25, kids cuts $25 and a haircut & beard combo is $45. Call to confirm current pricing.' },
      { q: 'Do I need an appointment?', a: 'No. Walk-ins are always welcome. On busy days, call (516) 274-2415 and we’ll tell you the wait.' },
      { q: 'What are your hours?', a: 'We’re open 7 days a week, 8:00 AM – 7:00 PM (Eastern Time). Walk-ins are welcome — call (516) 274-2415 if you’d like to check before you come.' },
    ],
    updated: UPDATED,
  },
  {
    slug: 'barber-selden-ny', kind: 'area', short: 'Barber near Selden', keyword: 'barber selden ny',
    title: 'Barber Near Selden, NY · Fades & Beard Trims',
    description: 'A barber near Selden, NY: Light Barbershop is just west on Middle Country Road in Centereach. $25 haircuts, skin fades, beard trims. Walk-ins welcome.',
    eyebrow: 'Serving Selden, NY 11784', h1: 'A barber near Selden,', emphasis: 'one stretch of NY-25 away.',
    lead: 'If you live in Selden and want a reliable barber close by, Light Barbershop sits just west of you on Middle Country Road in neighboring Centereach — $25 haircuts, clean fades and beard work, walk-ins welcome.',
    image: '/light/haircut-craft-dark.webp',
    sections: [
      { h2: 'Why Selden clients choose Light', body: [
        'Selden and Centereach share Middle Country Road, so for most of Selden the shop is a straight run west on NY-25 — no highway, no detour. That makes Light an easy stop on the way home, between errands or on a Saturday morning.',
        'Clients from Selden come in for the same reasons our Centereach regulars do: a barber who listens first, consistent fades, honest prices and a relaxed chair.' ] },
      { h2: 'Services for Selden clients', body: ['The full menu is available whether you live around the corner or a few miles east.'], bullets: [
        'Haircuts and scissor cuts — $25',
        'Skin fades, tapers and line-ups',
        'Beard trim & shaping — $20 · Haircut & beard — $45',
        'Kids cuts — $25',
        'Hot towel finish — $7' ] },
      { h2: 'Getting here from Selden', body: [
        'Head west on Middle Country Road (NY-25) into Centereach; the shop is at 2433 Middle Country Road. Tap “Get Directions” for a live route from your exact location in Selden.',
        'Coming from the college side of town or a side street? Google Maps will route you onto NY-25 — the address is all you need.' ] },
      { h2: 'Fades, tapers and classic cuts for Selden', body: ['Most Selden clients ask for one of three things: a skin or low fade that blends cleanly, a taper that keeps more length for a softer look, or a classic scissor cut that grows out well between visits. We’ll help you choose based on your hair type, how much time you spend styling it, and how often you want to come back.', 'If you wear a beard, we’ll blend it into the fade so the whole look connects — the haircut & beard combo is $45.'] },
      { h2: 'A barber you can come back to', body: ['Consistency matters with a barber. When you return, we remember how we cut it last time and adjust from there, so your fade looks the same week after week instead of changing every visit. That’s what keeps Selden clients making the short trip down NY-25.'] },
    ],
    faqs: [
      { q: 'Is there a barber close to Selden, NY?', a: 'Yes — Light Barbershop is in neighboring Centereach at 2433 Middle Country Road, a short drive west of Selden on NY-25.' },
      { q: 'Can I walk in from Selden without booking?', a: 'Yes. Walk-ins are welcome every day we’re open. Call (516) 274-2415 if you’d like to check the wait first.' },
      { q: 'How much does a fade cost?', a: 'Haircuts, including fades, are $25. A haircut and beard combo is $45.' },
    ],
    updated: UPDATED,
  },
  {
    slug: 'barber-lake-grove-ny', kind: 'area', short: 'Barber near Lake Grove', keyword: 'barber lake grove ny',
    title: 'Barber Near Lake Grove, NY · $25 Haircuts',
    description: 'Barber near Lake Grove, NY: Light Barbershop is east on Middle Country Road in Centereach. Skin fades, tapers, beard trims and kids cuts. Walk-ins welcome.',
    eyebrow: 'Serving Lake Grove, NY 11755', h1: 'A barber near Lake Grove,', emphasis: 'without the mall crowds.',
    lead: 'Lake Grove residents looking for a barber can skip the crowds: Light Barbershop is just east on Middle Country Road in Centereach, with $25 haircuts, sharp fades and beard trims — walk-ins welcome.',
    image: '/light/style-portrait.webp',
    sections: [
      { h2: 'A short drive east from Lake Grove', body: [
        'Lake Grove sits along the same Middle Country Road corridor as Centereach, so reaching Light is simple: head east on NY-25 and look for 2433 Middle Country Road.',
        'It’s an easy add-on to a shopping trip or a weekday errand, and because walk-ins are welcome you can come in when it suits your day.' ] },
      { h2: 'Cuts and grooming for Lake Grove clients', body: ['Everything on the menu is done by hand, with prices posted up front.'], bullets: [
        'Classic haircuts and scissor work — $25',
        'Skin fades, low fades and tapers',
        'Beard trims and shaping — $20 · Shape-ups — $15',
        'Haircut & beard combo — $45',
        'Kids cuts — $25' ] },
      { h2: 'Directions from Lake Grove', body: [
        'From Lake Grove, travel east on Middle Country Road (NY-25) into Centereach. If you’re coming down from the north, Nicolls Road connects to NY-25 near the Centereach line. Tap “Get Directions” for turn-by-turn routing.' ] },
      { h2: 'Cuts that suit Lake Grove routines', body: ['Whether you need a cut that looks sharp in the office, stays tidy through a weekend of sports, or simply grows out without fuss, we’ll match the cut to your routine. Tell us how you style your hair (or don’t) and we’ll keep it practical.', 'Want something new? Bring a photo and we’ll explain what will work with your hair texture and growth pattern.'] },
      { h2: 'Family-friendly, walk-in friendly', body: ['Lake Grove families often come in together — a cut for dad, a kids cut for the little ones. Kids cuts are $25 and walk-ins are welcome, so you can stop by when the whole family is free.'] },
    ],
    faqs: [
      { q: 'How far is Light Barbershop from Lake Grove?', a: 'We’re a short drive east on Middle Country Road (NY-25), at 2433 Middle Country Road in Centereach.' },
      { q: 'Do you cut kids’ hair?', a: 'Yes — kids cuts are $25, and parents are welcome to stay in the shop.' },
      { q: 'Do I need to book ahead?', a: 'No booking needed. Walk in, or call (516) 274-2415 to check the wait.' },
    ],
    updated: UPDATED,
  },
  {
    slug: 'barber-coram-ny', kind: 'area', short: 'Barber near Coram', keyword: 'barber coram ny',
    title: 'Barber Near Coram, NY · Fades, Beards, Kids Cuts',
    description: 'Barber near Coram, NY: Light Barbershop on Middle Country Road in Centereach offers $25 haircuts, skin fades, beard trims and kids cuts. Walk-ins welcome.',
    eyebrow: 'Serving Coram, NY 11727', h1: 'A barber near Coram,', emphasis: 'worth the short drive west.',
    lead: 'Coram residents who want a barber that takes time over the details head west on Middle Country Road to Light Barbershop in Centereach — $25 haircuts, skin fades and beard work, walk-ins welcome.',
    image: '/light/fade-detail.webp',
    sections: [
      { h2: 'Straight down Middle Country Road from Coram', body: [
        'Coram, Selden and Centereach are connected by Middle Country Road, so getting to Light from Coram is a simple westbound drive on NY-25. Many clients make it part of their regular routine.',
        'What they come for: a consultation before the clippers come out, fades that blend cleanly, and a finish that still looks sharp a week later.' ] },
      { h2: 'Popular services with Coram clients', body: ['Prices are listed below and on our menu.'], bullets: [
        'Skin fades and tapers — $25 haircut',
        'Haircut & beard combo — $45',
        'Beard trims — $20 · Shape-ups — $15',
        'Kids cuts — $25',
        'Hot towel finish — $7' ] },
      { h2: 'Route from Coram', body: [
        'Take Middle Country Road (NY-25) west through Selden into Centereach; the shop is at 2433 Middle Country Road. Use “Get Directions” for a live route and traffic.' ] },
      { h2: 'Beard work Coram clients ask for', body: ['Beards are a big part of what we do for Coram clients: clean cheek lines, a defined neckline, a blended transition into the sideburns and a moustache that sits right. A beard trim is $20 on its own or part of the $45 haircut & beard combo.', 'Finish with a hot towel ($7) for a softer, more comfortable result.'] },
      { h2: 'Fades that last between visits', body: ['A good fade should still look intentional two weeks later. We set the blend so it grows out evenly, and we’ll tell you roughly when to come back to keep it crisp — most fades look their best with a touch-up every two to three weeks.'] },
    ],
    faqs: [
      { q: 'Is Light Barbershop close to Coram?', a: 'Yes — we’re west of Coram on Middle Country Road (NY-25) in Centereach, at 2433 Middle Country Road.' },
      { q: 'What does a haircut and beard cost?', a: 'A haircut & beard combo is $45. A haircut alone is $25; a beard trim is $20.' },
      { q: 'Can I come in without an appointment?', a: 'Yes, walk-ins are always welcome. Call (516) 274-2415 to check the wait on busy days.' },
    ],
    updated: UPDATED,
  },
  {
    slug: 'barber-farmingville-ny', kind: 'area', short: 'Barber near Farmingville', keyword: 'barber farmingville ny',
    title: 'Barber Near Farmingville, NY · $25 Haircuts',
    description: 'Barber near Farmingville, NY: Light Barbershop in Centereach offers skin fades, tapers, beard trims and kids cuts. $25 haircuts, walk-ins welcome.',
    eyebrow: 'Serving Farmingville, NY 11738', h1: 'A barber near Farmingville,', emphasis: 'just north in Centereach.',
    lead: 'For Farmingville residents, Light Barbershop is a quick trip north to Middle Country Road in Centereach — $25 haircuts, clean fades, beard trims and kids cuts, with walk-ins welcome.',
    image: '/light/grooming-ritual-dark.webp',
    sections: [
      { h2: 'A Centereach barbershop Farmingville trusts', body: [
        'Farmingville borders Centereach to the south, which puts Light within easy reach for a lunchtime cut, an after-work fade or a Saturday trim with the kids.',
        'We keep it simple: listen first, cut with care, and charge the prices on the board.' ] },
      { h2: 'What Farmingville clients book', body: ['Popular picks from our menu:'], bullets: [
        'Haircuts and fades — $25',
        'Kids cuts — $25',
        'Beard trims — $20 · Shape-ups — $15',
        'Haircut & beard — $45',
        'Hot towel, wax, hair wash or face mask — $7' ] },
      { h2: 'Getting here from Farmingville', body: [
        'Head north toward Middle Country Road (NY-25) and continue to 2433 Middle Country Road in Centereach. Tap “Get Directions” and Google Maps will pick the quickest local roads from your street.' ] },
      { h2: 'Quick cuts and unhurried ones', body: ['Some days you need a fast clean-up; other days you want the full treatment with a hot towel. Both are welcome. A shape-up ($15) keeps your edges sharp between full haircuts, while a haircut & beard ($45) with a hot towel ($7) is the classic way to reset.', 'Tell us how much time you have when you sit down and we’ll plan the cut around it.'] },
      { h2: 'Kids cuts for Farmingville families', body: ['Bringing the kids? We keep kids cuts relaxed and patient, with classic and modern styles for $25. Parents can stay close by and tell us exactly what they want.'] },
    ],
    faqs: [
      { q: 'How do I get to Light Barbershop from Farmingville?', a: 'Drive north to Middle Country Road (NY-25) in Centereach; we’re at 2433 Middle Country Road. “Get Directions” opens a live route.' },
      { q: 'Do you offer kids cuts?', a: 'Yes, kids cuts are $25.' },
      { q: 'Are walk-ins accepted?', a: 'Always. Call (516) 274-2415 if you’d like to check the wait.' },
    ],
    updated: UPDATED,
  },
  {
    slug: 'barber-lake-ronkonkoma-ny', kind: 'area', short: 'Barber near Lake Ronkonkoma', keyword: 'barber lake ronkonkoma ny',
    title: 'Barber Near Lake Ronkonkoma, NY · Fades & Beards',
    description: 'Barber near Lake Ronkonkoma, NY: Light Barbershop on Middle Country Road in Centereach — $25 haircuts, skin fades, beard trims. Walk-ins welcome.',
    eyebrow: 'Serving Lake Ronkonkoma, NY 11779', h1: 'A barber near Lake Ronkonkoma,', emphasis: 'a short drive to Centereach.',
    lead: 'Lake Ronkonkoma residents looking for a dependable barber can find Light Barbershop a short drive away on Middle Country Road in Centereach — $25 haircuts, sharp fades and beard work, walk-ins welcome.',
    image: '/light/beard-ritual.webp',
    sections: [
      { h2: 'From Lake Ronkonkoma to the chair', body: [
        'Light is a short drive from Lake Ronkonkoma, with straightforward local roads leading up to Middle Country Road. Clients often pair a visit with errands along NY-25.',
        'Whether you want the same cut you’ve worn for years or a new fade, we’ll talk it through before we start.' ] },
      { h2: 'Services and prices', body: ['Our full menu, with prices posted up front:'], bullets: [
        'Haircuts, fades and tapers — $25',
        'Beard trim & shaping — $20',
        'Haircut & beard — $45',
        'Kids cuts — $25',
        'Hot towel finish — $7' ] },
      { h2: 'Directions from Lake Ronkonkoma', body: [
        'Head north toward Middle Country Road (NY-25) and continue east to 2433 Middle Country Road in Centereach. Portion Road and Nicolls Road are common routes — tap “Get Directions” for the fastest one right now.' ] },
      { h2: 'Your look, not a template', body: ['No two heads of hair grow the same way. We look at your cowlicks, density and texture before deciding how short to take the sides and how to shape the top, so the cut works with your hair instead of against it.', 'That attention to detail is why clients make the drive from Lake Ronkonkoma rather than settling for the closest chair.'] },
      { h2: 'Classic shop, modern style', body: ['Light mixes traditional barbering — straight-razor line-ups, hot towels, careful scissor work — with modern cuts like skin fades and textured tops. Ask for either, or let us suggest something that suits you.'] },
    ],
    faqs: [
      { q: 'Is there a good barber near Lake Ronkonkoma?', a: 'Light Barbershop is a short drive away at 2433 Middle Country Road in Centereach, cutting hair since 2005.' },
      { q: 'How much is a beard trim?', a: 'Beard trims are $20, and a haircut & beard combo is $45.' },
      { q: 'Do I need an appointment?', a: 'No — walk-ins are welcome. Call (516) 274-2415 to check the wait.' },
    ],
    updated: UPDATED,
  },
  {
    slug: 'barber-stony-brook-ny', kind: 'area', short: 'Barber near Stony Brook', keyword: 'barber stony brook ny',
    title: 'Barber Near Stony Brook, NY · $25 Haircuts',
    description: 'Barber near Stony Brook, NY: Light Barbershop in Centereach is straight down Nicolls Road. $25 haircuts and skin fades, open 7 days, walk-ins welcome.',
    eyebrow: 'Serving Stony Brook, NY 11790', h1: 'A barber near Stony Brook,', emphasis: 'straight down Nicolls Road.',
    lead: 'Studying, working or living in Stony Brook and need a haircut without booking a week ahead? Light Barbershop is south of campus in Centereach: $25 haircuts and fades, seven days a week, no appointment.',
    image: '/light/look-curly-mid-fade.webp',
    sections: [
      { h2: 'Between classes or after a shift', body: [
        'We are open 8:00 AM to 7:00 PM every day, Sunday included. That covers an early cut before class, a stop after a hospital shift, or a Sunday reset before the week starts.',
        'Weekday mornings are usually the easiest time to walk straight into the chair. If your window is tight, call (516) 274-2415 and ask how many people are waiting.' ] },
      { h2: 'New to Long Island? Bring a photo', body: [
        'Plenty of people arrive in Stony Brook from another state or another country and have to find a new barber from scratch. Two photos help more than any description: one of the cut you want and one of your hair on a day you liked it.',
        'Tell us what your last barber did that you did not like, too. It is the fastest way to avoid repeating it.' ] },
      { h2: 'What it costs', body: ['Prices are posted, so you can plan before you leave.'], bullets: [
        'Haircut or skin fade — $25',
        'Shape-up between cuts — $15',
        'Haircut & beard — $45',
        'Full service: haircut, beard, hot towel shave and eyebrows — $50' ] },
      { h2: 'Getting here from Stony Brook', body: [
        'Take Nicolls Road (County Road 97) south to Middle Country Road (NY-25). The shop is at 2433 Middle Country Road in Centereach. Tap “Get Directions” for the route with live traffic.' ] },
      { h2: 'Before graduation, interviews and photos', body: ['Get the cut a few days ahead, not the same morning. Hair settles after two or three days and there is time to fix a small detail. For a fade, two days before is a good target; for a longer scissor cut, give it closer to a week.'] },
    ],
    faqs: [
      { q: 'Is there a barber near Stony Brook open on Sunday?', a: 'Yes. Light Barbershop in Centereach is open 7 days a week, 8:00 AM to 7:00 PM.' },
      { q: 'Do you offer a student discount?', a: 'We keep one posted price list for everyone: haircuts and skin fades are $25.' },
      { q: 'Can I walk in?', a: 'Yes, no appointment is needed. Call (516) 274-2415 if you want to check the wait first.' },
    ],
    updated: '2026-12-31',
  },
  {
    slug: 'barber-port-jefferson-station-ny', kind: 'area', short: 'Barber near Port Jefferson Station', keyword: 'barber port jefferson station',
    title: 'Barber Near Port Jefferson Station, NY',
    description: 'Barber near Port Jefferson Station, NY. Light Barbershop in Centereach: scissor cuts, skin fades, beard and hot towel shaves. From $25, open 7 days.',
    eyebrow: 'Serving Port Jefferson Station, NY 11776', h1: 'A barber near Port Jefferson Station,', emphasis: 'worth the short drive south.',
    lead: 'Coming from Port Jefferson Station, you want the trip to count. Light Barbershop in Centereach can take care of the haircut, the beard, a hot towel shave and the eyebrows in one visit for $50.',
    image: '/light/look-textured-beard.webp',
    sections: [
      { h2: 'One visit, everything done', body: [
        'The full service was made for people who would rather come once than three times. It starts with the haircut, moves to the beard, then the hot towel shave, and finishes with a tidy of the eyebrows.',
        'If you only need part of it, order only that part. A haircut is $25, a beard is $20, and the two together are $45.' ] },
      { h2: 'Hot towel shaves the traditional way', body: [
        'Warm towels soften the hair before the blade touches the skin, which makes for a closer and calmer shave. Tell us if your skin is sensitive or if you have had irritation before, and we will adjust the products and the pressure.' ] },
      { h2: 'Fathers and sons in the same chair', body: [
        'Kids cuts are $25. Bring them along while you get yours done. If it is a first haircut, mention it when you walk in so nobody feels rushed.' ] },
      { h2: 'The way from Port Jefferson Station', body: [
        'Head south on NY-112 toward Coram and turn west on Middle Country Road (NY-25), or take NY-347 to Nicolls Road and come down from there. We are at 2433 Middle Country Road in Centereach. Traffic decides which one is faster, so check the map button on this page.' ] },
      { h2: 'How often should you make the trip?', body: ['A skin fade looks sharpest for two to three weeks. A scissor cut can go five or six. If the drive matters to you, tell us, and we will leave the shape a little softer so it grows out cleanly between visits.'] },
    ],
    faqs: [
      { q: 'What is included in the $50 full service?', a: 'A haircut, beard, hot towel shave and eyebrows, done in one visit.' },
      { q: 'Are you open on weekends?', a: 'Yes, every day from 8:00 AM to 7:00 PM.' },
      { q: 'Where exactly is the shop?', a: '2433 Middle Country Road, Centereach, NY 11720.' },
    ],
    updated: '2026-12-31',
  },
  {
    slug: 'barber-smithtown-ny', kind: 'area', short: 'Barber near Smithtown', keyword: 'barber smithtown ny',
    title: 'Barber Near Smithtown, NY · Cuts & Fades',
    description: 'Barber near Smithtown, NY: Light Barbershop on Middle Country Road in Centereach. Classic scissor cuts, tapers and beard work since 2005. Cuts from $25.',
    eyebrow: 'Serving Smithtown, NY 11787', h1: 'A barber near Smithtown,', emphasis: 'east along Route 25.',
    lead: 'If you drive east from Smithtown for shopping or work, you already pass close to us. Light Barbershop has been on Middle Country Road in Centereach since 2005, with classic cuts and tapers for $25.',
    image: '/light/haircut-craft.webp',
    sections: [
      { h2: 'Classic cuts for office and everyday wear', body: [
        'Not everybody wants a skin fade. A side part, a tapered neckline or a scissor cut over the ears looks right in a meeting and still looks right a month later.',
        'We ask what you wear to work, how much time you spend on your hair in the morning and whether you use product. Then we pick a length you can actually live with.' ] },
      { h2: 'Combine it with your errands', body: [
        'The stretch of Middle Country Road between Lake Grove and Centereach is one most Smithtown drivers know well. Stop in on the way back; you do not need an appointment.' ] },
      { h2: 'Route from Smithtown', body: [
        'Follow Route 25 (Middle Country Road) east through Lake Grove into Centereach and look for number 2433. If Route 347 is moving better, use it as far as Nicolls Road and drop south.' ] },
      { h2: 'Grey hair, thinning hair, stubborn cowlicks', body: [
        'Hair changes, and a cut that worked ten years ago may not work today. Shorter sides make thin hair on top look fuller, and a little texture hides a cowlick better than extra length. We will tell you honestly what will help and what will not.' ] },
      { h2: 'Menu for Smithtown clients', body: ['The same posted prices apply to everyone.'], bullets: [
        'Haircut — $25',
        'Beard — $20',
        'Haircut & beard — $45',
        'Hot towel, wax, hair wash or face mask — $7 each' ] },
    ],
    faqs: [
      { q: 'How much is a men’s haircut near Smithtown at Light?', a: 'A haircut is $25. Haircut and beard together are $45.' },
      { q: 'Do you cut longer hair with scissors?', a: 'Yes. Scissor cuts are part of our regular menu.' },
      { q: 'What are the hours?', a: 'Open 7 days a week, 8:00 AM to 7:00 PM. Call (516) 274-2415 with any questions.' },
    ],
    updated: '2026-12-31',
  },
  {
    slug: 'skin-fade-centereach', kind: 'service', short: 'Skin fades', keyword: 'skin fade centereach',
    title: 'Skin Fade in Centereach, NY · $25',
    description: 'Skin fades in Centereach, NY at Light Barbershop: low, mid and high fades blended by hand, sharp line-ups. $25 haircuts, walk-ins welcome.',
    eyebrow: 'Fades · Centereach, NY', h1: 'Skin fades in Centereach,', emphasis: 'blended clean.',
    lead: 'Want a skin fade in Centereach that blends smoothly from skin to length? At Light Barbershop every fade starts with a quick consultation and ends with a crisp line-up — $25, walk-ins welcome.',
    image: '/light/fade-detail.webp',
    sections: [
      { h2: 'Low, mid or high skin fade — which one suits you?', body: [
        'A low skin fade starts just above the ears and keeps more weight on the sides; a mid fade sits around the temple for a balanced, everyday look; a high fade takes the skin higher for maximum contrast.',
        'Head shape, hair texture and how you style the top all matter. We’ll look at all three and recommend a height before the clippers come out.' ] },
      { h2: 'How we cut a skin fade', body: ['Our process, step by step:'], bullets: [
        'Consultation: fade height, length on top, line-up style',
        'Baseline set with clippers, then blended up through the guards',
        'Detail work with trimmers and a razor-sharp line-up',
        'Top cut and styled to match the fade',
        'Optional hot towel finish ($7)' ] },
      { h2: 'Keeping your fade fresh', body: [
        'Skin fades grow out fastest at the bottom. Most clients come back every two to three weeks to keep the blend clean; a shape-up ($15) between cuts keeps the edges sharp.' ] },
      { h2: 'Skin fade vs. taper', body: ['A taper gradually shortens the hair around the ears and neckline but usually stops before reaching skin; a skin fade blends all the way down to the skin for a sharper contrast. Tapers grow out more softly; skin fades look crisper but need more frequent touch-ups.', 'Not sure which you want? Tell us how often you plan to come back and we’ll recommend the one that fits.'] },
      { h2: 'Styling the top', body: ['The fade is only half the cut. We’ll shape the top to match — short and textured, a classic side part, curls kept full or a longer style pushed back — and show you how to style it at home in a minute or two.'] },
    ],
    faqs: [
      { q: 'How much is a skin fade at Light?', a: 'A skin fade is $25. Add a beard for $45 total.' },
      { q: 'How long does a skin fade take?', a: 'It depends on the cut and detail work — we never rush the blend. Call (516) 274-2415 if you’re on a tight schedule.' },
      { q: 'Can I get a skin fade without an appointment?', a: 'Yes — walk-ins are welcome.' },
      { q: 'Do you do fades on curly or textured hair?', a: 'Yes. We adjust the blend and top cut to your texture.' },
    ],
    updated: UPDATED,
  },
  {
    slug: 'beard-trim-centereach', kind: 'service', short: 'Beard trims', keyword: 'beard trim centereach',
    title: 'Beard Trim in Centereach, NY · $20',
    description: 'Beard trims in Centereach, NY at Light Barbershop: shaping, line-ups and hot-towel finish. Beard $20, haircut & beard $45. Walk-ins welcome.',
    eyebrow: 'Beards · Centereach, NY', h1: 'Beard trims in Centereach,', emphasis: 'shaped to your face.',
    lead: 'Get a beard trim in Centereach that’s shaped around your face, not just shortened. Light Barbershop does beard shaping, sharp line-ups and hot-towel finishes — $20, or $45 with a haircut.',
    image: '/light/beard-ritual.webp',
    sections: [
      { h2: 'Beard shaping that fits your face', body: [
        'A good beard trim balances your face shape: cleaner cheek lines, a defined neckline and the right length at the chin. We’ll check how your beard grows and suggest a shape that’s easy to keep up at home.' ] },
      { h2: 'What’s included', body: ['Every beard trim at Light covers:'], bullets: [
        'Consultation on length and shape',
        'Bulk trim and blending into the sideburns',
        'Cheek and neck lines cleaned up',
        'Moustache detail',
        'Optional hot towel finish ($7)' ] },
      { h2: 'Haircut & beard combo', body: [
        'Most clients pair a beard trim with a haircut so the fade and beard blend together. The combo is $45.' ] },
      { h2: 'Common beard shapes', body: ['Shorter boxed beards, fuller rounded beards, longer tapered beards and stubble kept neat with a sharp neckline are all popular. We’ll recommend a shape based on your jawline and how your beard grows, including any patchy areas we can work around.', 'If you’re growing your beard out, regular trims keep it shaped while it fills in.'] },
      { h2: 'Keeping your beard sharp at home', body: ['Between visits, wash and condition your beard a few times a week, use a little beard oil to keep it soft, and trim only the neckline if it starts to look untidy. We’re happy to show you where your lines should sit so you don’t take off too much.'] },
    ],
    faqs: [
      { q: 'How much is a beard trim in Centereach at Light?', a: 'A beard trim is $20. A haircut & beard combo is $45.' },
      { q: 'Do you do hot towel beard treatments?', a: 'Yes — add a hot towel finish for $7.' },
      { q: 'How often should I trim my beard?', a: 'Every two to four weeks keeps the shape clean, depending on how fast your beard grows.' },
    ],
    updated: UPDATED,
  },
  {
    slug: 'kids-haircuts-centereach', kind: 'service', short: 'Kids haircuts', keyword: 'kids haircuts centereach',
    title: 'Kids Haircuts in Centereach, NY · $25',
    description: 'Kids haircuts in Centereach, NY at Light Barbershop: patient barbers, classic and modern cuts, fades for kids. $25, walk-ins welcome.',
    eyebrow: 'Kids cuts · Centereach, NY', h1: 'Kids haircuts in Centereach,', emphasis: 'same care, same chair.',
    lead: 'Looking for kids haircuts in Centereach? Light Barbershop gives kids the same care as every other client — patient, unhurried and tidy — for $25, with walk-ins welcome.',
    image: '/light/style-portrait.webp',
    sections: [
      { h2: 'A relaxed first barbershop visit', body: [
        'A calm, friendly barber makes all the difference for younger kids. We take it slow, explain what we’re doing and keep the cut simple when patience runs short.',
        'Parents are welcome to stay close by and tell us exactly what they want.' ] },
      { h2: 'Popular kids cuts', body: ['From school-ready to sharp:'], bullets: [
        'Classic short back and sides',
        'Low fades and tapers',
        'Scissor cuts for longer styles',
        'Clean line-ups for picture day' ] },
      { h2: 'Tips for a smooth visit', body: [
        'Bring a photo of the cut you like, and if you can, come at a time of day when your child is rested. Busy afternoon? Call ahead and we’ll tell you the wait.' ] },
      { h2: 'Kids fades and modern styles', body: ['Older kids often want what they see on their favorite athletes — low fades, textured tops and clean line-ups. We can do those safely and neatly, and we’ll keep it age-appropriate and easy to maintain.', 'For younger kids, we keep things simple and quick so the visit stays fun.'] },
      { h2: 'Back-to-school and picture day', body: ['Busy times like back-to-school and picture day fill up fast. Walk-ins are always welcome, but on those days a quick call to (516) 274-2415 helps you plan around the wait.'] },
    ],
    faqs: [
      { q: 'How much is a kids haircut?', a: 'Kids cuts are $25.' },
      { q: 'Can parents stay during the haircut?', a: 'Of course — stay close and tell us what you’d like.' },
      { q: 'Do I need an appointment for my child?', a: 'No, walk-ins are welcome. Call (516) 274-2415 to check the wait.' },
    ],
    updated: UPDATED,
  },
  {
    slug: 'hot-towel-shave-centereach', kind: 'service', short: 'Hot towel shaves', keyword: 'hot towel shave centereach',
    title: 'Hot Towel Shave & Finish in Centereach, NY',
    description: 'Hot towel shaves and finishes in Centereach, NY at Light Barbershop: traditional barbering rituals, razor line-ups and face masks. Walk-ins welcome.',
    eyebrow: 'Shaves · Centereach, NY', h1: 'Hot towel shaves in Centereach,', emphasis: 'the classic ritual.',
    lead: 'Treat yourself to a hot towel shave in Centereach. At Light Barbershop, traditional barbering rituals — hot towels, careful razor work and a calm finish — round off your cut. Hot towel add-on $7.',
    image: '/light/grooming-ritual-dark.webp',
    sections: [
      { h2: 'Why a hot towel makes the difference', body: [
        'Warmth softens the hair and opens up the skin, so the razor glides and the finish feels smoother. It’s also the most relaxing few minutes you’ll spend all week.' ] },
      { h2: 'Finishing services', body: ['Add any of these to your cut or beard trim:'], bullets: [
        'Hot towel finish — $7',
        'Face mask — $7',
        'Wax — $7',
        'Hair wash — $7' ] },
      { h2: 'Pair it with a cut or beard trim', body: [
        'A hot towel finish is the perfect end to a haircut ($25), beard trim ($20) or the haircut & beard combo ($45).' ] },
      { h2: 'What a traditional finish feels like', body: ['After the cut, a hot towel goes on to relax the skin, followed by careful razor work along the line-up and neckline. A face mask can follow for a refreshed, clean feeling — it’s the classic barbershop experience, done without rushing.', 'It’s a favorite before weddings, interviews and big nights out.'] },
      { h2: 'Good for your skin and your line-up', body: ['Warming the skin before razor work helps reduce irritation and gives a smoother edge. If you’re prone to razor bumps, tell us before we start and we’ll adjust the technique.'] },
    ],
    faqs: [
      { q: 'How much is a hot towel finish?', a: 'A hot towel finish is $7 as an add-on.' },
      { q: 'Can I add a face mask?', a: 'Yes — face masks are $7.' },
      { q: 'Do I need to book?', a: 'No, walk-ins are welcome. Call (516) 274-2415 to check the wait.' },
    ],
    updated: UPDATED,
  },
];

export const getLocalPage = (slug: string) => localPages.find(page => page.slug === slug);
