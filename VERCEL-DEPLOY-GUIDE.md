# 🚀 Vercel PWA - Guía de Despliegue Completa

## ⚡ **Resumen Rápido (3 minutos)**

1. **Subir código** a GitHub
2. **Conectar** con Vercel
3. **¡Automático!** → Tu PWA está online
4. **Instalar** en Android

---

## 📋 **PASO 1: Preparar tu Proyecto**

### **1.1 Hacer build de React**
```bash
# En tu proyecto actual
npm run build
# ✅ Esto crea la carpeta 'dist' o 'build'
```

### **1.2 Verificar archivos PWA en dist/**
```bash
dist/
├── index.html          # Tu index-pwa.html
├── manifest.json       # Configuración PWA
├── service-worker.js   # Cache offline
├── icon-48x48.png      # Iconos PWA
├── icon-192x192.png
├── icon-512x512.png
├── install-prompt.js   # Pop-up instalación
└── static/
    └── js/, css/ etc.  # Bundle React
```

---

## 📋 **PASO 2: Crear Repositorio GitHub**

### **2.1 Crear repo en GitHub**
- Ve a [github.com](https://github.com) → "New repository"
- Nombre: `vinted-seller-pwa`
- **Público** ✅ (gratis)
- NO marcar "Add README" (ya tienes proyecto)

### **2.2 Subir código**
```bash
# En tu proyecto
git init
git add .
git commit -m "PWA Vinted Seller - App completa"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/vinted-seller-pwa.git
git push -u origin main
```

**⚡ O desde GitHub Desktop:**
- Arrastra carpeta del proyecto
- Commit & Push

---

## 📋 **PASO 3: Conectar con Vercel**

### **3.1 Crear cuenta Vercel**
- Ve a [vercel.com](https://vercel.com)
- **"Sign up"** con GitHub (recomendado)
- Autorizar acceso a tus repos

### **3.2 Nuevo Proyecto**
- **"Add New..."** → **"Project"**
- Selecciona `vinted-seller-pwa`
- **"Import"** → Configuración automática

### **3.3 Configurar Build (automático)**
```
Framework Preset: Create React App    ✅
Build Command: npm run build          ✅
Output Directory: dist                ✅
```

**✅ Vercel detecta automáticamente que es React**

---

## 📋 **PASO 4: ¡Despliegue!**

### **4.1 Deploy automático**
- Vercel construye y despliega **automáticamente**
- **Tiempo**: 2-3 minutos
- **URL generada**: `vinted-seller-pwa-abc123.vercel.app`

### **4.2 Verificar PWA**
**Abrir en móvil Android:**
```
https://vinted-seller-pwa-abc123.vercel.app
```

**Debe aparecer:**
- ✅ Pop-up instalación después 8 segundos
- ✅ Sin barra direcciones (modo standalone)
- ✅ Funciona offline

---

## 📱 **PASO 5: Instalar en Android**

### **5.1 Proceso automático**
1. **Abrir Chrome Android** → URL de Vercel
2. **Esperar 8 segundos** → Pop-up instalación
3. **Tocar "Instalar"** → Confirmar
4. **¡Listo!** App aparece en pantalla inicio

### **5.2 Instalación manual (si no aparece pop-up)**
1. **Menú Chrome** (⋮) → "Instalar app" o "Añadir a inicio"
2. **Confirmar** → "Instalar"

### **5.3 Verificar instalación**
- ✅ **Icono** "Vinted Seller" en pantalla inicio
- ✅ **Funciona sin internet** (offline)
- ✅ **Cámara optimizada** para móvil
- ✅ **No barra de direcciones** (como app nativa)

---

## 🔧 **TROUBLESHOOTING**

### **❌ No aparece pop-up de instalación**
```bash
# Verificar manifest.json está en raíz de dist/
# Verificar service-worker.js registrado
# Verificar HTTPS (Vercel siempre da HTTPS)
```

### **❌ Error de build en Vercel**
```bash
# Verificar package.json tiene:
"scripts": {
  "build": "npm run build"
}
```

### **❌ PWA no funciona offline**
```bash
# Verificar service-worker.js en dist/
# Limpiar caché Chrome: Configuración → Privacidad → Datos sitios
```

---

## 🎯 **CONFIGURACIÓN AVANZADA**

### **Custom Domain (opcional)**
```
# En Vercel Project → Settings → Domains
# Añadir tu dominio personalizado
```

### **Variables de entorno**
```
# En Vercel Project → Settings → Environment Variables
# Añadir: REACT_APP_GEMINI_API_KEY=tu-key
```

### **Redespliegue automático**
```bash
# Cada push a GitHub → redespliegue automático
git add .
git commit -m "Actualización"
git push origin main
# Vercel detecta y redespliega automáticamente
```

---

## ✅ **CHECKLIST FINAL**

### **En GitHub**
- [ ] Repositorio creado y código subido
- [ ] Estructura de archivos correcta
- [ ] Build funcionando localmente

### **En Vercel**
- [ ] Proyecto importado desde GitHub
- [ ] Build exitoso (sin errores)
- [ ] URL generada accesible
- [ ] HTTPS funcionando

### **En Móvil Android**
- [ ] PWA se abre sin errores
- [ ] Pop-up instalación aparece
- [ ] App se instala correctamente
- [ ] Funciona offline (sin internet)
- [ ] Cámara funciona optimizada

---

## 🎉 **¡FELICITACIONES!**

**Tu app PWA está ahora:**
- ✅ **Online** en Vercel
- ✅ **Instalable** como app nativa
- ✅ **Optimizada** para Android
- ✅ **Funcional offline** para el rastro
- ✅ **Lista para usar** en mercado

**URL de ejemplo:**
```
https://vinted-seller-pwa-abc123.vercel.app
```

**¡A vender en Vinted desde tu móvil!** 📱🛍️✨