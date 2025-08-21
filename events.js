/**
 * Simple GA4 custom events demo
 * Assumes gtag() is available globally from the GA4 snippet in index.html
 */

document.addEventListener('DOMContentLoaded', function () {
  var btn = document.getElementById('demoButton');
  if (btn) {
    btn.addEventListener('click', function () {
      if (typeof gtag === 'function') {
        gtag('event', 'demo_button_click', {
          label: 'Home Button',
          page_title: document.title,
          page_location: window.location.href
        });
      }
      alert('Custom event "demo_button_click" sent! Check GA4 Realtime/DebugView.');
    });
  }

  var form = document.getElementById('demoForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = form.querySelector('input[name="email"]').value || '';
      if (typeof gtag === 'function') {
        gtag('event', 'demo_form_submit', {
          form_name: 'Demo Form',
          email_domain: email.split('@')[1] || 'unknown',
          page_title: document.title,
          page_location: window.location.href
        });
      }
      alert('Custom event "demo_form_submit" sent! Check GA4 Realtime/DebugView.');
      form.reset();
    });
  }
});
