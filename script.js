const money = n => new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(n);
function updateCalculator(){
  const amount=Number(document.querySelector('#amount')?.value||100000);
  const rate=Number(document.querySelector('#rate')?.value||12);
  const months=Number(document.querySelector('#tenure')?.value||24);
  const monthly=rate/1200;
  const emi=monthly===0?amount/months:amount*monthly*Math.pow(1+monthly,months)/(Math.pow(1+monthly,months)-1);
  const total=emi*months, interest=total-amount;
  const set=(id,value)=>{const el=document.getElementById(id);if(el)el.textContent=value};
  set('amount-value',money(amount));set('rate-value',rate+'%');set('tenure-value',months+' months');
  set('emi',money(emi));set('principal',money(amount));set('interest',money(interest));set('total',money(total));set('hero-emi',money(emi));
}
['amount','rate','tenure'].forEach(id=>document.getElementById(id)?.addEventListener('input',updateCalculator));
updateCalculator();
document.getElementById('year')?.append(String(new Date().getFullYear()));
const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav');
toggle?.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});
document.querySelectorAll('.nav a').forEach(a=>a.addEventListener('click',()=>nav?.classList.remove('open')));
document.getElementById('enquiry-form')?.addEventListener('submit',e=>{
  e.preventDefault();
  const name=document.getElementById('name').value.trim();
  const phone=document.getElementById('phone').value.trim();
  const loan=document.getElementById('loan').value;
  if(!/^[0-9]{10}$/.test(phone)){document.getElementById('form-message').textContent='Please enter a valid 10-digit mobile number.';return;}
  const message=`Hello Loan10Minute App, I would like information about loan options.%0AName: ${encodeURIComponent(name)}%0AMobile: ${encodeURIComponent(phone)}%0AEnquiry: ${encodeURIComponent(loan)}`;
  window.open(`https://wa.me/917667142217?text=${message}`,'_blank','noopener');
  document.getElementById('form-message').textContent='WhatsApp opened. Please review the message and send it yourself.';
});
