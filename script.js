const copyButton = document.querySelector('.copy-button');

if (copyButton) {
  copyButton.addEventListener('click', async () => {
    const value = copyButton.dataset.copy || '';
    try {
      await navigator.clipboard.writeText(value);
      copyButton.textContent = 'Copiado';
    } catch {
      const input = document.createElement('textarea');
      input.value = value;
      input.setAttribute('readonly', '');
      input.style.position = 'fixed';
      input.style.opacity = '0';
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      copyButton.textContent = 'Copiado';
    }
    window.setTimeout(() => {
      copyButton.textContent = 'Copiar correo';
    }, 2000);
  });
}
