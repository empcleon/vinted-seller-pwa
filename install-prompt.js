// PWA Install Prompt - Vinted Seller
let deferredPrompt;
let showInstallPrompt = false;

// Verificar si es PWA instalable
window.addEventListener('beforeinstallprompt', (e) => {
  console.log('PWA: Listo para instalar');
  
  // Prevenir el prompt automático
  e.preventDefault();
  
  // Guardar el evento para usarlo después
  deferredPrompt = e;
  
  // Solo mostrar después de que la app haya cargado
  setTimeout(() => {
    showInstallPrompt = true;
  }, 5000);
});

// Mostrar prompt de instalación
function showInstallBanner() {
  if (!showInstallPrompt || !deferredPrompt) return;
  
  const banner = document.createElement('div');
  banner.innerHTML = `
    <div style="
      position: fixed;
      bottom: 20px;
      left: 20px;
      right: 20px;
      background: linear-gradient(135deg, #09B1BA, #0D9488);
      color: white;
      padding: 16px;
      border-radius: 12px;
      box-shadow: 0 8px 32px rgba(0,0,0,0.3);
      z-index: 1000;
      animation: slideUp 0.5s ease-out;
    ">
      <div style="display: flex; align-items: center; gap: 12px;">
        <div style="
          width: 48px;
          height: 48px;
          background: white;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
        ">
          <span style="font-size: 24px;">🛍️</span>
        </div>
        <div style="flex: 1;">
          <h3 style="margin: 0; font-size: 16px; font-weight: 600;">
            Instalar Vinted Seller
          </h3>
          <p style="margin: 4px 0 0 0; font-size: 14px; opacity: 0.9;">
            Acceso rápido desde tu pantalla de inicio
          </p>
        </div>
        <button id="install-btn" style="
          background: white;
          color: #09B1BA;
          border: none;
          padding: 8px 16px;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
        ">
          Instalar
        </button>
        <button id="dismiss-btn" style="
          background: transparent;
          color: white;
          border: none;
          padding: 8px;
          cursor: pointer;
          font-size: 18px;
        ">
          ✕
        </button>
      </div>
    </div>
  `;
  
  // Añadir CSS para animación
  const style = document.createElement('style');
  style.textContent = `
    @keyframes slideUp {
      from { transform: translateY(100%); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }
  `;
  document.head.appendChild(style);
  
  document.body.appendChild(banner);
  
  // Event listeners
  document.getElementById('install-btn').addEventListener('click', () => {
    installApp();
  });
  
  document.getElementById('dismiss-btn').addEventListener('click', () => {
    banner.remove();
  });
  
  // Auto-ocultar después de 10 segundos
  setTimeout(() => {
    if (banner.parentNode) {
      banner.style.animation = 'slideUp 0.5s ease-out reverse';
      setTimeout(() => banner.remove(), 500);
    }
  }, 10000);
}

// Instalar PWA
async function installApp() {
  if (!deferredPrompt) return;
  
  // Mostrar prompt de instalación
  deferredPrompt.prompt();
  
  // Esperar respuesta del usuario
  const { outcome } = await deferredPrompt.userChoice;
  
  if (outcome === 'accepted') {
    console.log('PWA: Usuario aceptó la instalación');
    showSuccessMessage();
  } else {
    console.log('PWA: Usuario rechazó la instalación');
  }
  
  // Limpiar el evento
  deferredPrompt = null;
}

// Mostrar mensaje de éxito
function showSuccessMessage() {
  const message = document.createElement('div');
  message.innerHTML = `
    <div style="
      position: fixed;
      top: 20px;
      left: 50%;
      transform: translateX(-50%);
      background: #10B981;
      color: white;
      padding: 12px 24px;
      border-radius: 8px;
      z-index: 1001;
      animation: slideDown 0.5s ease-out;
      box-shadow: 0 4px 16px rgba(0,0,0,0.2);
    ">
      <div style="display: flex; align-items: center; gap: 8px;">
        <span>✅</span>
        <span>¡Vinted Seller instalado! Ya está en tu pantalla de inicio</span>
      </div>
    </div>
  `;
  
  // CSS para animación
  if (!document.getElementById('success-animations')) {
    const style = document.createElement('style');
    style.id = 'success-animations';
    style.textContent = `
      @keyframes slideDown {
        from { transform: translateX(-50%) translateY(-100%); opacity: 0; }
        to { transform: translateX(-50%) translateY(0); opacity: 1; }
      }
    `;
    document.head.appendChild(style);
  }
  
  document.body.appendChild(message);
  
  // Auto-ocultar
  setTimeout(() => {
    message.style.animation = 'slideDown 0.5s ease-out reverse';
    setTimeout(() => message.remove(), 500);
  }, 3000);
}

// Detectar si la app ya está instalada
window.addEventListener('appinstalled', () => {
  console.log('PWA: App instalada correctamente');
  showSuccessMessage();
});

// Mostrar banner después de 5 segundos si la app no está instalada
setTimeout(() => {
  if (window.matchMedia('(display-mode: standalone)').matches) {
    console.log('PWA: Ya está instalada como app');
  } else {
    showInstallBanner();
  }
}, 8000);

// Exportar función para uso manual
window.showPWAInstall = showInstallBanner;