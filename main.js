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
const email = ''; // Set to the confirmed public business inbox when supplied.
if (form) {
  const status = document.querySelector('#inquiry-status');
  const button = document.querySelector('#inquiry-button');
  const note = document.querySelector('#inquiry-note');
  button.disabled = false;
  if (email) {
    button.textContent = 'Open email draft ↗';
    note.textContent = 'This opens your email app. Review and send your message there; nothing is submitted through this website.';
  }
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const data = new FormData(form);
    const body = 'School or organization: ' + data.get('school') + '\nArea of interest: ' + data.get('service') + '\n\nProject details:\n' + data.get('project');
    if (email) {
      window.location.href = 'mailto:' + email + '?subject=' + encodeURIComponent('vo edtech consulting inquiry') + '&body=' + encodeURIComponent(body);
      status.textContent = 'Your email app should open. Review the draft before sending.';
      return;
    }
    try {
      if (!navigator.clipboard) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(body);
      status.textContent = 'Project brief copied. Nothing has been sent.';
    } catch {
      const copy = document.createElement('textarea'); copy.value = body; copy.readOnly = true;
      copy.setAttribute('aria-label','Project brief to copy'); copy.rows = 6;
      status.replaceChildren(document.createTextNode('Select and copy your project brief below.'),copy);
      copy.select();
    }
  });
}
