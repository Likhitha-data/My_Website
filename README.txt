GA4 Test Site (GitHub Pages ready)

SETUP
1) Open index.html and about.html.
2) Replace all instances of G-XXXXXXXXXXXX with your actual GA4 Measurement ID.
3) Commit/push/upload these files to a public GitHub repository.
4) In the repo: Settings -> Pages -> Build and deployment -> Source: "Deploy from a branch"
   Branch: main, Folder: / (root). Save.
5) Your site will be available at https://<your-username>.github.io/<repo-name>/
6) Visit your site and check GA4 Realtime and DebugView.

FILES
- index.html: main page with GA4 snippet and custom event examples
- about.html: second page to test page_view/navigation
- events.js: JS to send custom events on button click and form submit
- style.css: small styling
- sample.pdf: dummy file for file_download event (Enhanced Measurement)

TIPS
- You can enable debug mode by changing the config line to:
  gtag('config', 'G-XXXXXXXXXXXX', { 'debug_mode': true, 'send_page_view': true });
- If you use a project homepage (https://<username>.github.io), you must name the repo "<username>.github.io".
