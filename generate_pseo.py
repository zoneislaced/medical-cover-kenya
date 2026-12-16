import html
import json
import os
from datetime import date

SITE_URL = "https://medicalcoverkenya.co.ke"

base_dir = os.path.dirname(os.path.abspath(__file__))
with open(os.path.join(base_dir, "pseo-pages.json"), "r", encoding="utf-8") as f:
    pages = json.load(f)

with open(os.path.join(base_dir, "index.html"), "r", encoding="utf-8") as f:
    base_index = f.read()

modal_start = base_index.find('<div class="quote-modal"')
footer_start = base_index.find("<footer")
modal_markup = (
    base_index[modal_start:footer_start].strip()
    if modal_start != -1 and footer_start != -1 and footer_start > modal_start
    else ""
)

med_cover_dir = os.path.join(base_dir, "medical-cover")
os.makedirs(med_cover_dir, exist_ok=True)
sitemap_urls = [f"{SITE_URL}/", f"{SITE_URL}/medical-cover/"]

for page in pages:
    slug = page["slug"]
    page_dir = os.path.join(med_cover_dir, slug)
    os.makedirs(page_dir, exist_ok=True)
    sitemap_urls.append(f"{SITE_URL}/medical-cover/{slug}/")

    faq_schema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": item["q"],
                "acceptedAnswer": {"@type": "Answer", "text": item["a"]},
            }
            for item in page["faqs"]
        ],
    }

    page_context = {
        "slug": slug,
        "cover_type": page["cover_type"],
        "country": "Kenya",
        "country_code": "ke",
        "location_label": page["location_label"],
        "default_benefits": page["default_benefits"],
    }

    fits_li = "\n".join(f"<li>{html.escape(x)}</li>" for x in page["fits_best"])
    watch_li = "\n".join(f"<li>{html.escape(x)}</li>" for x in page["watch_outs"])
    faq_items = "\n".join(
        f"""<details class="faq-item">
          <summary>{html.escape(item['q'])}<span class="faq-plus"></span></summary>
          <p>{html.escape(item['a'])}</p>
        </details>"""
        for item in page["faqs"]
    )
    others = [other for other in pages if other["slug"] != slug][:3]
    related_cards = "\n".join(
        f"""<a class="spoke-card" href="../{other['slug']}/">
          <span class="spoke-tag">{html.escape(other['location_label'])} • {html.escape(other['audience_label'])}</span>
          <h3>{html.escape(other['h1'].split('—')[0].strip())}</h3>
          <p>{html.escape(other['budget_range_annual'])} • {html.escape(other['benefit_label'])}</p>
          <span class="spoke-meta">Explore guide →</span>
        </a>"""
        for other in others
    )

    page_html = f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{html.escape(page['h1'])} | Medical Cover Kenya</title>
  <meta name="description" content="{html.escape(page['subtitle'])}">
  <link rel="canonical" href="{SITE_URL}/medical-cover/{slug}/">
  <link rel="icon" type="image/png" href="https://raw.githubusercontent.com/zoneislaced/medical-cover-kenya/refs/heads/main/logo.png">
  <link rel="stylesheet" href="../../styles.css">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/intl-tel-input@25.3.1/build/css/intlTelInput.css">
  <script type="application/ld+json">{json.dumps(faq_schema, ensure_ascii=False)}</script>
</head>
<body>
  <header class="site-header" id="top">
    <div class="container nav-wrap">
      <a href="../../index.html" class="brand" aria-label="Medical Cover Kenya home">
        <span class="brand-mark"><img src="https://raw.githubusercontent.com/zoneislaced/medical-cover-kenya/refs/heads/main/logo.png" alt="Medical Cover Kenya logo"></span>
        <span class="brand-name">Medical <span>Cover Kenya</span><small>INDEPENDENT HEALTH COVER GUIDE</small></span>
      </a>
      <a class="button button-primary header-cta" href="#enquire" data-open-prefill data-prefill-cover="{html.escape(page['cover_type'])}" data-prefill-location="{html.escape(page['location_label'])}" data-prefill-slug="{html.escape(slug)}">Compare Plans <span>↗</span></a>
    </div>
  </header>

  <main>
    <section class="hero section-pad">
      <div class="container">
        <nav class="pseo-breadcrumb" aria-label="Breadcrumb">
          <a href="../../index.html">Home</a> <span>/</span>
          <a href="../index.html">Medical Cover Guides</a> <span>/</span>
          <span>{html.escape(page['audience_label'])} in {html.escape(page['location_label'])}</span>
        </nav>

        <div class="pseo-context-pill">
          <span>{html.escape(page['audience_label'])}</span> •
          <span>{html.escape(page['benefit_label'])}</span> •
          <span>{html.escape(page['location_label'])} Hospital Panel</span>
        </div>

        <h1>{html.escape(page['h1'])}</h1>
        <p class="hero-lede">{html.escape(page['subtitle'])}</p>

        <div class="hero-actions" style="margin-top:1.25rem;">
          <button type="button" class="button button-primary" data-open-prefill data-prefill-cover="{html.escape(page['cover_type'])}" data-prefill-location="{html.escape(page['location_label'])}" data-prefill-slug="{html.escape(slug)}">
            Get {html.escape(page['location_label'])} Ballpark &amp; Quotes <span>→</span>
          </button>
          <a class="button button-outline" href="tel:+254706855633" data-contact-tel>Call Us <span>↗</span></a>
        </div>

        <div class="numbers-strip">
          <div class="number-card">
            <small>Typical Annual Budget</small>
            <strong>{html.escape(page['budget_range_annual'])}</strong>
            <span>{html.escape(page['inpatient_limit_range'])}</span>
          </div>
          <div class="number-card">
            <small>Standard Waiting Periods</small>
            <strong>30 Days / 10–12 Mos</strong>
            <span>{html.escape(page['waiting_period_summary'])}</span>
          </div>
          <div class="number-card">
            <small>Hospital Network Tier</small>
            <strong>{html.escape(page['tier_label'])}</strong>
            <span>Cashless inpatient &amp; outpatient panels in {html.escape(page['location_label'])}</span>
          </div>
        </div>
      </div>
    </section>

    <section class="section-pad">
      <div class="container">
        <h2>Cultural &amp; Underwriting Reality Check</h2>
        <div class="reality-grid">
          <div class="reality-card fits">
            <h3>Who This Cover Fits Best</h3>
            <ul>{fits_li}</ul>
          </div>
          <div class="reality-card watchouts">
            <h3>Watch-Outs Before You Buy</h3>
            <ul>{watch_li}</ul>
          </div>
        </div>
        <div class="panel-box">
          <strong>{html.escape(page['location_label'])} Hospital Panel Context</strong>
          <p>{html.escape(page['hospital_panel_note'])}</p>
        </div>
      </div>
    </section>

    <section class="section-pad" id="faq">
      <div class="container">
        <h2>Frequently Asked Questions — {html.escape(page['audience_label'])} ({html.escape(page['location_label'])})</h2>
        <div class="faq-list">{faq_items}</div>
      </div>
    </section>

    <section class="section-pad">
      <div class="container">
        <h2>Related Medical Cover Guides in Kenya</h2>
        <div class="spoke-grid">{related_cards}</div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container">
      <div class="footer-top">
        <div class="footer-brand">
          <a href="../../index.html" class="brand brand-light">
            <span class="brand-mark"><img src="https://raw.githubusercontent.com/zoneislaced/medical-cover-kenya/refs/heads/main/logo.png" alt="Medical Cover Kenya logo"></span>
            <span class="brand-name">Medical <span>Cover Kenya</span><small>MEDICAL COVER, MADE SIMPLER.</small></span>
          </a>
          <p>Helping you explore medical cover options for yourself, your family and your business.</p>
        </div>
        <div class="footer-links">
          <div>
            <h4>Explore</h4>
            <a href="../../index.html#cover">Individual cover</a>
            <a href="../../index.html#cover">Family cover</a>
            <a href="../../index.html#cover">Senior cover</a>
            <a href="../../index.html#cover">Business cover</a>
          </div>
          <div>
            <h4>Learn</h4>
            <a href="../index.html">All city &amp; family guides</a>
            <a href="../../index.html#benefits">Cover benefits</a>
            <a href="../../index.html#providers">Insurance providers</a>
            <a href="../../index.html#how">How it works</a>
            <a href="../../index.html#faq">FAQs</a>
          </div>
          <div>
            <h4>Information</h4>
            <a href="../../privacy.html" class="privacy-link">Privacy notice</a>
            <a href="../../terms.html" class="terms-link">Terms of use</a>
            <a href="../../index.html#contact">Contact</a>
            <a href="tel:+254706855633" data-contact-tel>Call Us</a>
            <a href="https://wa.me/254706855633?text=Hello%20Medical%20Cover%20Kenya%2C%20I%27d%20like%20to%20enquire%20about%20medical%20cover." data-contact-wa target="_blank" rel="noopener">WhatsApp us</a>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© <span id="year">2026</span> Medical Cover Kenya. All rights reserved.<span class="footer-credit">Made by Lumen Labzz</span></span>
        <span>Medical cover, made simpler.</span>
      </div>
      <div class="footer-disclosure">
        Medical Cover Kenya is an independent digital marketing and quote-matching service. It is not an insurer, broker, or tied agent, does not underwrite policies, and never collects insurance premiums.
      </div>
    </div>
  </footer>

  {modal_markup}

  <script>window.MCK_PAGE_CONTEXT = {json.dumps(page_context)};</script>
  <script src="https://cdn.jsdelivr.net/npm/intl-tel-input@25.3.1/build/js/intlTelInput.min.js"></script>
  <script src="../../config.js"></script>
  <script src="../../script.js"></script>
</body>
</html>
"""
    with open(os.path.join(page_dir, "index.html"), "w", encoding="utf-8") as f:
        f.write(page_html)

hub_cards = "\n".join(
    f"""<a class="spoke-card" href="./{p['slug']}/">
      <span class="spoke-tag">{html.escape(p['location_label'])} • {html.escape(p['audience_label'])}</span>
      <h3>{html.escape(p['h1'].split('—')[0].strip())}</h3>
      <p>{html.escape(p['budget_range_annual'])} • {html.escape(p['benefit_label'])}</p>
      <span class="spoke-meta">Compare plans →</span>
    </a>"""
    for p in pages
)

hub_html = f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Kenya Medical Cover Guides by Household &amp; City | Medical Cover Kenya</title>
  <meta name="description" content="Compare realistic medical insurance costs, waiting periods, and hospital panels across Nairobi, Mombasa, Kisumu, and Nakuru.">
  <link rel="canonical" href="{SITE_URL}/medical-cover/">
  <link rel="icon" type="image/png" href="https://raw.githubusercontent.com/zoneislaced/medical-cover-kenya/refs/heads/main/logo.png">
  <link rel="stylesheet" href="../styles.css">
</head>
<body>
  <header class="site-header">
    <div class="container nav-wrap">
      <a href="../index.html" class="brand"><span class="brand-mark"><img src="https://raw.githubusercontent.com/zoneislaced/medical-cover-kenya/refs/heads/main/logo.png" alt="Medical Cover Kenya logo"></span><span class="brand-name">Medical <span>Cover Kenya</span><small>INDEPENDENT HEALTH COVER GUIDE</small></span></a>
      <div style="display:flex;gap:10px;align-items:center;"><a class="button button-outline" href="tel:+254706855633" data-contact-tel>Call Us <span>↗</span></a><a class="button button-primary header-cta" href="../index.html#enquire">Find medical cover <span>↗</span></a></div>
    </div>
  </header>
  <main class="section-pad">
    <div class="container">
      <h1>Kenya Medical Cover Guides by Household &amp; City</h1>
      <p class="hero-lede">Explore realistic annual budget brackets, SHA top-up guidance, waiting periods, and hospital panels before requesting a 1-to-1 WhatsApp comparison.</p>
      <div class="spoke-grid">{hub_cards}</div>
    </div>
  </main>
  <footer class="site-footer">
    <div class="container">
      <div class="footer-top">
        <div class="footer-brand">
          <a href="../index.html" class="brand brand-light">
            <span class="brand-mark"><img src="https://raw.githubusercontent.com/zoneislaced/medical-cover-kenya/refs/heads/main/logo.png" alt="Medical Cover Kenya logo"></span>
            <span class="brand-name">Medical <span>Cover Kenya</span><small>MEDICAL COVER, MADE SIMPLER.</small></span>
          </a>
          <p>Helping you explore medical cover options for yourself, your family and your business.</p>
        </div>
        <div class="footer-links">
          <div>
            <h4>Explore</h4>
            <a href="../index.html#cover">Individual cover</a>
            <a href="../index.html#cover">Family cover</a>
            <a href="../index.html#cover">Senior cover</a>
            <a href="../index.html#cover">Business cover</a>
          </div>
          <div>
            <h4>Learn</h4>
            <a href="./">All city &amp; family guides</a>
            <a href="../index.html#benefits">Cover benefits</a>
            <a href="../index.html#providers">Insurance providers</a>
            <a href="../index.html#how">How it works</a>
            <a href="../index.html#faq">FAQs</a>
          </div>
          <div>
            <h4>Information</h4>
            <a href="../privacy.html" class="privacy-link">Privacy notice</a>
            <a href="../terms.html" class="terms-link">Terms of use</a>
            <a href="../index.html#contact">Contact</a>
            <a href="tel:+254706855633" data-contact-tel>Call Us</a>
            <a href="https://wa.me/254706855633?text=Hello%20Medical%20Cover%20Kenya%2C%20I%27d%20like%20to%20enquire%20about%20medical%20cover." data-contact-wa target="_blank" rel="noopener">WhatsApp us</a>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© <span id="year">2026</span> Medical Cover Kenya. All rights reserved.<span class="footer-credit">Made by Lumen Labzz</span></span>
        <span>Medical cover, made simpler.</span>
      </div>
      <div class="footer-disclosure">
        Medical Cover Kenya is an independent digital marketing and quote-matching service. It is not an insurer, broker, or tied agent, does not underwrite policies, and never collects insurance premiums.
      </div>
    </div>
  </footer>
  <script src="../config.js"></script>
</body>
</html>
"""
with open(os.path.join(med_cover_dir, "index.html"), "w", encoding="utf-8") as f:
    f.write(hub_html)

today = date.today().isoformat()
sitemap_xml = (
    '<?xml version="1.0" encoding="UTF-8"?>\n'
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    + "\n".join(f"  <url><loc>{u}</loc><lastmod>{today}</lastmod></url>" for u in sitemap_urls)
    + "\n</urlset>\n"
)
with open(os.path.join(base_dir, "sitemap.xml"), "w", encoding="utf-8") as f:
    f.write(sitemap_xml)

print(f"Generated {len(pages)} pSEO pages, hub page, and sitemap.xml")
