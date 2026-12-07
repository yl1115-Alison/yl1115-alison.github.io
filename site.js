const dialog = document.querySelector('#photo-dialog');
if (dialog) {
 const photo = dialog.querySelector('img');
 document.querySelectorAll('[data-photo]').forEach(button => {
  button.addEventListener('click', () => {
   photo.src = button.dataset.photo;
   photo.alt = button.querySelector('img').alt;
   dialog.showModal();
  });
 });
 dialog.querySelector('button').addEventListener('click', () => dialog.close());
 dialog.addEventListener('click', event => { if(event.target === dialog) dialog.close(); });
}
const navigation = [...document.querySelectorAll('nav a[href^="#"]')];
const sections = navigation.map(link => document.querySelector(link.getAttribute('href')));
let scheduled = false;
function updateNavigation() {
 const offset = document.querySelector('.site-header').getBoundingClientRect().height + 45;
 let active = 0;
 sections.forEach((section, index) => { if (section.getBoundingClientRect().top <= offset) active = index; });
 navigation.forEach((link, index) => {
  if (index === active) link.setAttribute('aria-current', 'location');
  else link.removeAttribute('aria-current');
 });
 scheduled = false;
}
window.addEventListener('scroll', () => {
 if (!scheduled) { scheduled = true; requestAnimationFrame(updateNavigation); }
}, {passive:true});
window.addEventListener('resize', updateNavigation);
window.addEventListener('load', updateNavigation);
updateNavigation();
