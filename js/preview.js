// ============================================================================
// PREVIEW-ONLY SCRIPT
// ----------------------------------------------------------------------------
// Opens and closes the phone menu in the local preview header.
// Squarespace has its own header and mobile menu, so this file is NEVER
// pasted into Squarespace.
// ============================================================================

(function () {
  var button = document.querySelector('.pv-burger');
  var nav = document.getElementById('pv-nav');
  if (!button || !nav) return;

  function setOpen(open) {
    nav.classList.toggle('is-open', open);
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'Menüyü kapat' : 'Menüyü aç');
  }

  button.addEventListener('click', function () {
    setOpen(button.getAttribute('aria-expanded') !== 'true');
  });

  // Escape closes the menu and returns focus to the button.
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      button.focus();
    }
  });

  // Choosing a link closes the menu.
  nav.addEventListener('click', function (event) {
    if (event.target.closest('a')) setOpen(false);
  });
})();
