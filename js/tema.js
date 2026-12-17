// Persistencia del tema claro/oscuro entre páginas mediante localStorage
const toggleTema = document.getElementById('toggleTema');

if (toggleTema) {
  const mediaOscuro = window.matchMedia('(prefers-color-scheme: dark)');
  const temaGuardado = localStorage.getItem('tema');

  if (temaGuardado === 'dark') {
    toggleTema.checked = !mediaOscuro.matches;
  } else if (temaGuardado === 'light') {
    toggleTema.checked = mediaOscuro.matches;
  }

  toggleTema.addEventListener('change', () => {
    const esOscuro = mediaOscuro.matches ? !toggleTema.checked : toggleTema.checked;
    localStorage.setItem('tema', esOscuro ? 'dark' : 'light');
  });
}
