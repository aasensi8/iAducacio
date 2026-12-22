/* Delegated events work both on the standalone page and in the news dialog. */
(() => {
  function update(list) {
    const total = list.querySelectorAll('input[type="checkbox"]').length;
    const count = list.querySelectorAll('input[type="checkbox"]:checked').length;
    list.querySelector('[data-dua-count]').textContent = count + '/' + total;
    list.querySelector('progress').value = count;
  }
  document.addEventListener('change', event => {
    const list = event.target.closest('[data-dua-checklist]');
    if (list && event.target.matches('input[type="checkbox"]')) update(list);
  });
  document.addEventListener('click', async event => {
    const reset = event.target.closest('[data-dua-reset]');
    if (reset) {
      const list = reset.closest('[data-dua-checklist]');
      list.querySelectorAll('input[type="checkbox"]').forEach(input => input.checked = false);
      update(list);
      return;
    }
    const button = event.target.closest('[data-dua-copy]');
    if (!button) return;
    const box = button.closest('.dua-prompt');
    const text = box.querySelector('[data-dua-text]');
    const status = box.querySelector('[data-dua-copy-status]');
    try {
      if (!navigator.clipboard || !navigator.clipboard.writeText) throw Error('Clipboard unavailable');
      await navigator.clipboard.writeText(text.textContent.trim());
      status.textContent = 'Prompt copiat al porta-retalls.';
    } catch {
      const selection = window.getSelection();
      if (selection) {
        const range = document.createRange();
        range.selectNodeContents(text);
        selection.removeAllRanges();
        selection.addRange(range);
      }
      status.textContent = 'Text seleccionat. Copia’l manualment si el navegador ho requereix.';
    }
  });
})();