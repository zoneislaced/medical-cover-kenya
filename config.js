window.MCK_CONFIG = Object.freeze({
  phoneHref: 'tel:+254706855633',
  whatsappHref:
    'https://wa.me/254706855633?text=Hello%20Medical%20Cover%20Kenya%2C%20I%27d%20like%20to%20enquire%20about%20medical%20cover.',
  whatsappBaseHref: 'https://wa.me/254706855633',
  callLabelPrimary: 'Speak to an Advisor',
  callLabelShort: 'Call Us',
  whatsappLabel: 'Chat on WhatsApp'
});

document.addEventListener('DOMContentLoaded', () => {
  const cfg = window.MCK_CONFIG;
  if (!cfg) return;
  document.querySelectorAll('[data-contact-tel]').forEach((el) => {
    el.setAttribute('href', cfg.phoneHref);
  });
  document.querySelectorAll('[data-contact-wa]').forEach((el) => {
    el.setAttribute(
      'href',
      el.dataset.contactWa === 'base' ? cfg.whatsappBaseHref : cfg.whatsappHref
    );
  });
});
