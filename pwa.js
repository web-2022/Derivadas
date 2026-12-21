/* Instalación y modo sin conexión */
{
  let aviso = null;
  const instalada = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  window.pintaInstalar = () => {
    const d = document.getElementById('inst');
    if (!d) return;
    d.innerHTML = instalada() ? '' : '<h2 style="margin:28px 0 8px">Instalar en tu celular</h2>' + (aviso
      ? '<p class="mut">Tendrás su ícono en la pantalla de inicio y funcionará sin internet.</p><button class="b p" id="binst">Instalar</button>'
      : '<p class="mut">En Android, abre el menú de Chrome y elige Instalar app o Agregar a la pantalla principal. En iPhone, toca Compartir en Safari y elige Agregar a inicio.</p>');
  };
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); aviso = e; pintaInstalar(); });
  addEventListener('appinstalled', () => { aviso = null; pintaInstalar(); });
  document.addEventListener('click', async e => {
    if (e.target.id !== 'binst' || !aviso) return;
    const a = aviso; aviso = null;
    a.prompt(); await a.userChoice; pintaInstalar();
  });
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
  navigator.storage?.persist?.().catch(() => {});
  pintaInstalar();
}
