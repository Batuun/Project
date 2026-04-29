function handleMessage() {
      const val = document.getElementById('user-input').value.trim();
      const out = document.getElementById('msg-output');
      if (!val) return;
      out.style.display = 'block';
      out.textContent = 'You said: ' + val;
    }

    document.getElementById('user-input')
      .addEventListener('keydown', e => { if (e.key === 'Enter') handleMessage(); });

    function handleForm() {
      const name    = document.getElementById('i-name').value.trim();
      const email   = document.getElementById('i-email').value.trim();
      const company = document.getElementById('i-company').value.trim();
      const role    = document.getElementById('i-role').value.trim();
      const out     = document.getElementById('form-output');
      if (!name && !email && !company && !role) return;
      out.style.display = 'block';
      out.textContent = [
        name    && 'Name: '    + name,
        email   && 'Email: '   + email,
        company && 'Company: ' + company,
        role    && 'Role: '    + role,
      ].filter(Boolean).join(' · ');
    }

    document.getElementById('generated-id').textContent = 'some-value-from-code';