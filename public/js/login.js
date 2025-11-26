const form = document.getElementById('login-form');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const email = form.email.value;
  const senha = form.senha.value;

  try {
    const res = await fetch('/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, senha })
    });

    if (!res.ok) {
      const errorText = await res.text();
      alert('Erro no login: ' + errorText);
      return;
    }

    const data = await res.json();

    // Salva token no localStorage
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));

    // Redireciona para página protegida
    window.location.href = '/inicio';
  } catch (err) {
    console.error('Erro:', err);
    alert('Erro ao conectar com o servidor.');
  }
});
