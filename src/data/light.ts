export const business = {
  name: 'Light Barbershop',
  phone: '+1 (516) 274-2415',
  phoneHref: 'tel:+15162742415',
  address: '2433 Middle Country Road',
  locality: 'Centereach, NY 11720',
  maps: 'https://maps.google.com/?cid=11773564154375942385',
  instagram: 'https://www.instagram.com/light_barbershop34/',
  instagramHandle: '@light_barbershop34',
};
/** Opening hours (Eastern Time). Used on the site and in the BarberShop schema. */
export const hours = {
  summary: 'Open 7 days a week',
  range: '8:00 AM – 7:00 PM',
  short: 'Open daily · 8 AM – 7 PM',
  opens: '08:00',
  closes: '19:00',
  timeZone: 'America/New_York',
  days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
};
export const navigation = [
  { label: 'Home', href: '/' },
  { label: 'Our story', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'The lookbook', href: '/gallery' },
  { label: 'Journal', href: '/blog' },
  { label: 'Visit us', href: '/contact' },
];
export const servicePrices: { title: string; price: number; detail?: string }[] = [
  { title: 'Full service', price: 50, detail: 'Haircut, beard, hot towel shave & eyebrows' },
  { title: 'Haircut & beard', price: 45 },
  { title: 'Haircut', price: 25 },
  { title: 'Skin fade', price: 25 },
  { title: 'Beard', price: 20 },
  { title: 'Shape up', price: 15 },
  { title: 'Kids cuts', price: 25 },
  { title: 'Hot towel', price: 7 },
  { title: 'Wax', price: 7 },
  { title: 'Hair wash', price: 7 },
  { title: 'Face mask', price: 7 },
];
export const treatments = [
  { id: '01', title: 'The signature cut', category: 'HAIRCUTS & STYLING', image: '/light/haircut-craft-dark.webp', description: 'From a timeless scissor cut to a clean, modern fade. A considered cut, shaped around you.', details: ['Classic haircuts', 'Skin fades & tapers', 'Scissor cuts & styling'] },
  { id: '02', title: 'The perfect finish', category: 'BEARD & GROOMING', image: '/light/style-portrait.webp', description: 'Clean lines. Balanced proportions. Thoughtful detailing that brings your whole look together.', details: ['Beard trims & shaping', 'Precision line-ups', 'Haircut & beard combinations'] },
  { id: '03', title: 'The classic ritual', category: 'SHAVES & FINISHING', image: '/light/grooming-ritual-dark.webp', description: 'Take a moment for yourself. Traditional barbering rituals with an unhurried, personal touch.', details: ['Traditional shaves', 'Hot towel finishing', 'Personal grooming advice'] },
];
export const looks = [
  { image: '/light/style-portrait.webp', title: 'The modern classic', category: 'Haircuts', position: 'center' },
  { image: '/light/haircut-craft-dark.webp', title: 'Precision in every detail', category: 'Haircuts', position: 'center' },
  { image: '/light/grooming-ritual-dark.webp', title: 'A moment for yourself', category: 'Beard & shave', position: '35% center' },
  { image: '/light/barbershop-hero.webp', title: 'Timeless by design', category: 'The space', position: '75% center' },
];
