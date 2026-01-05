// Conversor de Divisas - Script Principal
// Usa ExchangeRate-API para obtener tasas de cambio en tiempo real

// Configuración
const CONFIG = {
    API_BASE_URL: 'https://api.exchangerate-api.com/v4/latest',
    // Alternativa: https://api.exchangerate-api.com/v4/latest/ (sin API key requerida para uso básico)
    CACHE_DURATION: 3600000, // 1 hora en milisegundos
};

// Estado de la aplicación
let appState = {
    lastUpdate: null,
    exchangeRates: {},
    isLoading: false,
};

// Elementos del DOM
const elements = {
    amount: document.getElementById('amount'),
    fromCurrency: document.getElementById('fromCurrency'),
    toCurrency: document.getElementById('toCurrency'),
    convertBtn: document.getElementById('convertBtn'),
    swapBtn: document.getElementById('swapBtn'),
    resultSection: document.getElementById('resultSection'),
    errorBox: document.getElementById('errorBox'),
    fromValue: document.getElementById('fromValue'),
    toValue: document.getElementById('toValue'),
    fromLabel: document.getElementById('fromLabel'),
    toLabel: document.getElementById('toLabel'),
    exchangeRateText: document.getElementById('exchangeRateText'),
    lastUpdate: document.getElementById('lastUpdate'),
    errorText: document.getElementById('errorText'),
    amountError: document.getElementById('amountError'),
    footerTime: document.getElementById('footerTime'),
    spinner: document.getElementById('spinner'),
    btnText: document.getElementById('btnText'),
};

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    addEventListeners();
    updateFooterTime();
    setInterval(updateFooterTime, 60000); // Actualizar cada minuto
});

// Inicializar la aplicación
function initializeApp() {
    console.log('✓ Conversor de Divisas inicializado');
    // Cargar tasas de cambio al iniciar (USD por defecto)
    fetchExchangeRates('USD');
}

// Agregar event listeners
function addEventListeners() {
    elements.convertBtn.addEventListener('click', handleConvert);
    elements.swapBtn.addEventListener('click', handleSwap);
    elements.amount.addEventListener('input', validateAmount);
    elements.amount.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') handleConvert();
    });
    elements.fromCurrency.addEventListener('change', function() {
        fetchExchangeRates(this.value);
    });
    elements.toCurrency.addEventListener('change', validateForm);
}

// Validar cantidad ingresada
function validateAmount() {
    const value = elements.amount.value;
    const errorElement = elements.amountError;

    if (!value) {
        errorElement.textContent = 'La cantidad es requerida';
        return false;
    }

    if (isNaN(value) || value <= 0) {
        errorElement.textContent = 'Ingresa una cantidad válida (mayor a 0)';
        return false;
    }

    if (value > 1000000000) {
        errorElement.textContent = 'La cantidad es demasiado grande';
        return false;
    }

    errorElement.textContent = '';
    return true;
}

// Validar formulario completo
function validateForm() {
    return validateAmount() && elements.fromCurrency.value && elements.toCurrency.value;
}

// Obtener tasas de cambio desde la API
async function fetchExchangeRates(baseCurrency) {
    try {
        elements.convertBtn.disabled = true;
        showSpinner();

        const url = `${CONFIG.API_BASE_URL}/${baseCurrency}`;
        console.log(`📡 Solicitando tasas para ${baseCurrency}...`);

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }

        const data = await response.json();

        // Validar estructura JSON
        if (!data.rates || typeof data.rates !== 'object') {
            throw new Error('Estructura JSON inválida');
        }

        appState.exchangeRates = data.rates;
        appState.lastUpdate = new Date();

        console.log('✓ Tasas de cambio obtenidas correctamente');
        hideError();
    } catch (error) {
        console.error('Error al obtener tasas:', error);
        showError(`Error al obtener tasas de cambio: ${error.message}`);
        appState.exchangeRates = getDefaultRates(); // Usar tasas por defecto como fallback
    } finally {
        elements.convertBtn.disabled = false;
        hideSpinner();
    }
}

// Tasas por defecto (fallback)
function getDefaultRates() {
    return {
        USD: 1.0,
        EUR: 0.92,
        GBP: 0.79,
        JPY: 149.50,
        AUD: 1.52,
        CAD: 1.35,
        CHF: 0.88,
        CNY: 7.24,
        SEK: 10.50,
        NZD: 1.66,
        MXN: 16.99,
        SGD: 1.35,
        HKD: 7.82,
        NOK: 10.45,
        KRW: 1297.5,
        INR: 83.45,
        BRL: 4.97,
        ZAR: 18.95,
    };
}

// Manejar conversión
function handleConvert() {
    if (!validateForm()) {
        showError('Por favor completa todos los campos correctamente');
        return;
    }

    const amount = parseFloat(elements.amount.value);
    const fromCurrency = elements.fromCurrency.value;
    const toCurrency = elements.toCurrency.value;

    if (fromCurrency === toCurrency) {
        showError('Las divisas de origen y destino deben ser diferentes');
        return;
    }

    performConversion(amount, fromCurrency, toCurrency);
}

// Realizar conversión
function performConversion(amount, fromCurrency, toCurrency) {
    try {
        // Obtener tasas
        const fromRate = appState.exchangeRates[fromCurrency];
        const toRate = appState.exchangeRates[toCurrency];

        if (!fromRate || !toRate) {
            throw new Error(`Tasa no disponible para ${fromCurrency} o ${toCurrency}`);
        }

        // Cálculo: convertir a la divisa base (USD) y luego a la divisa destino
        const convertedAmount = (amount / fromRate) * toRate;

        // Mostrar resultados
        displayResults(amount, fromCurrency, convertedAmount, toCurrency, fromRate, toRate);
        hideError();
    } catch (error) {
        console.error('Error en conversión:', error);
        showError(`Error al realizar la conversión: ${error.message}`);
    }
}

// Mostrar resultados
function displayResults(amount, fromCurrency, convertedAmount, toCurrency, fromRate, toRate) {
    // Actualizar valores
    elements.fromValue.textContent = formatCurrency(amount, fromCurrency);
    elements.toValue.textContent = formatCurrency(convertedAmount, toCurrency);

    // Actualizar etiquetas
    elements.fromLabel.textContent = fromCurrency;
    elements.toLabel.textContent = toCurrency;

    // Calcular tasa de cambio (cuánto de toCurrency por 1 de fromCurrency)
    const exchangeRate = (fromRate / toRate).toFixed(4);
    elements.exchangeRateText.textContent = `1 ${fromCurrency} = ${exchangeRate} ${toCurrency}`;

    // Actualizar última actualización
    if (appState.lastUpdate) {
        const time = appState.lastUpdate.toLocaleTimeString('es-ES');
        elements.lastUpdate.textContent = `Actualizado a las ${time}`;
    }

    // Mostrar resultado
    elements.resultSection.style.display = 'block';

    // Animación de entrada
    animateResultBox();
}

// Formatear valor con formato de moneda
function formatCurrency(value, currency) {
    return new Intl.NumberFormat('es-ES', {
        style: 'currency',
        currency: currency,
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(value);
}

// Intercambiar divisas
function handleSwap() {
    const temp = elements.fromCurrency.value;
    elements.fromCurrency.value = elements.toCurrency.value;
    elements.toCurrency.value = temp;

    // Recargar tasas para la nueva divisa de origen
    fetchExchangeRates(elements.fromCurrency.value);

    // Animación del botón
    elements.swapBtn.style.transform = 'scale(0.95) rotate(180deg)';
    setTimeout(() => {
        elements.swapBtn.style.transform = 'scale(1) rotate(180deg)';
    }, 200);
}

// Mostrar error
function showError(message) {
    elements.errorBox.style.display = 'block';
    elements.errorText.textContent = message;
}

// Ocultar error
function hideError() {
    elements.errorBox.style.display = 'none';
}

// Mostrar spinner
function showSpinner() {
    elements.spinner.style.display = 'inline-block';
    elements.btnText.style.display = 'none';
}

// Ocultar spinner
function hideSpinner() {
    elements.spinner.style.display = 'none';
    elements.btnText.style.display = 'inline';
}

// Animar caja de resultado
function animateResultBox() {
    const resultBox = document.querySelector('.result-box');
    resultBox.style.animation = 'none';
    setTimeout(() => {
        resultBox.style.animation = 'slideInUp 0.6s ease-out';
    }, 10);
}

// Actualizar hora en footer
function updateFooterTime() {
    const now = new Date();
    const time = now.toLocaleTimeString('es-ES');
    const date = now.toLocaleDateString('es-ES');
    elements.footerTime.textContent = `${date} ${time}`;
}

// Utilidad: Formatear JSON para debugging
function logJSON(label, data) {
    console.log(`${label}:`, JSON.stringify(data, null, 2));
}

console.log('✓ Script del conversor de divisas cargado correctamente');
