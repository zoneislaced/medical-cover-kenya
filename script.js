const header = document.querySelector('.site-header');
const menuToggle = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('.mobile-nav');
window.addEventListener('scroll', () => header?.classList.toggle('scrolled', window.scrollY > 10), { passive: true });
menuToggle?.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') !== 'true';
  menuToggle.setAttribute('aria-expanded', String(open));
  mobileNav?.classList.toggle('open', open);
  mobileNav?.setAttribute('aria-hidden', String(!open));
});
mobileNav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  menuToggle?.setAttribute('aria-expanded', 'false');
  mobileNav?.classList.remove('open');
  mobileNav?.setAttribute('aria-hidden', 'true');
}));
const revealTargets = document.querySelectorAll('.section-heading, .cover-tile, .step, .benefit-card, .provider-item, .why-grid, .faq-list, .cta-box');
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  revealTargets.forEach(el => el.classList.add('reveal'));
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
  }), { threshold: 0.12 });
  revealTargets.forEach(el => observer.observe(el));
}
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

const modal = document.querySelector('#quote-modal');
const content = document.querySelector('#quote-form-content');
const stepLabel = document.querySelector('#quote-step-label');
const progressBar = document.querySelector('#quote-progress-bar');
const closeButtons = document.querySelectorAll('[data-close-modal]');
const state = { cover_type: '', country: 'Kenya', country_code: 'ke', phone_country_code: '254', adults: '', children: '0', age_band: '', employee_count: '', benefits: [], budget: '', start_when: '', existing_cover: '', full_name: '', phone: '', email: '', contact_method: 'WhatsApp', consent: false, marketing_opt_in: false };
let step = 1;
let submitting = false;
const countries = [{"code":"af","name":"Afghanistan"},{"code":"al","name":"Albania"},{"code":"dz","name":"Algeria"},{"code":"as","name":"American Samoa"},{"code":"ad","name":"Andorra"},{"code":"ao","name":"Angola"},{"code":"ai","name":"Anguilla"},{"code":"aq","name":"Antarctica"},{"code":"ag","name":"Antigua and Barbuda"},{"code":"ar","name":"Argentina"},{"code":"am","name":"Armenia"},{"code":"aw","name":"Aruba"},{"code":"au","name":"Australia"},{"code":"at","name":"Austria"},{"code":"az","name":"Azerbaijan"},{"code":"bs","name":"Bahamas"},{"code":"bh","name":"Bahrain"},{"code":"bd","name":"Bangladesh"},{"code":"bb","name":"Barbados"},{"code":"by","name":"Belarus"},{"code":"be","name":"Belgium"},{"code":"bz","name":"Belize"},{"code":"bj","name":"Benin"},{"code":"bm","name":"Bermuda"},{"code":"bt","name":"Bhutan"},{"code":"bo","name":"Bolivia, Plurinational State of"},{"code":"bq","name":"Bonaire, Sint Eustatius and Saba"},{"code":"ba","name":"Bosnia and Herzegovina"},{"code":"bw","name":"Botswana"},{"code":"bv","name":"Bouvet Island"},{"code":"br","name":"Brazil"},{"code":"io","name":"British Indian Ocean Territory"},{"code":"bn","name":"Brunei Darussalam"},{"code":"bg","name":"Bulgaria"},{"code":"bf","name":"Burkina Faso"},{"code":"bi","name":"Burundi"},{"code":"cv","name":"Cabo Verde"},{"code":"kh","name":"Cambodia"},{"code":"cm","name":"Cameroon"},{"code":"ca","name":"Canada"},{"code":"ky","name":"Cayman Islands"},{"code":"cf","name":"Central African Republic"},{"code":"td","name":"Chad"},{"code":"cl","name":"Chile"},{"code":"cn","name":"China"},{"code":"cx","name":"Christmas Island"},{"code":"cc","name":"Cocos (Keeling) Islands"},{"code":"co","name":"Colombia"},{"code":"km","name":"Comoros"},{"code":"cg","name":"Congo"},{"code":"cd","name":"Congo, The Democratic Republic of the"},{"code":"ck","name":"Cook Islands"},{"code":"cr","name":"Costa Rica"},{"code":"hr","name":"Croatia"},{"code":"cu","name":"Cuba"},{"code":"cw","name":"Curaçao"},{"code":"cy","name":"Cyprus"},{"code":"cz","name":"Czechia"},{"code":"ci","name":"Côte d'Ivoire"},{"code":"dk","name":"Denmark"},{"code":"dj","name":"Djibouti"},{"code":"dm","name":"Dominica"},{"code":"do","name":"Dominican Republic"},{"code":"ec","name":"Ecuador"},{"code":"eg","name":"Egypt"},{"code":"sv","name":"El Salvador"},{"code":"gq","name":"Equatorial Guinea"},{"code":"er","name":"Eritrea"},{"code":"ee","name":"Estonia"},{"code":"sz","name":"Eswatini"},{"code":"et","name":"Ethiopia"},{"code":"fk","name":"Falkland Islands (Malvinas)"},{"code":"fo","name":"Faroe Islands"},{"code":"fj","name":"Fiji"},{"code":"fi","name":"Finland"},{"code":"fr","name":"France"},{"code":"gf","name":"French Guiana"},{"code":"pf","name":"French Polynesia"},{"code":"tf","name":"French Southern Territories"},{"code":"ga","name":"Gabon"},{"code":"gm","name":"Gambia"},{"code":"ge","name":"Georgia"},{"code":"de","name":"Germany"},{"code":"gh","name":"Ghana"},{"code":"gi","name":"Gibraltar"},{"code":"gr","name":"Greece"},{"code":"gl","name":"Greenland"},{"code":"gd","name":"Grenada"},{"code":"gp","name":"Guadeloupe"},{"code":"gu","name":"Guam"},{"code":"gt","name":"Guatemala"},{"code":"gg","name":"Guernsey"},{"code":"gn","name":"Guinea"},{"code":"gw","name":"Guinea-Bissau"},{"code":"gy","name":"Guyana"},{"code":"ht","name":"Haiti"},{"code":"hm","name":"Heard Island and McDonald Islands"},{"code":"va","name":"Holy See (Vatican City State)"},{"code":"hn","name":"Honduras"},{"code":"hk","name":"Hong Kong"},{"code":"hu","name":"Hungary"},{"code":"is","name":"Iceland"},{"code":"in","name":"India"},{"code":"id","name":"Indonesia"},{"code":"ir","name":"Iran, Islamic Republic of"},{"code":"iq","name":"Iraq"},{"code":"ie","name":"Ireland"},{"code":"im","name":"Isle of Man"},{"code":"il","name":"Israel"},{"code":"it","name":"Italy"},{"code":"jm","name":"Jamaica"},{"code":"jp","name":"Japan"},{"code":"je","name":"Jersey"},{"code":"jo","name":"Jordan"},{"code":"kz","name":"Kazakhstan"},{"code":"ke","name":"Kenya"},{"code":"ki","name":"Kiribati"},{"code":"kp","name":"Korea, Democratic People's Republic of"},{"code":"kr","name":"Korea, Republic of"},{"code":"kw","name":"Kuwait"},{"code":"kg","name":"Kyrgyzstan"},{"code":"la","name":"Lao People's Democratic Republic"},{"code":"lv","name":"Latvia"},{"code":"lb","name":"Lebanon"},{"code":"ls","name":"Lesotho"},{"code":"lr","name":"Liberia"},{"code":"ly","name":"Libya"},{"code":"li","name":"Liechtenstein"},{"code":"lt","name":"Lithuania"},{"code":"lu","name":"Luxembourg"},{"code":"mo","name":"Macao"},{"code":"mg","name":"Madagascar"},{"code":"mw","name":"Malawi"},{"code":"my","name":"Malaysia"},{"code":"mv","name":"Maldives"},{"code":"ml","name":"Mali"},{"code":"mt","name":"Malta"},{"code":"mh","name":"Marshall Islands"},{"code":"mq","name":"Martinique"},{"code":"mr","name":"Mauritania"},{"code":"mu","name":"Mauritius"},{"code":"yt","name":"Mayotte"},{"code":"mx","name":"Mexico"},{"code":"fm","name":"Micronesia, Federated States of"},{"code":"md","name":"Moldova, Republic of"},{"code":"mc","name":"Monaco"},{"code":"mn","name":"Mongolia"},{"code":"me","name":"Montenegro"},{"code":"ms","name":"Montserrat"},{"code":"ma","name":"Morocco"},{"code":"mz","name":"Mozambique"},{"code":"mm","name":"Myanmar"},{"code":"na","name":"Namibia"},{"code":"nr","name":"Nauru"},{"code":"np","name":"Nepal"},{"code":"nl","name":"Netherlands"},{"code":"nc","name":"New Caledonia"},{"code":"nz","name":"New Zealand"},{"code":"ni","name":"Nicaragua"},{"code":"ne","name":"Niger"},{"code":"ng","name":"Nigeria"},{"code":"nu","name":"Niue"},{"code":"nf","name":"Norfolk Island"},{"code":"mk","name":"North Macedonia"},{"code":"mp","name":"Northern Mariana Islands"},{"code":"no","name":"Norway"},{"code":"om","name":"Oman"},{"code":"pk","name":"Pakistan"},{"code":"pw","name":"Palau"},{"code":"ps","name":"Palestine, State of"},{"code":"pa","name":"Panama"},{"code":"pg","name":"Papua New Guinea"},{"code":"py","name":"Paraguay"},{"code":"pe","name":"Peru"},{"code":"ph","name":"Philippines"},{"code":"pn","name":"Pitcairn"},{"code":"pl","name":"Poland"},{"code":"pt","name":"Portugal"},{"code":"pr","name":"Puerto Rico"},{"code":"qa","name":"Qatar"},{"code":"ro","name":"Romania"},{"code":"ru","name":"Russian Federation"},{"code":"rw","name":"Rwanda"},{"code":"re","name":"Réunion"},{"code":"bl","name":"Saint Barthélemy"},{"code":"sh","name":"Saint Helena, Ascension and Tristan da Cunha"},{"code":"kn","name":"Saint Kitts and Nevis"},{"code":"lc","name":"Saint Lucia"},{"code":"mf","name":"Saint Martin (French part)"},{"code":"pm","name":"Saint Pierre and Miquelon"},{"code":"vc","name":"Saint Vincent and the Grenadines"},{"code":"ws","name":"Samoa"},{"code":"sm","name":"San Marino"},{"code":"st","name":"Sao Tome and Principe"},{"code":"sa","name":"Saudi Arabia"},{"code":"sn","name":"Senegal"},{"code":"rs","name":"Serbia"},{"code":"sc","name":"Seychelles"},{"code":"sl","name":"Sierra Leone"},{"code":"sg","name":"Singapore"},{"code":"sx","name":"Sint Maarten (Dutch part)"},{"code":"sk","name":"Slovakia"},{"code":"si","name":"Slovenia"},{"code":"sb","name":"Solomon Islands"},{"code":"so","name":"Somalia"},{"code":"za","name":"South Africa"},{"code":"gs","name":"South Georgia and the South Sandwich Islands"},{"code":"ss","name":"South Sudan"},{"code":"es","name":"Spain"},{"code":"lk","name":"Sri Lanka"},{"code":"sd","name":"Sudan"},{"code":"sr","name":"Suriname"},{"code":"sj","name":"Svalbard and Jan Mayen"},{"code":"se","name":"Sweden"},{"code":"ch","name":"Switzerland"},{"code":"sy","name":"Syrian Arab Republic"},{"code":"tw","name":"Taiwan, Province of China"},{"code":"tj","name":"Tajikistan"},{"code":"tz","name":"Tanzania, United Republic of"},{"code":"th","name":"Thailand"},{"code":"tl","name":"Timor-Leste"},{"code":"tg","name":"Togo"},{"code":"tk","name":"Tokelau"},{"code":"to","name":"Tonga"},{"code":"tt","name":"Trinidad and Tobago"},{"code":"tn","name":"Tunisia"},{"code":"tm","name":"Turkmenistan"},{"code":"tc","name":"Turks and Caicos Islands"},{"code":"tv","name":"Tuvalu"},{"code":"tr","name":"Türkiye"},{"code":"ug","name":"Uganda"},{"code":"ua","name":"Ukraine"},{"code":"ae","name":"United Arab Emirates"},{"code":"gb","name":"United Kingdom"},{"code":"us","name":"United States"},{"code":"um","name":"United States Minor Outlying Islands"},{"code":"uy","name":"Uruguay"},{"code":"uz","name":"Uzbekistan"},{"code":"vu","name":"Vanuatu"},{"code":"ve","name":"Venezuela, Bolivarian Republic of"},{"code":"vn","name":"Viet Nam"},{"code":"vg","name":"Virgin Islands, British"},{"code":"vi","name":"Virgin Islands, U.S."},{"code":"wf","name":"Wallis and Futuna"},{"code":"eh","name":"Western Sahara"},{"code":"ye","name":"Yemen"},{"code":"zm","name":"Zambia"},{"code":"zw","name":"Zimbabwe"},{"code":"ax","name":"Åland Islands"}];
let phoneInput = null;
let phoneWidget = null;
const benefits = ['Inpatient','Outpatient','Maternity','Dental','Optical','Emergency / evacuation'];
const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));

function normalizePhoneFallback(value, dialCode = '254') {
  const raw = String(value || '').trim();
  const digits = raw.replace(/\D/g, '');
  if (raw.startsWith('+')) return digits.length >= 8 && digits.length <= 15 ? '+' + digits : '';
  if (String(dialCode) === '254') {
    if (/^0[17]\d{8}$/.test(digits)) return '+254' + digits.slice(1);
    if (/^254[17]\d{8}$/.test(digits)) return '+' + digits;
    if (/^[17]\d{8}$/.test(digits)) return '+254' + digits;
    return '';
  }
  const national = digits.replace(/^0+/, '');
  if (dialCode && national.length >= 6 && national.length <= 12) return '+' + dialCode + national;
  return '';
}
function pruneByCoverType() {
  if (state.cover_type === 'Business') { state.adults = ''; state.children = '0'; state.age_band = ''; }
  else { state.employee_count = ''; }
}
function makeReference() {
  return 'MCK-' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).slice(2, 5).toUpperCase();
}
let lastFocus = null;
function updateProgress() { stepLabel.textContent = `STEP ${step} OF 5`; progressBar.style.width = `${step * 20}%`; }
function showError(message) {
  const box = content.querySelector('.form-error');
  if (box) { box.textContent = message; box.hidden = false; }
}
function commonActions(back = true, label = 'Continue') {
  return `<div class="form-error" role="alert" aria-live="polite" hidden></div><div class="quote-actions">${back ? '<button class="button button-outline" type="button" data-back>← Back</button>' : ''}<button class="button button-primary" type="button" data-next>${label} <span>→</span></button></div>`;
}
function renderStep() {
  updateProgress();
  if (step === 1) {
    const opts = [ ['Individual','Just myself'],['Couple','My spouse and I'],['Family','My family'],['Senior','My parent(s) / older adult(s)'],['Business','My employees / business'] ];
    content.innerHTML = `<h2 id="quote-title" tabindex="-1">Who would you like to cover?</h2><p class="quote-subtitle">Choose the option that best describes your needs.</p><div class="quote-options">${opts.map(([v,l]) => `<button type="button" class="choice-card ${state.cover_type===v?'selected':''}" data-value="${v}" data-field="cover_type">${l}<span>›</span></button>`).join('')}</div>${commonActions(false)}`;
  } else if (step === 2) {
    const isBusiness = state.cover_type === 'Business';
    content.innerHTML = `<h2 id="quote-title" tabindex="-1">A little about who needs cover.</h2><p class="quote-subtitle">These details help us understand the type of options to explore. No medical history is requested.</p>
      <div class="form-grid">
      <label class="form-field full">Which country are you based in?<select name="country" id="lead-country" required><option value="">Select country</option>${countries.map(c=>`<option value="${c.name}" data-country-code="${c.code}" ${state.country_code===c.code?'selected':''}>${c.name}</option>`).join('')}</select></label>
      ${isBusiness ? `<label class="form-field full">How many employees would you like to cover?<select name="employee_count" required><option value="">Select team size</option>${['1–5','6–10','11–25','26–50','51–100','101–250','More than 250'].map(v=>`<option ${state.employee_count===v?'selected':''}>${v}</option>`).join('')}</select></label>` : `<label class="form-field">Number of adults<select name="adults" required><option value="">Select</option>${['1','2','3','4','5+'].map(v=>`<option ${state.adults===v?'selected':''}>${v}</option>`).join('')}</select></label><label class="form-field">Number of children<select name="children" required><option value="0" ${state.children==='0'?'selected':''}>None</option>${['1','2','3','4','5+'].map(v=>`<option ${state.children===v?'selected':''}>${v}</option>`).join('')}</select></label><label class="form-field full">Age range of the oldest person to be covered<select name="age_band" required><option value="">Select age range</option>${['Under 18','18–35','36–45','46–55','56–65','66 and above'].map(v=>`<option ${state.age_band===v?'selected':''}>${v}</option>`).join('')}</select></label>`}
      </div>${commonActions()}`;
  } else if (step === 3) {
    content.innerHTML = `<h2 id="quote-title" tabindex="-1">Which benefits matter most?</h2><p class="quote-subtitle">Select all the benefits you'd like to explore. Availability varies by insurer and plan.</p><div class="benefit-choices">${benefits.map(v=>`<label class="benefit-choice"><input type="checkbox" name="benefits" value="${v}" ${state.benefits.includes(v)?'checked':''}><span>${v}</span></label>`).join('')}</div>${commonActions()}`;
  } else if (step === 4) {
    content.innerHTML = `<h2 id="quote-title" tabindex="-1">Let's understand your budget.</h2><p class="quote-subtitle">This is an indicative range only, not a quote or a promise of price.</p>
      <div class="form-grid"><label class="form-field full">Approximate monthly budget for everyone to be covered<select name="budget" required><option value="">Choose a range</option>${['Under KSh 3,000','KSh 3,000–5,000','KSh 5,001–10,000','KSh 10,001–20,000','Over KSh 20,000','Not sure yet'].map(v=>`<option ${state.budget===v?'selected':''}>${v}</option>`).join('')}</select></label>
      <label class="form-field full">When would you like cover to start?<select name="start_when" required><option value="">Choose timeframe</option>${['As soon as possible','Within 1 month','Within 1–3 months','Just researching'].map(v=>`<option ${state.start_when===v?'selected':''}>${v}</option>`).join('')}</select></label>
      <fieldset class="form-field full"><legend>Do you currently have medical cover?</legend><div class="inline-radios">${['Yes','No','Prefer not to say'].map(v=>`<label><input type="radio" name="existing_cover" value="${v}" ${state.existing_cover===v?'checked':''}> ${v}</label>`).join('')}</div></fieldset></div>${commonActions()}`;
  } else {
    content.innerHTML = `<h2 id="quote-title" tabindex="-1">Where can we reach you?</h2><p class="quote-subtitle">Share your contact details so the team can follow up about your enquiry.</p>
      <div class="form-grid"><label class="form-field full">Full name<input name="full_name" autocomplete="name" maxlength="100" placeholder="Your name" value="${escapeHtml(state.full_name)}" required></label>
      <label class="form-field full">Phone number<input name="phone" id="lead-phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="Enter your phone number" value="${escapeHtml(state.phone)}" required><small>Select your calling code and enter your number. International numbers are supported.</small></label>
      <label class="form-field full">Email address <span class="optional-label">(optional)</span><input name="email" type="email" autocomplete="email" placeholder="you@example.com" value="${escapeHtml(state.email)}"></label>
      <fieldset class="form-field full"><legend>How would you prefer us to contact you?</legend><div class="inline-radios">${['WhatsApp','Phone call','Email'].map(v=>`<label><input type="radio" name="contact_method" value="${v}" ${state.contact_method===v?'checked':''}> ${v}</label>`).join('')}</div></fieldset>
      <div class="consent-panel"><label class="consent-row"><input type="checkbox" name="consent" ${state.consent?'checked':''} required><span>I agree that Medical Cover Kenya may use my details to respond to this enquiry and share them with relevant insurance providers or licensed intermediaries who may contact me about suitable cover. <a href="privacy.html" target="_blank" rel="noopener">Privacy notice</a>.</span></label><label class="consent-row optional-consent"><input type="checkbox" name="marketing_opt_in" ${state.marketing_opt_in?'checked':''}><span>I'd also like to receive occasional updates about medical cover (optional).</span></label></div></div>
      ${commonActions()}<p class="data-note">Please do not include diagnoses, medical records or other sensitive health details in this enquiry.</p>`;
  }
  if (step === 5) {
    if (phoneWidget) { phoneWidget.destroy(); phoneWidget = null; }
    phoneInput = content.querySelector('#lead-phone');
    if (phoneInput && window.intlTelInput) {
      phoneWidget = window.intlTelInput(phoneInput, {
        initialCountry: state.phone_country_iso2 || state.country_code || 'ke',
        separateDialCode: true,
        nationalMode: true,
        autoPlaceholder: 'polite',
        formatOnDisplay: true,
        loadUtils: () => import('https://cdn.jsdelivr.net/npm/intl-tel-input@25.3.1/build/js/utils.js')
      });
      phoneInput.addEventListener('countrychange', () => {
        const selected = phoneWidget.getSelectedCountryData();
        state.phone_country_code = selected.dialCode || '';
        state.phone_country_iso2 = selected.iso2 || 'ke';
      });
      if (state.phone) phoneInput.value = state.phone;
    }
  }
  content.querySelector('#lead-country')?.addEventListener('change', event => {
    const selected = event.target.selectedOptions[0];
    state.country = event.target.value;
    state.country_code = selected?.dataset.countryCode || '';
    state.phone_country_iso2 = '';
  });
  content.querySelector('[data-back]')?.addEventListener('click', () => { saveVisibleFields(); step = Math.max(1, step-1); renderStep(); content.querySelector('#quote-title')?.focus(); });
  content.querySelectorAll('[data-value]').forEach(btn => btn.addEventListener('click', () => {
    state[btn.dataset.field] = btn.dataset.value;
    content.querySelectorAll('[data-value]').forEach(b=>b.classList.toggle('selected', b===btn));
  }));
  content.querySelector('[data-next]')?.addEventListener('click', async () => {
    if (step === 5 && phoneWidget?.promise) { try { await phoneWidget.promise; } catch (_) {} }
    if (!validateCurrentStep()) return;
    saveVisibleFields();
    if (step === 1) pruneByCoverType();
    if (step < 5) { step++; renderStep(); content.querySelector('#quote-title')?.focus(); }
    else await submitLead();
  });
}
function saveVisibleFields() {
  const form = content;
  form.querySelectorAll('input,select').forEach(el => {
    if (!el.name) return;
    if (el.type === 'checkbox' && el.name === 'benefits') {
      if (el.checked && !state.benefits.includes(el.value)) state.benefits.push(el.value);
      if (!el.checked) state.benefits = state.benefits.filter(v=>v!==el.value);
    } else if (el.type === 'checkbox') state[el.name] = el.checked;
    else if (el.type === 'radio') { if (el.checked) state[el.name] = el.value; }
    else state[el.name] = el.value;
  });
}
function validateCurrentStep() {
  saveVisibleFields();
  if (step === 1 && !state.cover_type) return showError('Please choose who needs cover.'), false;
  if (step === 2) {
    if (!state.country) return showError('Please select your country.'), false;
    if (state.cover_type === 'Business' && !state.employee_count) return showError('Please select your team size.'), false;
    if (state.cover_type !== 'Business' && (!state.adults || !state.age_band)) return showError('Please tell us the number of adults and the oldest age range.'), false;
  }
  if (step === 3 && state.benefits.length === 0) return showError('Please select at least one benefit to explore.'), false;
  if (step === 4 && (!state.budget || !state.start_when || !state.existing_cover)) return showError('Please complete the budget, start timeframe and current cover questions.'), false;
  if (step === 5) {
    if (!state.full_name.trim()) return showError('Please enter your name.'), false;
    const rawPhone = (content.querySelector('#lead-phone')?.value || state.phone || '').trim();
    const widgetReady = phoneWidget && window.intlTelInput && window.intlTelInput.utils;
    if (widgetReady) {
      if (!phoneWidget.isValidNumber()) return showError('Enter a valid phone number for the selected calling code.'), false;
    } else if (!normalizePhoneFallback(rawPhone, phoneWidget?.getSelectedCountryData?.().dialCode || state.phone_country_code || '254')) {
      return showError('Enter a valid phone number including your country code.'), false;
    }
    if (state.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.email)) return showError('Please enter a valid email address or leave it blank.'), false;
    if (state.contact_method === 'Email' && !state.email) return showError('Please add an email address or choose WhatsApp / phone call.'), false;
    if (!state.consent) return showError('Please agree to the enquiry and data-sharing notice before submitting.'), false;
  }
  return true;
}
function getPagePrefillContext() {
  const ctx = (window.MCK_PAGE_CONTEXT && typeof window.MCK_PAGE_CONTEXT === 'object') ? window.MCK_PAGE_CONTEXT : {};
  const params = new URLSearchParams(window.location.search);
  const queryBenefits = params.get('benefits') ? params.get('benefits').split(',').map(s => s.trim()).filter(Boolean) : [];
  return {
    cover_type: params.get('cover') || ctx.cover_type || '',
    country: params.get('country') || ctx.country || 'Kenya',
    country_code: params.get('country_code') || ctx.country_code || 'ke',
    location: params.get('location') || ctx.location_label || '',
    pseo_slug: ctx.slug || '',
    benefits: queryBenefits.length ? queryBenefits : (Array.isArray(ctx.default_benefits) ? [...ctx.default_benefits] : [])
  };
}

function openQuoteModal(cover = '', benefit = '', extra = {}) {
  if (!modal) return;
  const ctx = getPagePrefillContext();
  const resolvedCover = cover || extra.cover_type || ctx.cover_type || '';
  const resolvedBenefits = benefit
    ? [benefit]
    : (Array.isArray(extra.benefits) && extra.benefits.length ? [...extra.benefits] : [...ctx.benefits]);
  Object.assign(state, {
    cover_type: resolvedCover,
    country: extra.country || ctx.country || 'Kenya',
    country_code: extra.country_code || ctx.country_code || 'ke',
    phone_country_code: '254',
    location_hub: extra.location || ctx.location || '',
    pseo_slug: extra.pseo_slug || ctx.pseo_slug || '',
    adults: '',
    children: '0',
    age_band: '',
    employee_count: '',
    benefits: resolvedBenefits,
    budget: '',
    start_when: '',
    existing_cover: '',
    full_name: '',
    phone: '',
    email: '',
    contact_method: 'WhatsApp',
    consent: false,
    marketing_opt_in: false
  });
  state.phone_country_iso2 = '';
  step = 1; submitting = false;
  lastFocus = document.activeElement;
  modal.classList.add('open'); modal.setAttribute('aria-hidden','false'); document.body.classList.add('modal-open');
  renderStep();
  if (resolvedCover) content.querySelector(`[data-value="${CSS.escape(resolvedCover)}"]`)?.classList.add('selected');
  content.querySelector('#quote-title')?.focus();
}
function closeQuoteModal() { modal?.classList.remove('open'); modal?.setAttribute('aria-hidden','true'); document.body.classList.remove('modal-open'); if (lastFocus && lastFocus.focus) lastFocus.focus(); lastFocus = null; }
function buildWhatsAppEnquiryUrl(reference) {
  const baseWa = (window.MCK_CONFIG && window.MCK_CONFIG.whatsappBaseHref) || 'https://wa.me/254706855633';
  const partySummary = state.cover_type === 'Business'
    ? `Team size: ${state.employee_count || 'Not specified'}`
    : `Adults: ${state.adults || 'Not specified'}, Children: ${state.children || '0'}, Oldest age: ${state.age_band || 'Not specified'}`;
  const lines = [
    'Hello Medical Cover Kenya, I would like to submit a medical cover enquiry:',
    `Reference: ${reference}`,
    `Name: ${state.full_name.trim()}`,
    `Phone: ${state.phone.trim()}`,
    state.email.trim() ? `Email: ${state.email.trim()}` : null,
    `Cover for: ${state.cover_type}`,
    `Country: ${state.country}`,
    state.location_hub ? `Hospital hub: ${state.location_hub}` : null,
    state.pseo_slug ? `Guide page: ${state.pseo_slug}` : null,
    partySummary,
    `Benefits: ${state.benefits.join(', ')}`,
    `Budget: ${state.budget}`,
    `Start timeframe: ${state.start_when}`,
    `Existing cover: ${state.existing_cover}`,
    `Preferred contact: ${state.contact_method}`
  ].filter(Boolean);
  return `${baseWa}?text=${encodeURIComponent(lines.join('\n'))}`;
}

async function submitLead() {
  if (submitting) return;
  submitting = true;
  const next = content.querySelector('[data-next]');
  if (next) { next.disabled = true; next.textContent = 'Sending…'; }
  if (phoneWidget) {
    state.phone = phoneWidget.getNumber() || state.phone;
    const phoneCountry = phoneWidget.getSelectedCountryData();
    state.phone_country_code = phoneCountry.dialCode || '';
    state.phone_country_iso2 = phoneCountry.iso2 || '';
  }
  pruneByCoverType();
  if (!phoneWidget || !(window.intlTelInput && window.intlTelInput.utils)) {
    state.phone = normalizePhoneFallback(state.phone, state.phone_country_code || '254') || state.phone;
  }
  const reference = makeReference();
  const waUrl = buildWhatsAppEnquiryUrl(reference);
  const payload = new URLSearchParams();
  payload.append('form-name','medical-cover-kenya-leads');
  payload.append('bot-field','');
  Object.entries(state).forEach(([key,value]) => {
    if (key === 'benefits') value.forEach(v=>payload.append('benefits',v));
    else payload.append(key, typeof value === 'boolean' ? String(value) : String(value ?? ''));
  });
  payload.append('source_page', window.location.href);
  payload.append('reference', reference);

  let netlifyOk = false;
  try {
    const response = await fetch('/', { method:'POST', headers:{'Content-Type':'application/x-www-form-urlencoded'}, body:payload.toString() });
    netlifyOk = response.ok;
  } catch (_) {
    netlifyOk = false;
  }

  if (state.contact_method === 'WhatsApp' || !netlifyOk) {
    try { window.open(waUrl, '_blank', 'noopener,noreferrer'); } catch (_) {}
  }

  stepLabel.textContent = netlifyOk ? 'ENQUIRY RECEIVED' : 'READY FOR WHATSAPP';
  progressBar.style.width = '100%';
  const statusTitle = netlifyOk ? 'Enquiry submitted successfully' : 'Continue on WhatsApp';
  const statusLead = netlifyOk
    ? 'Your enquiry has been recorded. You can also send a pre-filled summary straight to our WhatsApp.'
    : 'Direct form posting is unavailable here, so send your formatted enquiry summary directly to WhatsApp below.';
  content.innerHTML = `<div class="success-mark">✓</div><h2 id="quote-title" tabindex="-1">Thank you, ${escapeHtml(state.full_name.split(' ')[0])}.</h2><p class="quote-subtitle">${statusLead}</p><div class="quote-preview-card"><span class="quote-preview-icon">✓</span><div><strong>${statusTitle}</strong><small>Reference: ${reference}</small></div></div><div class="quote-actions"><a class="button button-primary" href="${escapeHtml(waUrl)}" target="_blank" rel="noopener">Send on WhatsApp <span>↗</span></a><button class="button button-outline" type="button" data-finish>Done</button></div><p class="data-note">Submitting an enquiry does not create an insurance policy or guarantee eligibility or pricing.</p>`;
  content.querySelector('[data-finish]')?.addEventListener('click',closeQuoteModal);
  try {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: 'enquiry_submitted', cover_type: state.cover_type, channel: state.contact_method });
    if (typeof window.gtag === 'function') window.gtag('event', 'generate_lead', { cover_type: state.cover_type });
    if (typeof window.fbq === 'function') window.fbq('track', 'Lead');
  } catch (_) {}
  submitting = false;
}
document.querySelectorAll('#cta-email, .header-cta, .mobile-nav .button, a[href="#enquire"]:not([data-cover])').forEach(link => link.addEventListener('click', event => { event.preventDefault(); openQuoteModal('', link.dataset.benefit || ''); }));
document.querySelectorAll('.tile-sublink').forEach(link => link.addEventListener('click', event => event.stopPropagation()));
document.querySelectorAll('[data-cover]').forEach(card => card.addEventListener('click', event => {
  if (event.target.closest('.tile-sublink')) return;
  event.preventDefault();
  openQuoteModal(card.dataset.cover === 'Senior' ? 'Senior' : card.dataset.cover);
}));
closeButtons.forEach(btn=>btn.addEventListener('click',closeQuoteModal));
modal?.addEventListener('click',event=>{if(event.target.matches('[data-close-modal]'))closeQuoteModal();});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&modal?.classList.contains('open'))closeQuoteModal();});

modal?.addEventListener('keydown', event => {
  if (event.key !== 'Tab') return;
  const focusable = [...modal.querySelectorAll('button:not([disabled]),a[href],input:not([type="hidden"]),select,textarea,[tabindex]:not([tabindex="-1"])')].filter(el => el.offsetParent !== null);
  if (!focusable.length) return;
  const first = focusable[0], last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
  else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
});


document.querySelectorAll('[data-open-prefill]').forEach(btn => {
  btn.addEventListener('click', event => {
    event.preventDefault();
    openQuoteModal(btn.dataset.prefillCover || '', '', {
      location: btn.dataset.prefillLocation || '',
      pseo_slug: btn.dataset.prefillSlug || ''
    });
  });
});
