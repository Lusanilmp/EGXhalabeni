EGX PROTECTION WEBSITE
EGXHALABENI Ultimate Protection Services
Built by Apex Technical Solutions (operating under Apex Summit Holdings (Pty) Ltd)
December 2026

------------------------------------------------------------
WHAT'S INCLUDED
------------------------------------------------------------
index.html        Home page
about.html        Company overview, vision and mission, values, leadership
services.html     All service divisions (guarding, tactical, technology,
                  investigations, events, secure transport)
clients.html      Industries, work references, GoalPro partner
compliance.html   Registration details, supervision, training, equipment
contact.html      Both offices with maps, and the assessment request form
privacy.html      POPIA privacy policy
404.html          "Page not found" page

assets/css/style.css   All styling (responsive: mobile, tablet, desktop)
assets/js/main.js      Menu, scroll effects, form handling
assets/img/            Logos, icons and photos (WebP + JPG versions)

sitemap.xml, robots.txt   For Google indexing
site.webmanifest          App icon and theme colour for phones
.htaccess                 HTTPS redirect, redirects from the old WordPress
                          URLs, caching and security headers (Apache hosting)

------------------------------------------------------------
HOW TO GO LIVE
------------------------------------------------------------
1. Back up the current WordPress site.
2. Upload the CONTENTS of this folder to the public_html (web root) of
   egxhalabeniprotection.co.za, via cPanel File Manager or FTP.
   Make sure hidden files are shown so .htaccess is uploaded too.
3. Remove or move the old WordPress files so index.html loads.
4. Submit https://www.egxhalabeniprotection.co.za/sitemap.xml in
   Google Search Console.

Hosting on Netlify instead: drag this folder onto app.netlify.com/drop.
(.htaccess is ignored there; Netlify uses HTTPS by default.)

------------------------------------------------------------
CONTACT FORM
------------------------------------------------------------
The form works with no setup: it checks the fields, then opens the
visitor's email app with the request filled in, addressed to
info@egxprotection.com (cc admin@egxprotection.com).

To receive submissions directly without the email app:
  - Create a free form at formspree.io (or similar).
  - In contact.html, find:  data-endpoint=""
  - Paste the form URL:     data-endpoint="https://formspree.io/f/XXXXXXX"

------------------------------------------------------------
PLEASE CONFIRM WITH THE CLIENT
------------------------------------------------------------
- WhatsApp button uses 072 207 5590. Change "27722075590" in the HTML
  files if another WhatsApp number should be used.
- Email addresses use the egxprotection.com domain (from the company
  profile). Confirm these mailboxes are active.
- The income tax reference and Letter of Good Standing number were left
  off the public website on purpose; they are available on request.
- Photos come from the 2026 company profile. Higher-resolution originals
  can be swapped into assets/img/ using the same file names.
