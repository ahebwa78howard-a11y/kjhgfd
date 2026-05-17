const form = document.querySelector('#contact-form');

if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = form.querySelector('#name').value.trim();
    const email = form.querySelector('#email').value.trim();
    const message = form.querySelector('#message').value.trim();

    if (!name || !email || !message) {
      alert('Please fill in all fields before sending your message.');
      return;
    }

    alert(`Thanks, ${name}! Your message has been received. We'll get back to you soon.`);
    form.reset();
  });
}
