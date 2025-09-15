// Lógica de frontend para navegación y peticiones
const loginForm = document.getElementById('login-form');
const loginContainer = document.getElementById('login-container');
const mainContainer = document.getElementById('main-container');
const registroEmpresa = document.getElementById('registro-empresa');
const capacitacion = document.getElementById('capacitacion');
const empresaForm = document.getElementById('empresa-form');
const loginError = document.getElementById('login-error');
const empresaSuccess = document.getElementById('empresa-success');

loginForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;
  const res = await fetch('http://localhost:3001/api/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  });
  if (res.ok) {
    loginContainer.style.display = 'none';
    mainContainer.style.display = 'block';
    loginError.style.display = 'none';
  } else {
    loginError.textContent = 'Usuario o contraseña incorrectos';
    loginError.style.display = 'block';
  }
});

function showRegistroEmpresa() {
  mainContainer.style.display = 'none';
  registroEmpresa.style.display = 'block';
}

function showCapacitacion() {
  mainContainer.style.display = 'none';
  capacitacion.style.display = 'block';
}

function showMain() {
  registroEmpresa.style.display = 'none';
  capacitacion.style.display = 'none';
  mainContainer.style.display = 'block';
}

empresaForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const formData = Object.fromEntries(new FormData(empresaForm));
  const res = await fetch('http://localhost:3001/api/empresa', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData)
  });
  if (res.ok) {
    empresaSuccess.textContent = 'Empresa registrada correctamente';
    empresaSuccess.style.display = 'block';
    empresaForm.reset();
  } else {
    empresaSuccess.textContent = 'Error al registrar empresa';
    empresaSuccess.style.display = 'block';
  }
});
