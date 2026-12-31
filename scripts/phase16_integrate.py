from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
STAMP = "20260807-p16"


def read(path: str) -> str:
    return (ROOT / path).read_text(encoding="utf-8")


def write(path: str, text: str) -> None:
    (ROOT / path).write_text(text, encoding="utf-8")


# Global navigation: make Access Center a primary public route while Office remains
# available from the footer/company navigation.
site_path = "assets/site.js"
site = read(site_path)
entry = "['access.html','Access','access.html']"
if entry not in site:
    anchor = "['contact.html','Contact','contact.html']"
    if anchor not in site:
        raise SystemExit('No public contact navigation anchor')
    write(site_path,site.replace(anchor,entry+','+anchor,1))

# Engagement classification for the new public access route and compatibility URLs.
measurement_path = "assets/measurement.js"
measurement = read(measurement_path)
needle = "if(href.includes('apply.html'))return 'apply_gateway';"
addition = "if(href.includes('access.html'))return 'access_center';\n    if(href.includes('portal/candidate/login'))return 'legacy_candidate_access';\n    if(href.includes('register/candidate'))return 'legacy_candidate_register';\n    " + needle
if "return 'access_center'" not in measurement:
    if needle not in measurement:
        raise SystemExit("measurement.js classify insertion point not found")
    measurement = measurement.replace(needle, addition, 1)
write(measurement_path, measurement)

# SEO breadcrumb label.
seo_path = "assets/seo.js"
seo = read(seo_path)
if "'access.html':'Access Center'" not in seo:
    anchor = "'jobs.html':'Jobs','candidates.html':'Candidates'"
    if anchor not in seo:
        raise SystemExit("seo.js labels insertion point not found")
    seo = seo.replace(anchor, "'jobs.html':'Jobs','access.html':'Access Center','candidates.html':'Candidates'", 1)
write(seo_path, seo)

# Public sitemap: Access Center is indexable; compatibility routes remain noindex and
# intentionally stay out of the sitemap.
sitemap_path = "sitemap.xml"
sitemap = read(sitemap_path)
access_url = "https://assignmentvenuecentre.me/access.html"
if access_url not in sitemap:
    anchor = '  <url><loc>https://assignmentvenuecentre.me/jobs.html</loc><changefreq>daily</changefreq><priority>0.95</priority><lastmod>2026-08-07</lastmod></url>\n'
    entry = anchor + '  <url><loc>https://assignmentvenuecentre.me/access.html</loc><changefreq>monthly</changefreq><priority>0.85</priority><lastmod>2026-08-07</lastmod></url>\n'
    if anchor not in sitemap:
        raise SystemExit("sitemap jobs anchor not found")
    sitemap = sitemap.replace(anchor, entry, 1)
write(sitemap_path, sitemap)

# The vacancy generator has its own header and runtime.
if 'href="../access.html"' not in read('scripts/build_job_pages.py'):
    raise SystemExit('Vacancy template needs an access link')
print('Access routes verified')
