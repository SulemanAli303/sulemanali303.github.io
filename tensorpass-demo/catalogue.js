export const services = [
  { id:'website-refresh', name:'Website refresh', price:'From USD 1,500', timeline:'2 to 3 weeks', keywords:['website','site','refresh','price','cost','much'], answer:'A focused website refresh starts at USD 1,500 and usually takes 2 to 3 weeks, depending on content and integrations.' },
  { id:'automation-setup', name:'Business automation setup', price:'From USD 2,000', timeline:'1 to 2 weeks', keywords:['automation','setup','workflow','long','take','timeline'], answer:'A first automation setup starts at USD 2,000 and usually takes 1 to 2 weeks. We start with one measurable workflow, then expand after it proves value.' },
  { id:'mobile-consultation', name:'Mobile product consultation', price:'USD 500 per day', timeline:'Booked by the day', keywords:['mobile','ios','app','consultation','consultant'], answer:'Mobile product consultation is USD 500 per day, project based, with architecture, delivery, and release risks reviewed before build work starts.' },
];
export const faqs = [
  { keywords:['refund','refunds','cancel','cancellation'], answer:'Work is scoped in small milestones. If a milestone has not started, it can be cancelled before work begins. Completed milestone terms are agreed in writing before payment.' },
  { keywords:['quote','follow','follow-up','follow up','open'], answer:'Yes. Share the quote reference and the decision you need. The assistant can draft a polite follow-up with one clear next step, and a person reviews it before anything is sent.' },
];
export function findAnswer(question){
  const q = question.toLowerCase().trim();
  if(!q) return null;
  const faq = faqs.find(f => f.keywords.some(k => q.includes(k)));
  if(faq) return faq.answer;
  const scored = services.map(s => ({s, score:s.keywords.filter(k=>q.includes(k)).length})).sort((a,b)=>b.score-a.score);
  return scored[0].score ? scored[0].s.answer : null;
}
export function followUpDraft(question){
  return `Hi, just following up on your quote. Based on your question (“${question.trim()}”), the next step is a short call to confirm scope, timing, and the fixed milestone price. Would tomorrow work for you?`;
}
