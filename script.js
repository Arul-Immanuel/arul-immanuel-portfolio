const menuButton=document.querySelector('.menu');const nav=document.querySelector('.nav');menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');}));document.querySelectorAll('.filters button').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('.filters button').forEach(b=>b.classList.remove('active'));button.classList.add('active');const filter=button.dataset.filter;document.querySelectorAll('.cert').forEach(card=>{card.hidden=filter!=='all'&&card.dataset.source!==filter;});}));
const certModal=document.querySelector('#certModal');
const certModalImage=document.querySelector('#certModalImage');
const certModalTitle=document.querySelector('#certModalTitle');
const certModalMeta=document.querySelector('#certModalMeta');
const certModalOriginal=document.querySelector('#certModalOriginal');
const certModalClose=document.querySelector('#certModalClose');
let previouslyFocused=null;
function closeCertificateModal(){
  if(!certModal||certModal.hidden)return;
  certModal.hidden=true;
  certModal.setAttribute('aria-hidden','true');
  certModalImage.removeAttribute('src');
  certModalOriginal.removeAttribute('href');
  document.body.classList.remove('cert-modal-open');
  if(previouslyFocused)previouslyFocused.focus();
}
document.querySelectorAll('.cert-image').forEach(card=>card.addEventListener('click',()=>{
  previouslyFocused=card;
  const image=card.dataset.image;
  certModalImage.src=image;
  certModalImage.alt=(card.dataset.title||'Certificate')+' page image';
  certModalOriginal.href=image;
  certModalTitle.textContent=card.dataset.title||'Certificate';
  certModalMeta.textContent=card.querySelector('small')?.textContent+' · '+(card.dataset.meta||'');
  certModal.hidden=false;
  certModal.setAttribute('aria-hidden','false');
  document.body.classList.add('cert-modal-open');
  certModalClose.focus();
}));
certModalClose?.addEventListener('click',closeCertificateModal);
certModal?.addEventListener('click',event=>{
  if(event.target?.dataset?.certClose==='true')closeCertificateModal();
});
document.addEventListener('keydown',event=>{
  if(event.key==='Escape')closeCertificateModal();
});
