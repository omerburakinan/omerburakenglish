/* ============================================================================
   CONTACT FORM  (js/contact-form.js)
   ----------------------------------------------------------------------------
   A static site cannot send email by itself, so the form is posted to
   FormSubmit (https://formsubmit.co), a free service that forwards every
   submission to the address in the form's data-to="..." attribute
   (contact.html). The first submission ever sent makes FormSubmit email you
   a one-time activation link; click it once and it works from then on.

   If sending fails (offline, blocked), the visitor gets a mailto: link with
   the same message, so a request is never lost.

   EDIT: the address lives in ONE place: data-to on the <form> in contact.html.
   ========================================================================== */
(function () {
  var form = document.querySelector('.ob-form[data-to]');
  if (!form) return;

  var status = form.querySelector('.ob-form__status');
  var button = form.querySelector('button[type="submit"]');

  // EDIT: texts shown to the visitor.
  var TEXT = {
    sending: 'Gönderiliyor…',
    ok: 'Teşekkürler! Mesajınız ulaştı. En kısa sürede size dönüş yapacağım.',
    fail: 'Mesaj gönderilemedi. E-posta uygulamanızla göndermek için şuraya tıklayın: '
  };

  var value = function (name) {
    var field = form.elements[name];
    return field ? field.value.trim() : '';
  };

  // The same message as plain text, used for the mailto: fallback.
  var mailtoLink = function () {
    var body =
      'Merhaba Burak,\n\n' +
      'Adım: ' + value('name') + '\n' +
      'E-posta: ' + value('email') + '\n' +
      'İngilizce seviyem: ' + value('level') + '\n\n' +
      'İngilizceyi ne için kullanmak istiyorum:\n' + value('goal') + '\n\n' +
      'Uygun gün ve saatler (saat dilimiyle):\n' + value('times') + '\n';
    return 'mailto:' + form.dataset.to +
      '?subject=' + encodeURIComponent('Tanışma görüşmesi talebi: ' + value('name')) +
      '&body=' + encodeURIComponent(body);
  };

  var show = function (message, link) {
    status.textContent = message;
    if (link) {
      var a = document.createElement('a');
      a.className = 'ob-link';
      a.href = link;
      a.textContent = 'hazır e-postayı aç';
      status.appendChild(a);
    }
  };

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (value('_honey')) return; // hidden trap field: only bots fill it in

    button.disabled = true;
    show(TEXT.sending);

    fetch('https://formsubmit.co/ajax/' + encodeURIComponent(form.dataset.to), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({
        _subject: 'Tanışma görüşmesi talebi: ' + value('name'),
        _replyto: value('email'),
        _template: 'table',
        _captcha: 'false',
        'Ad': value('name'),
        'E-posta': value('email'),
        'Seviye': value('level'),
        'Hedef': value('goal'),
        'Uygun zamanlar': value('times')
      })
    })
      .then(function (response) {
        if (!response.ok) throw new Error('send failed');
        return response.json();
      })
      .then(function (result) {
        if (String(result.success) !== 'true') throw new Error('send failed');
        form.reset();
        show(TEXT.ok);
      })
      .catch(function () {
        show(TEXT.fail, mailtoLink());
      })
      .then(function () {
        button.disabled = false;
      });
  });
})();
