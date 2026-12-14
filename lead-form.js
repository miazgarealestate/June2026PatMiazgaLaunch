/* Community-page inquiry form: sends to Formspree without leaving the page.
   Without JavaScript the form still posts normally. */
(function () {
  document.querySelectorAll('form.lead-inquiry').forEach(function (form) {
    var btn = form.querySelector('button[type="submit"]');
    var status = form.querySelector('.lead-status');
    var label = btn.textContent;
    var sending = false;
    function say(text, state) { status.textContent = text; status.setAttribute('data-state', state); }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (sending) return;
      sending = true; btn.disabled = true; btn.textContent = 'Sending...'; say('', '');
      fetch(form.action, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) })
        .then(function (res) {
          if (!res.ok) throw new Error('send failed');
          form.reset();
          say('Message sent. Pat will be in touch shortly.', 'ok');
        })
        .catch(function () { say('Something went wrong. Please try again or call/text 604-562-5982.', 'error'); })
        .then(function () { sending = false; btn.disabled = false; btn.textContent = label; });
    });
  });
})();
