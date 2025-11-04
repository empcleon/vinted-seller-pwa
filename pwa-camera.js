// PWA Camera Optimized - Vinted Seller
// Funciones optimizadas para cámara móvil en el rastro

class PwaCamera {
    constructor() {
        this.stream = null;
        this.isActive = false;
        this.onPhoto = null;
    }

    // Iniciar cámara móvil
    async startCamera(options = {}) {
        try {
            const constraints = {
                video: {
                    facingMode: options.facingMode || 'environment', // Cámara trasera por defecto
                    width: { ideal: 1920 },
                    height: { ideal: 1080 },
                    focusMode: 'continuous',
                    exposureMode: 'continuous',
                    whiteBalanceMode: 'continuous'
                },
                audio: false
            };

            this.stream = await navigator.mediaDevices.getUserMedia(constraints);
            this.isActive = true;
            
            return this.stream;
        } catch (error) {
            console.error('PWA: Error accediendo a cámara:', error);
            throw new Error('No se puede acceder a la cámara. Verifica los permisos.');
        }
    }

    // Detener cámara
    stopCamera() {
        if (this.stream) {
            this.stream.getTracks().forEach(track => track.stop());
            this.stream = null;
            this.isActive = false;
        }
    }

    // Capturar foto con optimizaciones móviles
    async capturePhoto(canvas, quality = 0.8) {
        if (!this.isActive || !this.stream) {
            throw new Error('Cámara no está activa');
        }

        const video = canvas.previousElementSibling;
        const context = canvas.getContext('2d');

        // Optimizaciones para móvil
        canvas.width = 800; // Tamaño optimizado para PWA
        canvas.height = 600;
        
        // Configurar calidad
        context.imageSmoothingEnabled = true;
        context.imageSmoothingQuality = 'high';

        // Dibujar frame de video
        context.drawImage(video, 0, 0, canvas.width, canvas.height);

        // Retornar blob optimizado
        return new Promise((resolve) => {
            canvas.toBlob((blob) => {
                resolve(blob);
            }, 'image/jpeg', quality);
        });
    }

    // Verificar soporte de cámara
    static async isSupported() {
        return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
    }

    // Solicitar permisos de cámara
    async requestPermissions() {
        try {
            await this.startCamera();
            this.stopCamera();
            return { granted: true, reason: 'Permisos concedidos' };
        } catch (error) {
            return { 
                granted: false, 
                reason: error.message 
            };
        }
    }
}

// Funciones PWA específicas para el rastro
const PwaUtils = {
    // Detectar si estamos en modo PWA
    isPWA() {
        return window.matchMedia('(display-mode: standalone)').matches ||
               window.navigator.standalone ||
               document.referrer.includes('android-app://');
    },

    // Detectar dispositivo móvil
    isMobile() {
        return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    },

    // Gestionar almacenamiento local de PWA
    async saveToPWAStorage(key, data) {
        try {
            if ('storage' in navigator && 'estimate' in navigator.storage) {
                // Verificar espacio disponible
                const estimate = await navigator.storage.estimate();
                if (estimate.usage + JSON.stringify(data).length > estimate.quota * 0.8) {
                    // Limpiar datos antiguos si es necesario
                    await this.cleanupOldData();
                }
            }
            
            localStorage.setItem(key, JSON.stringify(data));
            return true;
        } catch (error) {
            console.warn('PWA: Error guardando en localStorage:', error);
            return false;
        }
    },

    // Cargar desde PWA storage
    loadFromPWAStorage(key) {
        try {
            const data = localStorage.getItem(key);
            return data ? JSON.parse(data) : null;
        } catch (error) {
            console.warn('PWA: Error cargando de localStorage:', error);
            return null;
        }
    },

    // Limpiar datos antiguos
    async cleanupOldData() {
        const maxAge = 30 * 24 * 60 * 60 * 1000; // 30 días
        const now = Date.now();
        
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            const item = localStorage.getItem(key);
            
            try {
                const data = JSON.parse(item);
                if (data.timestamp && (now - data.timestamp) > maxAge) {
                    localStorage.removeItem(key);
                }
            } catch (e) {
                // Ignorar datos que no son JSON
            }
        }
    },

    // Sincronización offline
    async queueAction(action) {
        const queue = this.loadFromPWAStorage('offline-queue') || [];
        queue.push({
            ...action,
            timestamp: Date.now(),
            id: crypto.randomUUID()
        });
        
        await this.saveToPWAStorage('offline-queue', queue);
    },

    // Procesar cola cuando haya conexión
    async processOfflineQueue() {
        const queue = this.loadFromPWAStorage('offline-queue') || [];
        
        for (const action of queue) {
            try {
                // Ejecutar acción (ej: subir foto, guardar datos)
                await this.executeAction(action);
                console.log('PWA: Acción procesada:', action.type);
            } catch (error) {
                console.error('PWA: Error procesando acción:', error);
            }
        }
        
        // Limpiar cola
        localStorage.removeItem('offline-queue');
    },

    // Ejecutar acción específica
    async executeAction(action) {
        switch (action.type) {
            case 'save-product':
                // Implementar guardado de producto
                break;
            case 'upload-photo':
                // Implementar subida de foto
                break;
            default:
                console.warn('PWA: Acción no reconocida:', action.type);
        }
    },

    // Detectar cambios de conectividad
    setupConnectivityListener() {
        window.addEventListener('online', () => {
            console.log('PWA: Conectividad restaurada');
            this.processOfflineQueue();
        });

        window.addEventListener('offline', () => {
            console.log('PWA: Modo offline activado');
        });
    }
};

// Inicializar PWA utilities
document.addEventListener('DOMContentLoaded', () => {
    if (PwaUtils.isPWA()) {
        console.log('PWA: Ejecutándose en modo PWA');
        PwaUtils.setupConnectivityListener();
    }
});

// Exportar para uso global
window.PwaCamera = PwaCamera;
window.PwaUtils = PwaUtils;