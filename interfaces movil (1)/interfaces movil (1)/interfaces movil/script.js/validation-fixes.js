// === Non-destructive client-side validation helpers ===
(function () {
  function addValidation(form) {
    form.setAttribute('novalidate', 'novalidate');
    form.addEventListener('submit', function (e) {
      var firstInvalid = null;
      Array.prototype.forEach.call(form.elements, function (el) {
        if (!(el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement || el instanceof HTMLSelectElement)) return;
        if (el.disabled || el.type === 'hidden' || el.readOnly) return;
        if (!el.checkValidity()) {
          if (!firstInvalid) firstInvalid = el;
        }
      });
      if (firstInvalid) {
        e.preventDefault();
        firstInvalid.reportValidity();
        firstInvalid.focus({preventScroll:false});
      }
    }, false);
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('form').forEach(addValidation);
  });
})();