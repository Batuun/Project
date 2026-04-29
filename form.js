 function handleForm() {
      const name    = document.getElementById('f-name').value.trim();
      const email   = document.getElementById('f-email').value.trim();
      const company = document.getElementById('f-company').value.trim();
      const role    = document.getElementById('f-role').value.trim();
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

    function setGeneratedId(value) {
      const el = document.getElementById('generated-id');
      el.textContent = value;
      el.classList.remove('empty');
    }