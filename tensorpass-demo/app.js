import { services, followUpDraft } from './catalogue.js';
import { ask, catalogueTools } from './ai-connect-adapter.js';
// Set tools before the deferred AI Connect elements script (next tag) defines the element.
const aiChat=document.querySelector('#ai-connect-chat'); if(aiChat) aiChat.tools=catalogueTools;
const catalogue=document.querySelector('#catalogue');
catalogue.innerHTML=services.map(s=>`<article class="card"><h3>${s.name}</h3><p class="price">${s.price}</p><p>${s.timeline}</p></article>`).join('');
const form=document.querySelector('#chat-form'), input=document.querySelector('#question'), status=document.querySelector('#status'), answer=document.querySelector('#answer'), followup=document.querySelector('#followup');
async function run(question, simulateError=false){
  status.textContent='Checking the trusted catalogue…'; answer.hidden=true; answer.classList.remove('error');
  try{
    const text=await ask(question,{simulateError});
    status.textContent='Answer ready.'; answer.textContent=text; answer.hidden=false;
    followup.textContent=followUpDraft(question);
  }catch(error){
    status.textContent='Something needs attention.'; answer.textContent=error.message; answer.classList.add('error'); answer.hidden=false;
  }
}
form.addEventListener('submit',e=>{e.preventDefault(); const q=input.value.trim(); if(!q){status.textContent='Type a question first, or choose one above.'; input.focus(); return;} run(q);});
document.querySelectorAll('[data-q]').forEach(b=>b.addEventListener('click',()=>{input.value=b.dataset.q; run(b.dataset.q);}));
document.querySelector('#simulate-error').addEventListener('click',()=>run(input.value.trim()||'Follow up my open quote',true));
