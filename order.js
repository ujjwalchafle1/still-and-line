const form = document.querySelector('#order-form');
const total = document.querySelector('#total');
const reference = document.querySelector('#reference');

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

window.addEventListener('pageshow', updateTotal);
updateTotal();
