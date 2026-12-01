const menu = document.querySelector('#navigation');
const menuButton = document.querySelector('#menu-toggle');
const divisionsMenu = menu.querySelector('details');
document.documentElement.classList.add('has-js');

function setMenu(open) {
  menu.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  if (!open) divisionsMenu.open = false;
}

menuButton.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  if (divisionsMenu.open) {
    divisionsMenu.open = false;
    divisionsMenu.querySelector('summary').focus();
  } else if (menu.classList.contains('open')) {
    setMenu(false);
    menuButton.focus();
  }
});
document.addEventListener('click', event => {
  if (!divisionsMenu.contains(event.target)) divisionsMenu.open = false;
  if (!event.target.closest('.header')) setMenu(false);
});
menu.addEventListener('focusout', event => {
  if (event.relatedTarget && !menu.contains(event.relatedTarget)) setMenu(false);
});
matchMedia('(min-width:801px)').addEventListener('change', () => setMenu(false));
