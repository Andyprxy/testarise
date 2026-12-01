document.querySelector('#year').textContent = new Date().getFullYear();
// Preserve bookmarked sections from the single-page site.
const legacyRoutes = { '#company-profile': './about/', '#questions': './faqs/', '#market': './about/#market' };
function followLegacyLink() {
  if (document.querySelector('main #about') && Object.hasOwn(legacyRoutes, location.hash)) {
    location.replace(legacyRoutes[location.hash]);
  }
}
followLegacyLink();
window.addEventListener('hashchange', followLegacyLink);
