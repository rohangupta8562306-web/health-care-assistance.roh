// Mobile menu toggle
const menuBtn = document.querySelector('.menu-btn');
const mobileNav = document.getElementById('mobile-nav');
if(menuBtn){
  menuBtn.addEventListener('click', () => {
    const expanded = menuBtn.getAttribute('aria-expanded') === 'true';
    menuBtn.setAttribute('aria-expanded', String(!expanded));
    mobileNav.hidden = expanded;
  });
}

// Form handler (demo only)
function handleSubmit(e){
  e.preventDefault();
  const form = e.target;
  const msg = document.getElementById('form-msg');
  const data = new FormData(form);
  const name = data.get('name');
  const type = data.get('type');
  msg.textContent = `Thanks, ${name}! Your ${type || 'appointment'} request was received. We just sent a confirmation.`;
  form.reset();
  return false;
}

// Set dynamic year
document.getElementById('year').textContent = new Date().getFullYear();
document.querySelectorAll('.btn.social').forEach(btn => {
  btn.addEventListener('click', e => {
    e.preventDefault();
    alert(`Logging in with ${btn.textContent.trim()}...`);
  });
});
