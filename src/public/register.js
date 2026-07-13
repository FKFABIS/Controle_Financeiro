document.addEventListener('DOMContentLoaded', () => {
  const registerForm = document.getElementById('registerForm');
  const errorElement = document.getElementById('error');

  if (!registerForm) {
    return;
  }

  registerForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    errorElement.textContent = '';

    const name = registerForm.name.value.trim();
    const email = registerForm.email.value.trim();
    const password = registerForm.password.value.trim();

    if (!name || !email || !password) {
      errorElement.textContent = 'Preencha todos os campos.';
      return;
    }

    try {
      const response = await fetch('/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, password }),
      });

      const result = await response.json();
      if (!response.ok) {
        errorElement.textContent = result.error || 'Erro ao cadastrar.';
        return;
      }

      window.location.href = result.redirect || 'login.html';
    } catch (error) {
      errorElement.textContent = 'Não foi possível conectar ao servidor.';
      console.error('Registro falhou:', error);
    }
  });
});
