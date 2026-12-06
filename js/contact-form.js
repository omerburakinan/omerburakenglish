/* ============================================================================
   CONTACT FORM  (js/contact-form.js)
   ----------------------------------------------------------------------------
   A static site cannot send email by itself, so the form is posted to
   Web3Forms (https://web3forms.com), a free service that emails every
   submission to the address the access key was created for.

   If sending fails (offline, blocked), the visitor gets a mailto: link with
   the same message, so a request is never lost.

   EDIT: in contact.html, on the <form>:
     data-key = your Web3Forms access key (safe to be public)
     data-to  = your e-mail address (used for the mailto: fallback)
   ========================================================================== */
(function () {
  var form = document.querySelector('.ob-form[data-key]');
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

    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({
        access_key: form.dataset.key,
        subject: 'Tanışma görüşmesi talebi: ' + value('name'),
        from_name: 'Ömer Burak English web sitesi',
        replyto: value('email'),
        'Ad': value('name'),
        'E-posta': value('email'),
        'Seviye': value('level'),
        'Hedef': value('goal'),
        'Uygun zamanlar': value('times')
      })
    })
      .then(function (response) { return response.json(); })
      .then(function (result) {
        if (!result.success) throw new Error('send failed');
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
