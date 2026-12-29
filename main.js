'use strict';
const nav = document.querySelector('#navigation');
const toggle = document.querySelector('.nav-toggle');
if (nav && toggle) {
  const close = () => { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); };
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', close));
  document.addEventListener('keydown', event => { if (event.key === 'Escape') close(); });
  window.addEventListener('resize', () => { if (window.innerWidth > 850) close(); });
}
const year = document.querySelector('#year'); if (year) year.textContent = new Date().getFullYear();
const service = document.querySelector('#service');
document.querySelectorAll('[data-service]').forEach(link => link.addEventListener('click', () => {
  if (service) service.value = link.dataset.service;
}));
const form = document.querySelector('#inquiry-form');
const email = 'ttvo@technologist.com';
if (form) {
  const status = document.querySelector('#inquiry-status');
  const button = document.querySelector('#inquiry-button');
  const copyButton = document.querySelector('#copy-brief');
  button.disabled = false;
  copyButton.disabled = false;
  const getBrief = () => {
    const data = new FormData(form);
    return 'School or organization: ' + data.get('school').trim() + '\nArea of interest: ' + data.get('service') + '\n\nProject details:\n' + data.get('project').trim();
  };
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const body = getBrief();
    window.location.href = 'mailto:' + email + '?subject=' + encodeURIComponent('vo edtech consulting inquiry') + '&body=' + encodeURIComponent(body);
    status.textContent = 'Your email app should open. If it does not, copy your brief and email ' + email + ' directly.';
  });
  copyButton.addEventListener('click', async () => {
    if (!form.reportValidity()) return;
    const body = getBrief();
    try {
      if (!navigator.clipboard) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(body);
      status.textContent = 'Brief copied. Paste it into an email to ' + email + '. Nothing has been sent.';
    } catch {
      const copy = document.createElement('textarea'); copy.value = body; copy.readOnly = true;
      copy.setAttribute('aria-label','Project brief to copy'); copy.rows = 6;
      status.replaceChildren(document.createTextNode('Select and copy your project brief below.'),copy);
      copy.select();
    }
  });
}
