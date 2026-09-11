import { FiPlus } from 'react-icons/fi';
import { business } from '@/data/light';
const questions = [
  ['How do I book an appointment?', <>Give us a call at <a href={business.phoneHref}>{business.phone}</a>. We’ll help you choose a service and find a time for your visit.</>],
  ['Can I stop by without an appointment?', <>Call ahead to check same-day availability and current opening hours. We’ll let you know the best time to come in.</>],
  ['Where can I find you?', <>We’re at {business.address}, {business.locality}. <a href={business.maps} target="_blank" rel="noopener noreferrer">Open directions in Google Maps.</a></>],
  ['What if I’m not sure which haircut to choose?', <>Bring a photo you like or tell us what you want from your next cut. We’ll talk through your hair, your routine, and the details that make the style yours.</>],
  ['How much do your services cost?', <>Call us for current pricing. We’ll walk you through your options and confirm the cost before your service.</>],
] as const;
export default function Questions() {
  return <section className="light-questions light-section"><div className="light-container questions-grid"><div><p className="light-eyebrow"><span /> BEFORE YOU VISIT</p><h2>A few things<br /><em>you might ask.</em></h2><p>Something else on your mind?<br /><a href={business.phoneHref}>We’re a phone call away.</a></p></div><div>{questions.map(([question, answer]) => <details key={question} name="visit-questions"><summary>{question}<FiPlus /></summary><div>{answer}</div></details>)}</div></div></section>;
}
