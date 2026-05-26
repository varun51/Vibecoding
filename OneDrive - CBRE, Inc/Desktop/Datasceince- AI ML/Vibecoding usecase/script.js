document.querySelectorAll('.signup-form').forEach(form => {
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const btn = form.querySelector('button');
    const msg = form.nextElementSibling;
    btn.disabled = true;
    btn.textContent = 'Sending...';

    try {
      const res = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      });

      if (res.ok) {
        form.reset();
        form.style.display = 'none';
        if (msg && msg.classList.contains('success-msg')) {
          msg.style.display = 'block';
        }
      } else {
        btn.disabled = false;
        btn.textContent = 'Get in Touch';
        alert('Something went wrong. Please email varun.garaga@cbre.com directly.');
      }
    } catch {
      btn.disabled = false;
      btn.textContent = 'Get in Touch';
      alert('Network error. Please email varun.garaga@cbre.com directly.');
    }
  });
});
