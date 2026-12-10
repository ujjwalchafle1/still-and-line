const form = document.querySelector('#order-form');
const total = document.querySelector('#total');
const reference = document.querySelector('#reference');
const status = document.querySelector('#order-status');
const backup = document.querySelector('#email-backup');

document.querySelector('#return-url').value = new URL('./received.html', window.location.href).href;

function updateTotal() {
  const size = form.querySelector('input[data-price]:checked');
  total.value = size ? `£${size.dataset.price}` : 'Select a size';
}

function validateReference() {
  const file = reference.files[0];
  let message = '';
  if (file) {
    if (!['image/jpeg', 'image/png'].includes(file.type)) {
      message = 'Please choose a JPG or PNG image.';
    } else if (file.size === 0 || file.size > 10_000_000) {
      message = 'Please choose an image between 1 byte and 10 MB.';
    }
  }
  reference.setCustomValidity(message);
}

form.addEventListener('change', updateTotal);
reference.addEventListener('change', () => {
  validateReference();
  reference.reportValidity();
});

for (const field of form.querySelectorAll('input:required:not([type]), input[type="tel"]:required')) {
  field.addEventListener('input', () => {
    field.setCustomValidity(field.value && !field.value.trim() ? 'Please complete this field.' : '');
  });
}

form.addEventListener('invalid', () => {
  status.textContent = 'Check the highlighted field and try again.';
  status.setAttribute('data-error', '');
}, true);

form.addEventListener('submit', () => {
  status.removeAttribute('data-error');
  status.textContent = 'The order page opens in a new tab. Complete any verification there.';
  backup.hidden = false;
});

document.querySelector('#send-by-email').addEventListener('click', () => {
  if (!form.reportValidity()) return;

  const details = Array.from(new FormData(form))
    .filter(([name, value]) => !name.startsWith('_') && typeof value === 'string' && value.trim())
    .map(([name, value]) => `${name === 'email' ? 'Email address' : name}: ${value.trim()}`)
    .join('\n');
  const body = `I'd like to place a portrait order.\n\n${details}\n\nReference photo: [Please attach your selected photo before sending.]\n`;
  const recipient = new URL(form.action).pathname.slice(1);
  window.location.href = `mailto:${recipient}?subject=${encodeURIComponent('New Still & Line portrait order')}&body=${encodeURIComponent(body)}`;
});

window.addEventListener('pageshow', updateTotal);
updateTotal();
