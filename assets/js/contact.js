const form = document.querySelector('#enquiry-form');
const { email, whatsapp, enquiry } = window.ARISE;
const division = form.elements.division;
const service = form.elements.service;
const statusBox = document.querySelector('#form-status');
const draftActions = document.querySelector('#draft-actions');
let draft = '';

function refreshServices() {
  service.replaceChildren(new Option('Select a service, if known', ''));
  for (const name of enquiry.services[division.value] || []) service.add(new Option(name));
  service.disabled = !division.value;
}
const requested = new URLSearchParams(location.search).get('division');
if (Object.hasOwn(enquiry.services, requested)) division.value = requested;
refreshServices();
division.addEventListener('change', refreshServices);
form.addEventListener('input', () => {
  draftActions.hidden = true;
  statusBox.hidden = true;
  document.querySelector('#manual-copy')?.remove();
});
form.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(form);
  const get = key => String(data.get(key) || '').trim();
  statusBox.hidden = false;
  if (!get('name') || get('message').length < 10) {
    statusBox.textContent = 'Enter your name and a project description of at least ten characters.';
    return;
  }
  const subject = 'Arise enquiry — ' + division.selectedOptions[0].text;
  const fields = { name:'Name', organisation:'Organisation', email:'Email', phone:'Contact number', service:'Service', location:'Project location' };
  draft = [subject, ...Object.entries(fields).filter(([key]) => get(key)).map(([key, label]) => label + ': ' + get(key)), '', get('message'), '', 'I consent to Arise using these details to respond to this enquiry.'].join('\n');
  const useWhatsApp = event.submitter?.value === 'whatsapp';
  const url = useWhatsApp ? 'https://wa.me/' + whatsapp.replace(/\D/g, '') + '?text=' + encodeURIComponent(draft) : 'mailto:' + email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(draft);
  const reopen = document.createElement('a');
  reopen.href = url;
  reopen.textContent = 'Open draft again ↗';
  if (useWhatsApp) {
    reopen.target = '_blank';
    reopen.rel = 'noopener noreferrer';
    window.open(url, '_blank', 'noopener,noreferrer');
  } else {
    location.href = url;
  }
  statusBox.replaceChildren('Draft prepared. Review and send it in your chosen app. ', reopen);
  draftActions.hidden = false;
});
document.querySelector('#copy-draft').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(draft);
    statusBox.textContent = 'Enquiry copied.';
  } catch {
    let field = document.querySelector('#manual-copy');
    if (!field) {
      field = document.createElement('textarea');
      field.id = 'manual-copy';
      field.readOnly = true;
      field.setAttribute('aria-label', 'Enquiry text to copy');
      draftActions.append(field);
    }
    field.value = draft;
    field.select();
    statusBox.textContent = 'Copy the selected enquiry text.';
  }
});
