const form = document.getElementById('subscribeForm');
const submitBtn = document.getElementById('submitBtn');
const formStatus = document.getElementById('formStatus');

// Accordion toggles
document.querySelectorAll('.acc-trigger').forEach((trigger) => {
  trigger.addEventListener('click', () => {
    const item = trigger.closest('.acc-item');
    const isOpen = item.classList.toggle('open');
    trigger.setAttribute('aria-expanded', String(isOpen));
    const plus = trigger.querySelector('.acc-plus');
    if (plus) plus.textContent = isOpen ? '−' : '+';
  });
});

if (form) {
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    formStatus.textContent = '';
    formStatus.className = 'form-status';

    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const preference = form.querySelector('input[name="mail_preference"]:checked');

    if (!name || !email || !preference) {
      formStatus.textContent = 'please fill in your name, email & pick a mail option ♡';
      formStatus.classList.add('error');
      return;
    }

    const accessKey = form.elements.access_key.value;
    if (!accessKey || accessKey === 'YOUR_WEB3FORMS_ACCESS_KEY') {
      formStatus.textContent =
        'almost ready! add your Web3Forms access key in index.html to receive submissions.';
      formStatus.classList.add('error');
      return;
    }

    submitBtn.disabled = true;
    const originalHtml = submitBtn.innerHTML;
    submitBtn.textContent = 'Sending your postcard...';

    try {
      const formData = new FormData(form);
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json',
        },
      });

      const result = await response.json();

      if (response.ok && result.success) {
        formStatus.textContent =
          "yay! your postcard is on its way — i'll be in touch soon ♡";
        formStatus.classList.add('success');
        form.reset();
      } else {
        throw new Error(result.message || 'Something went wrong.');
      }
    } catch (error) {
      formStatus.textContent =
        'oops, the postcard got lost! please try again in a moment.';
      formStatus.classList.add('error');
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalHtml;
    }
  });
}
