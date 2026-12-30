import { FiPlus } from 'react-icons/fi';
import { business } from '@/data/light';
const questions = [
  ['How do I book an appointment?', <>Give us a call at <a href={business.phoneHref}>{business.phone}</a>. We’ll help you choose a service and find a time for your visit.</>],
  ['Can I stop by without an appointment?', <>Yes — walk-ins are always welcome. On busy days, call ahead at <a href={business.phoneHref}>{business.phone}</a> and we’ll tell you the wait.</>],
  ['Where can I find you?', <>We’re at {business.address}, {business.locality}. <a href={business.maps} target="_blank" rel="noopener noreferrer">Open directions in Google Maps.</a></>],
  ['What if I’m not sure which haircut to choose?', <>Bring a photo you like or tell us what you want from your next cut. We’ll talk through your hair, your routine, and the details that make the style yours.</>],
  ['How much do your services cost?', <>Haircuts, skin fades and kids cuts are $25, haircut &amp; beard $45, full service (haircut, beard, hot towel shave &amp; eyebrows) $50, beard $20, shape up $15, and hot towel, wax, hair wash or face mask $7 each. Call to confirm current pricing.</>],
] as const;
export default function Questions() {
  return <section className="light-questions light-section"><div className="light-container questions-grid"><div><p className="light-eyebrow"><span /> BEFORE YOU VISIT</p><h2>A few things<br /><em>you might ask.</em></h2><p>Something else on your mind?<br /><a href={business.phoneHref}>We’re a phone call away.</a></p></div><div>{questions.map(([question, answer]) => <details key={question} name="visit-questions"><summary>{question}<FiPlus /></summary><div>{answer}</div></details>)}</div></div></section>;
}
