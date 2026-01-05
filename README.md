# Conversor de Divisas 💱

Conversor de divisas interactivo y en tiempo real que obtiene tasas de cambio actuales de una API gratuita.

## 📋 Características

- ✅ **Validación de Formularios** - Validación completa de entrada con mensajes de error dinámicos
- ✅ **Manipulación del DOM** - Actualización dinámica de contenido sin recargar la página
- ✅ **Cálculos Precisos** - Conversión exacta entre diferentes divisas
- ✅ **Animaciones Fluidas** - Transiciones y efectos visuales atractivos
- ✅ **API en Tiempo Real** - Tasas de cambio actuales desde ExchangeRate-API
- ✅ **JSON** - Respuestas de API en formato JSON
- ✅ **Interfaz Responsiva** - Compatible con dispositivos móviles, tablets y computadoras
- ✅ **Intercambio Rápido** - Botón para cambiar divisas de origen y destino
- ✅ **Manejo de Errores** - Fallback automático y mensajes claros

## 📁 Estructura del Proyecto

```
conversor-divisas/
├── index.html          # Archivo principal HTML
├── css/
│   └── styles.css      # Estilos CSS
├── js/
│   └── script.js       # Lógica JavaScript
├── README.md           # Este archivo
└── env                 # Configuración de variables (si es necesaria)
```

## 🚀 Cómo Usar

### Opción 1: Abrir directamente (Recomendado)
1. Navega a la carpeta `conversor-divisas`
2. Haz doble clic en `index.html`
3. ¡Listo! La página se abrirá en tu navegador

### Opción 2: Usar un servidor local (Para mejor compatibilidad)
1. Abre PowerShell o Terminal en la carpeta del proyecto
2. Ejecuta:
   ```powershell
   python -m http.server 8000
   ```
3. Abre en tu navegador: `http://localhost:8000`

### Opción 3: Usar una carpeta compartida (Netlify, Vercel, etc.)
El proyecto está listo para despliegue serverless. Solo sube los archivos a:
- **Netlify**: Arrastra la carpeta directamente
- **Vercel**: Conecta tu repositorio GitHub
- **GitHub Pages**: Sube a un repositorio público

## 🔧 Funcionalidades Principales

### Validación de Formularios
- Validación en tiempo real de la cantidad ingresada
- Mensajes de error claros y específicos
- Prevención de valores negativos o muy grandes

### Manipulación del DOM
- Actualización dinámica de resultados
- Mostrar/ocultar secciones según sea necesario
- Animaciones suaves de transición

### Cálculos
- Conversión bidireccional de divisas
- Fórmula: `(cantidad / tasa_origen) × tasa_destino`
- Precisión de 2 decimales en moneda

### Animaciones
- Entrada suave de elementos
- Efectos hover interactivos
- Animación de carga (spinner)
- Transiciones de color

### API Utilizada
**ExchangeRate-API** - https://www.exchangerate-api.com/

- Endpoint: `https://api.exchangerate-api.com/v4/latest/{baseCurrency}`
- Formato: JSON
- Actualización: Diaria
- Sin API key requerida para uso básico
- Incluye 18+ divisas principales

### Divinas Soportadas
- USD, EUR, GBP, JPY, AUD, CAD, CHF, CNY, SEK, NZD, MXN, SGD, HKD, NOK, KRW, INR, BRL, ZAR

## 🎨 Colores y Tema

El proyecto utiliza un tema moderno con:
- Gradientes azules como color primario
- Acentos cian para destacar
- Fondo degradado atractivo
- Diseño minimalista y limpio

## 📱 Responsive Design

- **Desktop**: Interfaz completa optimizada
- **Tablet**: Ajuste de layouts flexibles
- **Móvil**: Interfaz táctil amigable

## 🛠️ Tecnologías Utilizadas

- **HTML5** - Estructura semántica
- **CSS3** - Estilos y animaciones
- **JavaScript (Vanilla)** - Lógica y manipulación del DOM
- **Fetch API** - Llamadas a API
- **ExchangeRate-API** - Tasas de cambio

## 📊 Ejemplo de Respuesta JSON

```json
{
  "base": "USD",
  "date": "2024-01-04",
  "rates": {
    "EUR": 0.92,
    "GBP": 0.79,
    "JPY": 149.50,
    ...
  }
}
```

## 🐛 Solución de Problemas

### La API no carga
- Verifica tu conexión a internet
- La API es gratuita y no requiere API key
- Si el error persiste, usa las tasas por defecto (fallback automático)

### Los estilos no se aplican
- Asegúrate de que `styles.css` está en la carpeta `css/`
- Recarga la página (Ctrl+F5 o Cmd+Shift+R)

### Los datos no se actualizan
- Las tasas se actualizan automáticamente
- Usa el botón "Convertir" para realizar la conversión
- Verifica que hayas ingresado una cantidad válida

## 📝 Notas de Desarrollo

- El script usa `fetch()` para llamadas HTTP
- Los datos se cachean durante 1 hora para mejor rendimiento
- Hay un fallback a tasas por defecto si la API no responde
- Todos los elementos de validación son dinámicos

## 🚀 Despliegue

### En Netlify
1. Crea una cuenta en https://netlify.com
2. Arrastra la carpeta `conversor-divisas` a Netlify
3. ¡Publicado automáticamente!

### En Vercel
1. Crea una cuenta en https://vercel.com
2. Sube el repositorio a GitHub
3. Conecta con Vercel y despliega

### En GitHub Pages
1. Sube el repositorio a GitHub
2. Ve a Configuración → Pages
3. Selecciona la rama principal
4. ¡Publicado!

## 📄 Licencia

Este proyecto es de uso libre y educativo.

## 👨‍💻 Autor

Creado para fines educativos.

---

**¡Disfruta convirtiendo divisas!** 💰
