// =========================================================================
// LÓGICA JAVASCRIPT COMPLETA - PROYECTO CONECTA PARQUES
// =========================================================================

// 1. BASE DE DATOS SIMULADA (PARQUES, ESPACIOS CON TARIFARIO Y RUTINAS)
const PLACES_DATA = [
    {
        id: 'pz-central',
        name: 'Parque Zonal Bosque El Olivar',
        category: 'zonal',
        categoryLabel: 'Parque Zonal',
        price: 15.00,
        unit: 'turno',
        coords: { x: 42, y: 46 },
        schedule: '06:00 AM - 09:00 PM',
        capacity: '85% disponible',
        description: 'Pulmón verde principal del distrito con laguna, senderos peatonales y zonas de lectura al aire libre.',
        amenities: ['Wi-Fi Municipal', 'Seguridad 24h', 'Baños Accesibles']
    },
    {
        id: 'ed-calistenia',
        name: 'Estación Calistenia & Street Workout',
        category: 'deportivo',
        categoryLabel: 'Espacio Deportivo',
        price: 12.00,
        unit: 'sesión',
        coords: { x: 36, y: 54 },
        schedule: '05:30 AM - 10:00 PM',
        capacity: '12 cupos libres',
        description: 'Barras paralelas, dominadas, piso amortiguador y estación funcional para entrenamiento avanzado.',
        amenities: ['Iluminación LED', 'Bebederos', 'Barras Olímpicas']
    },
    {
        id: 'ed-futbol',
        name: 'Complejo Deportivo Losas Sintéticas (Fútbol 7 / Vóley)',
        category: 'deportivo',
        categoryLabel: 'Espacio Deportivo',
        price: 45.00,
        unit: 'hora',
        coords: { x: 74, y: 48 },
        schedule: '07:00 AM - 10:30 PM',
        capacity: '2 canchas disponibles',
        description: 'Canchas de fútbol 7 (S/ 45/h) y vóley/básquet (S/ 30/h) con césped sintético certificado y graderías.',
        amenities: ['Camerinos', 'Reflectores', 'Alquiler de Balones']
    },
    {
        id: 'av-botanico',
        name: 'Zona de Parrillas y Jardín Botánico',
        category: 'verde',
        categoryLabel: 'Área Verde',
        price: 25.00,
        unit: 'turno',
        coords: { x: 15, y: 47 },
        schedule: '07:00 AM - 06:30 PM',
        capacity: 'Alta disponibilidad',
        description: 'Pérgolas familiares, zona de parrillas equipada y áreas de descanso bajo sombra natural.',
        amenities: ['Parrillas de Piedra', 'Acceso Silla de Ruedas', 'Mesas Familiares']
    },
    {
        id: 'am-taichi',
        name: 'Taller Municipal de Tai Chi y Yoga',
        category: 'actividad',
        categoryLabel: 'Actividad Municipal',
        price: 10.00,
        unit: 'clase',
        coords: { x: 46, y: 38 },
        schedule: '08:00 AM - 11:00 AM',
        capacity: '18 cupos libres',
        description: 'Clases guiadas por instructores municipales certificados para mejorar equilibrio, respiración y movilidad.',
        amenities: ['Instructor Certificado', 'Colchonetas', 'Apto Todo Público']
    },
    {
        id: 'am-aerobicos',
        name: 'Explanada Aeróbicos y Baile Activo',
        category: 'actividad',
        categoryLabel: 'Actividad Municipal',
        price: 10.00,
        unit: 'clase',
        coords: { x: 78, y: 80 },
        schedule: '05:00 PM - 08:00 PM',
        capacity: '25 cupos libres',
        description: 'Sesiones dinámicas de baile y cardio grupal con música y animación profesional al aire libre.',
        amenities: ['Sonido Profesional', 'Hidratación', 'Instructores']
    },
    {
        id: 'ed-tenis',
        name: 'Canchas de Vóley, Básquet y Tenis Municipal',
        category: 'deportivo',
        categoryLabel: 'Espacio Deportivo',
        price: 30.00,
        unit: 'hora',
        coords: { x: 72, y: 18 },
        schedule: '06:30 AM - 09:00 PM',
        capacity: '3 canchas libres',
        description: 'Superficie rápida profesional para vóley, básquet o tenis con reserva por bloque horario.',
        amenities: ['Mallas Nuevas', 'Iluminación Nocturna']
    },
    {
        id: 'av-mirador',
        name: 'Alameda Ecológica y Circuito Running',
        category: 'verde',
        categoryLabel: 'Área Verde',
        price: 12.00,
        unit: 'sesión',
        coords: { x: 16, y: 82 },
        schedule: '06:00 AM - 10:00 PM',
        capacity: 'Cupos disponibles',
        description: 'Circuito arborizado de 2.5 km ideal para entrenamiento funcional, trote y ciclismo recreativo.',
        amenities: ['Estación de Bicicletas', 'Iluminación Solar']
    }
];

const ROUTINES_DATA = [
    {
        id: 'rut-1',
        title: 'Calistenia Total en Barras',
        level: 'Avanzado',
        duration: '35 min',
        place: 'Estación Calistenia & Street Workout',
        description: 'Fuerza relativa y control corporal utilizando barras altas y paralelas del parque.',
        exercises: [
            { name: 'Dominadas Pronas Explosivas', seconds: 45 },
            { name: 'Fondos en Paralelas (Dips)', seconds: 45 },
            { name: 'Elevación de Piernas Colgado', seconds: 40 },
            { name: 'Flexiones Diamante en Piso', seconds: 50 }
        ]
    },
    {
        id: 'rut-2',
        title: 'Circuito HIIT Quema Grasa',
        level: 'Intermedio',
        duration: '25 min',
        place: 'Parque Zonal Bosque El Olivar',
        description: 'Intervalos de alta intensidad combinando sprints cortos y ejercicios funcionales.',
        exercises: [
            { name: 'Jumping Jacks Rápidos', seconds: 40 },
            { name: 'Sentadillas con Salto', seconds: 40 },
            { name: 'Escaladores (Mountain Climbers)', seconds: 35 },
            { name: 'Plancha Abdominal Isométrica', seconds: 45 }
        ]
    },
    {
        id: 'rut-3',
        title: 'Movilidad y Caminata Activa',
        level: 'Principiante',
        duration: '30 min',
        place: 'Jardín Botánico y Zona Picnic',
        description: 'Rutina suave de bajo impacto para activar articulaciones y mejorar resistencia cardiovascular.',
        exercises: [
            { name: 'Marcha en el Sitio con Braceo', seconds: 60 },
            { name: 'Estiramiento Dinámico de Hombros', seconds: 45 },
            { name: 'Sentadilla Asistida en Banca', seconds: 40 },
            { name: 'Respiración Profunda y Equilibrio', seconds: 50 }
        ]
    },
    {
        id: 'rut-4',
        title: 'Potencia Running & Velocidad',
        level: 'Avanzado',
        duration: '40 min',
        place: 'Alameda Ecológica y Ciclovía',
        description: 'Mejora tu ritmo de carrera con cambios de velocidad y técnica de zancada.',
        exercises: [
            { name: 'Skipping Alto en el Lugar', seconds: 35 },
            { name: 'Zancadas Alternas Dinámicas', seconds: 45 },
            { name: 'Sprint Controlado 60 metros', seconds: 30 },
            { name: 'Trote Suave de Recuperación', seconds: 60 }
        ]
    }
];

const TIME_SLOTS = [
    { time: '07:00 - 08:30', available: true },
    { time: '08:30 - 10:00', available: true },
    { time: '10:00 - 11:30', available: false },
    { time: '16:00 - 17:30', available: true },
    { time: '17:30 - 19:00', available: true },
    { time: '19:00 - 20:30', available: true }
];

// 2. ESTADO GLOBAL DE LA APLICACIÓN
let appState = {
    segment: 'tech',
    currentUser: null,
    selectedPlaceId: 'pz-central',
    booking: {
        step: 1,
        placeId: 'pz-central',
        date: '',
        timeSlot: '08:30 - 10:00',
        guests: '1',
        paymentMethod: 'yape',
        cipCode: 'CIP-894210',
        cipConfirmed: false,
        lastReceipt: null
    },
    paidReservations: [],
    timer: {
        routine: ROUTINES_DATA[0],
        exerciseIndex: 0,
        secondsLeft: 45,
        intervalId: null,
        isRunning: false
    }
};

// 3. INICIALIZACIÓN AL CARGAR LA PÁGINA
window.addEventListener('DOMContentLoaded', () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const formattedDate = tomorrow.toISOString().split('T')[0];
    document.getElementById('booking-date').value = formattedDate;
    appState.booking.date = formattedDate;

    setSegment('tech');
    renderMapAndPlaces('todos');
    populateBookingSelect();
    renderTimeSlots();
    renderRoutines('todos');
    loadRoutineIntoTimer(ROUTINES_DATA[0]);
});

// 4. ADAPTACIÓN POR SEGMENTO DE PÚBLICO OBJETIVO
function setSegment(segmentKey) {
    appState.segment = segmentKey;
    const body = document.body;
    body.classList.remove('mode-facil', 'mode-tech', 'mode-visitante');
    body.classList.add(`mode-${segmentKey}`);

    document.querySelectorAll('.segment-btn').forEach(btn => {
        btn.classList.remove('bg-emerald-500', 'text-white', 'border-emerald-500');
        btn.classList.add('bg-white', 'text-gray-700', 'border-gray-300');
    });
    const activeBtn = document.getElementById(`seg-btn-${segmentKey}`);
    if (activeBtn) {
        activeBtn.classList.remove('bg-white', 'text-gray-700', 'border-gray-300');
        activeBtn.classList.add('bg-emerald-500', 'text-white', 'border-emerald-500');
    }

    const badge = document.getElementById('current-mode-badge');
    const labels = {
        facil: 'Perfil: Vecino (Modo Fácil)',
        tech: 'Perfil: Vecino Tech (Ágil)',
        visitante: 'Perfil: Otro Distrito (+20%)'
    };
    if (badge) badge.textContent = labels[segmentKey];

    if (document.getElementById('booking-place-select')) {
        updateBookingPreview();
    }
    if (appState.booking.step === 3) {
        renderBookingSummary();
    }
}

// 5. MAPA INTERACTIVO Y LISTADO DE PARQUES
function getCategoryIcon(cat) {
    const icons = {
        zonal: 'ph-tree',
        deportivo: 'ph-soccer-ball',
        verde: 'ph-flower-lotus',
        actividad: 'ph-users-four'
    };
    return icons[cat] || 'ph-map-pin';
}

function filterPlaces(category) {
    document.querySelectorAll('.map-filter-btn').forEach(btn => {
        if (btn.dataset.cat === category) {
            btn.classList.remove('bg-white', 'text-gray-700', 'border-gray-300');
            btn.classList.add('bg-emerald-500', 'text-white');
        } else {
            btn.classList.add('bg-white', 'text-gray-700', 'border-gray-300');
            btn.classList.remove('bg-emerald-500', 'text-white');
        }
    });
    renderMapAndPlaces(category);
}

function renderMapAndPlaces(category) {
    const filtered = category === 'todos'
        ? PLACES_DATA
        : PLACES_DATA.filter(p => p.category === category);

    const pinsLayer = document.getElementById('map-pins-layer');
    const listContainer = document.getElementById('places-list-container');
    pinsLayer.innerHTML = '';
    listContainer.innerHTML = '';

    if (!filtered.some(p => p.id === appState.selectedPlaceId) && filtered.length > 0) {
        appState.selectedPlaceId = filtered[0].id;
    }

    filtered.forEach(place => {
        const isSelected = place.id === appState.selectedPlaceId;

        const pin = document.createElement('button');
        pin.type = 'button';
        pin.style.left = `${place.coords.x}%`;
        pin.style.top = `${place.coords.y}%`;
        pin.title = `${place.name} (S/ ${place.price.toFixed(2)})`;
        pin.onclick = () => selectPlaceOnMap(place.id);
        pin.className = `absolute -translate-x-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center shadow-lg border-2 border-white transition transform hover:scale-110 z-10 ${isSelected ? 'bg-gray-900 text-emerald-400 scale-110 map-pin-pulse' : 'bg-emerald-500 text-white'}`;
        pin.innerHTML = `<i class="ph-fill ${getCategoryIcon(place.category)} text-lg relative z-10"></i>`;
        pinsLayer.appendChild(pin);

        const card = document.createElement('div');
        card.onclick = () => selectPlaceOnMap(place.id);
        card.className = `adaptive-card cursor-pointer bg-white rounded-2xl p-4 border transition shadow-sm ${isSelected ? 'border-emerald-500 ring-2 ring-emerald-500/20' : 'border-gray-200 hover:border-emerald-400'}`;
        card.innerHTML = `
            <div class="flex justify-between items-start gap-2">
                <div>
                    <span class="inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-700 mb-1">
                        ${place.categoryLabel}
                    </span>
                    <h3 class="font-bold text-gray-900 text-base">${place.name}</h3>
                </div>
                <div class="text-right shrink-0">
                    <span class="block text-sm font-extrabold text-emerald-700">S/ ${place.price.toFixed(2)}</span>
                    <span class="text-[11px] text-gray-500">por ${place.unit}</span>
                </div>
            </div>
            <p class="text-xs sm:text-sm text-gray-600 mt-1.5 line-clamp-2">${place.description}</p>
            <div class="flex items-center justify-between mt-3 pt-2.5 border-t border-gray-100 text-xs">
                <span class="text-gray-500 flex items-center gap-1">
                    <i class="ph-bold ph-clock text-emerald-600"></i> ${place.schedule}
                </span>
                <button onclick="event.stopPropagation(); quickReservePlace('${place.id}')" class="font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1">
                    Reservar (S/ ${place.price.toFixed(2)}) <i class="ph-bold ph-arrow-right"></i>
                </button>
            </div>
        `;
        listContainer.appendChild(card);
    });

    const activePlace = PLACES_DATA.find(p => p.id === appState.selectedPlaceId) || filtered[0];
    if (activePlace) {
        renderSelectedPlaceDetail(activePlace);
    }
}

function selectPlaceOnMap(placeId) {
    appState.selectedPlaceId = placeId;
    const activeCat = document.querySelector('.map-filter-btn.bg-emerald-500')?.dataset.cat || 'todos';
    renderMapAndPlaces(activeCat);

    // En celulares, desplazar suavemente hacia la tarjeta de detalle del mapa al tocar una tarjeta
    if (window.innerWidth < 1024) {
        const detailPanel = document.getElementById('selected-place-detail');
        if (detailPanel) {
            detailPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    }
}

function renderSelectedPlaceDetail(place) {
    const container = document.getElementById('selected-place-detail');
    container.innerHTML = `
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div class="space-y-1">
                <div class="flex flex-wrap items-center gap-2">
                    <span class="bg-emerald-100 text-emerald-800 text-xs font-bold px-2.5 py-0.5 rounded-full">${place.categoryLabel}</span>
                    <span class="bg-gray-900 text-white text-xs font-extrabold px-2.5 py-0.5 rounded-full">Tarifa: S/ ${place.price.toFixed(2)} / ${place.unit}</span>
                    <span class="text-xs text-gray-500 font-medium">${place.schedule}</span>
                </div>
                <h3 class="text-lg sm:text-xl font-extrabold text-gray-900">${place.name}</h3>
                <p class="text-sm text-gray-600">${place.description}</p>
                <div class="flex flex-wrap gap-1.5 pt-1">
                    ${place.amenities.map(a => `<span class="text-xs bg-gray-100 text-gray-700 px-2.5 py-1 rounded-md border border-gray-200">${a}</span>`).join('')}
                </div>
            </div>
            <button onclick="quickReservePlace('${place.id}')" class="adaptive-btn bg-emerald-500 hover:bg-emerald-600 text-white font-bold px-5 py-3 rounded-xl shadow-sm transition shrink-0 flex items-center justify-center gap-2">
                <i class="ph-bold ph-calendar-check text-lg"></i>
                <span>Reservar (S/ ${place.price.toFixed(2)})</span>
            </button>
        </div>
    `;
}

function quickReservePlace(placeId) {
    appState.booking.placeId = placeId;
    const select = document.getElementById('booking-place-select');
    if (select) {
        select.value = placeId;
        updateBookingPreview();
    }
    goToBookingStep(1);
    document.getElementById('reserva-section').scrollIntoView({ behavior: 'smooth' });
}

// 6. RESERVA DIDÁCTICA EN 4 PASOS, TARIFARIO Y PAGO OBLIGATORIO
function isVisitorUser() {
    if (appState.currentUser) {
        return appState.currentUser.residency === 'visitante';
    }
    return appState.segment === 'visitante';
}

function calculateReservationCost(place) {
    const basePrice = place.price;
    const visitor = isVisitorUser();
    const surcharge = visitor ? Number((basePrice * 0.20).toFixed(2)) : 0;
    const total = Number((basePrice + surcharge).toFixed(2));
    return { basePrice, surcharge, total, isVisitor: visitor };
}

function populateBookingSelect() {
    const select = document.getElementById('booking-place-select');
    select.innerHTML = PLACES_DATA.map(p => 
        `<option value="${p.id}">${p.name} — S/ ${p.price.toFixed(2)} / ${p.unit}</option>`
    ).join('');
    select.value = appState.booking.placeId;
    updateBookingPreview();
}

function updateBookingPreview() {
    const placeId = document.getElementById('booking-place-select').value;
    appState.booking.placeId = placeId;
    const place = PLACES_DATA.find(p => p.id === placeId);
    const preview = document.getElementById('booking-step1-preview');
    if (place && preview) {
        const cost = calculateReservationCost(place);
        preview.innerHTML = `
            <div>
                <p class="text-xs font-bold text-emerald-600 uppercase">${place.categoryLabel}</p>
                <h4 class="font-bold text-gray-900">${place.name}</h4>
                <p class="text-xs text-gray-500 mt-0.5">Horario: ${place.schedule} &bull; ${place.capacity}</p>
                ${cost.isVisitor ? `<p class="text-xs text-amber-700 font-semibold mt-1">Incluye tarifa visitante otro distrito (+20%): S/ ${cost.total.toFixed(2)}</p>` : ''}
            </div>
            <div class="text-right shrink-0">
                <span class="block text-xs text-gray-500 font-medium">Tarifa Base</span>
                <span class="inline-block bg-emerald-100 text-emerald-900 text-base font-extrabold px-3.5 py-1.5 rounded-xl border border-emerald-300">
                    S/ ${place.price.toFixed(2)} / ${place.unit}
                </span>
            </div>
        `;
    }
}

function renderTimeSlots() {
    const grid = document.getElementById('time-slots-grid');
    grid.innerHTML = TIME_SLOTS.map(slot => {
        const isSelected = slot.time === appState.booking.timeSlot;
        if (!slot.available) {
            return `
                <button type="button" disabled class="p-3 rounded-xl border border-gray-200 bg-gray-200/70 text-gray-400 text-xs sm:text-sm font-medium cursor-not-allowed text-center">
                    ${slot.time} <span class="block text-[10px]">Lleno</span>
                </button>
            `;
        }
        return `
            <button type="button" onclick="selectTimeSlot('${slot.time}')" class="p-3 rounded-xl border-2 text-xs sm:text-sm font-bold transition text-center ${isSelected ? 'border-emerald-500 bg-emerald-50 text-emerald-800' : 'border-gray-200 bg-white text-gray-700 hover:border-emerald-400'}">
                ${slot.time} <span class="block text-[10px] font-semibold text-emerald-600">Disponible</span>
            </button>
        `;
    }).join('');
}

function selectTimeSlot(time) {
    appState.booking.timeSlot = time;
    renderTimeSlots();
}

function goToBookingStep(stepNumber) {
    hideBookingValidation();

    if (stepNumber === 2) {
        appState.booking.placeId = document.getElementById('booking-place-select').value;
    }

    if (stepNumber === 3) {
        const dateVal = document.getElementById('booking-date').value;
        if (!dateVal) {
            showBookingValidation('Por favor selecciona una fecha en el calendario antes de pasar al pago.');
            return;
        }
        if (!appState.booking.timeSlot) {
            showBookingValidation('Selecciona un bloque horario disponible (en color blanco o verde).');
            return;
        }
        appState.booking.date = dateVal;
        appState.booking.guests = document.getElementById('booking-guests').value;
        renderBookingSummary();
    }

    appState.booking.step = stepNumber;

    [1, 2, 3].forEach(s => {
        document.getElementById(`booking-step-${s}`).classList.add('hidden');
    });
    document.getElementById('booking-success-screen').classList.add('hidden');
    document.getElementById(`booking-step-${stepNumber}`).classList.remove('hidden');

    const progressWidths = { 1: '0%', 2: '33%', 3: '66%', 4: '100%' };
    document.getElementById('stepper-progress-bar').style.width = progressWidths[stepNumber];

    [1, 2, 3, 4].forEach(s => {
        const circle = document.getElementById(`step-circle-${s}`);
        if (circle) {
            if (s <= stepNumber) {
                circle.classList.remove('bg-gray-200', 'text-gray-600');
                circle.classList.add('bg-emerald-500', 'text-white');
            } else {
                circle.classList.add('bg-gray-200', 'text-gray-600');
                circle.classList.remove('bg-emerald-500', 'text-white');
            }
        }
    });
}

function renderBookingSummary() {
    const place = PLACES_DATA.find(p => p.id === appState.booking.placeId);
    const cost = calculateReservationCost(place);

    const rateBadge = document.getElementById('payment-rate-badge');
    if (rateBadge) {
        rateBadge.textContent = cost.isVisitor ? 'Tarifa Visitante (+20%)' : 'Tarifa Vecino Residente';
        rateBadge.className = cost.isVisitor
            ? 'text-xs font-bold px-3 py-1 rounded-full bg-amber-100 text-amber-900'
            : 'text-xs font-bold px-3 py-1 rounded-full bg-emerald-100 text-emerald-800';
    }

    const summaryContainer = document.getElementById('booking-summary-details');
    summaryContainer.innerHTML = `
        <div class="bg-gray-50 p-3 rounded-lg">
            <span class="text-xs text-gray-500 block">Espacio / Actividad:</span>
            <strong class="text-gray-900">${place.name}</strong>
        </div>
        <div class="bg-gray-50 p-3 rounded-lg">
            <span class="text-xs text-gray-500 block">Fecha y Bloque Horario:</span>
            <strong class="text-gray-900">${appState.booking.date} &bull; ${appState.booking.timeSlot}</strong>
        </div>
        <div class="bg-gray-50 p-3 rounded-lg">
            <span class="text-xs text-gray-500 block">Asistentes:</span>
            <strong class="text-gray-900">${appState.booking.guests} persona(s)</strong>
        </div>
        <div class="bg-gray-50 p-3 rounded-lg">
            <span class="text-xs text-gray-500 block">Estado del Pago:</span>
            <strong class="text-amber-700">Pendiente de Pago Obligatorio</strong>
        </div>
    `;

    const breakdownBox = document.getElementById('booking-cost-breakdown');
    breakdownBox.innerHTML = `
        <div class="flex justify-between text-gray-700">
            <span>Tarifa base (${place.name} - 1 ${place.unit}):</span>
            <span class="font-semibold">S/ ${cost.basePrice.toFixed(2)}</span>
        </div>
        ${cost.isVisitor ? `
        <div class="flex justify-between text-amber-800">
            <span>Recargo visitante otro distrito (+20%):</span>
            <span class="font-semibold">+ S/ ${cost.surcharge.toFixed(2)}</span>
        </div>
        ` : `
        <div class="flex justify-between text-emerald-700 text-xs">
            <span>Descuento / Beneficio Vecino Residente:</span>
            <span class="font-semibold">Tarifa Preferencial Aplicada</span>
        </div>
        `}
        <div class="flex justify-between items-center pt-2 border-t border-gray-300 text-base font-extrabold text-gray-900">
            <span>TOTAL A PAGAR:</span>
            <span class="text-xl text-emerald-700">S/ ${cost.total.toFixed(2)}</span>
        </div>
    `;

    const userCheckContainer = document.getElementById('booking-user-check');
    if (!appState.currentUser) {
        userCheckContainer.innerHTML = `
            <div class="bg-amber-50 border border-amber-300 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div class="flex items-start gap-2.5 text-sm text-amber-900">
                    <i class="ph-fill ph-warning text-amber-600 text-xl shrink-0 mt-0.5"></i>
                    <div>
                        <strong>Identificación requerida:</strong> Para emitir tu Pase QR pagado necesitamos validar si eres vecino o visitante con familiar residente.
                    </div>
                </div>
                <button onclick="openAuthModal('register', appState.segment === 'visitante')" class="bg-gray-900 hover:bg-gray-800 text-white text-xs font-bold px-4 py-2.5 rounded-lg shrink-0">
                    Identificarme Ahora
                </button>
            </div>
        `;
    } else {
        const isVisitor = appState.currentUser.residency === 'visitante';
        userCheckContainer.innerHTML = `
            <div class="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex items-center gap-3 text-sm text-emerald-900">
                <i class="ph-fill ph-seal-check text-emerald-600 text-2xl shrink-0"></i>
                <div>
                    <strong>Titular verificado:</strong> ${appState.currentUser.name} (DNI: ${appState.currentUser.dni})
                    ${isVisitor ? `<span class="block text-xs text-emerald-700 mt-0.5">Permiso aprobado mediante familiar residente: <strong>${appState.currentUser.familyName}</strong> (DNI ${appState.currentUser.familyDni})</span>` : '<span class="block text-xs text-emerald-700 mt-0.5">Vecino residente verificado</span>'}
                </div>
            </div>
        `;
    }

    selectPaymentMethod(appState.booking.paymentMethod);
}

function selectPaymentMethod(method) {
    appState.booking.paymentMethod = method;
    hideBookingValidation();

    ['yape', 'tarjeta', 'ventanilla'].forEach(m => {
        const btn = document.getElementById(`pm-btn-${m}`);
        if (!btn) return;
        if (m === method) {
            btn.className = 'pm-option-btn p-3.5 rounded-xl border-2 border-emerald-500 bg-emerald-50 text-left transition shadow-sm';
        } else {
            btn.className = 'pm-option-btn p-3.5 rounded-xl border-2 border-gray-200 bg-white hover:border-emerald-400 text-left transition';
        }
    });

    const place = PLACES_DATA.find(p => p.id === appState.booking.placeId);
    const cost = calculateReservationCost(place);
    const detailsBox = document.getElementById('payment-method-details-box');
    const confirmBtnText = document.getElementById('btn-confirm-payment-text');

    if (method === 'yape') {
        confirmBtnText.textContent = `Confirmar Pago Yape/Plin (S/ ${cost.total.toFixed(2)})`;
        detailsBox.innerHTML = `
            <div class="flex flex-col sm:flex-row items-center gap-5">
                <div class="bg-white p-3 rounded-xl border border-gray-200 text-center shrink-0">
                    <svg viewBox="0 0 100 100" class="w-24 h-24 mx-auto text-gray-900" fill="currentColor">
                        <rect x="8" y="8" width="26" height="26" fill="none" stroke="currentColor" stroke-width="5"/>
                        <rect x="15" y="15" width="12" height="12"/>
                        <rect x="66" y="8" width="26" height="26" fill="none" stroke="currentColor" stroke-width="5"/>
                        <rect x="73" y="15" width="12" height="12"/>
                        <rect x="8" y="66" width="26" height="26" fill="none" stroke="currentColor" stroke-width="5"/>
                        <rect x="15" y="73" width="12" height="12"/>
                        <rect x="44" y="14" width="12" height="12"/>
                        <rect x="44" y="42" width="14" height="14" fill="#10B981"/>
                        <rect x="66" y="44" width="24" height="10"/>
                        <rect x="44" y="68" width="12" height="22"/>
                        <rect x="68" y="68" width="22" height="22"/>
                    </svg>
                    <span class="text-[11px] font-bold text-emerald-700 block mt-1">Conecta Parques Muni</span>
                </div>
                <div class="space-y-2.5 flex-1 w-full">
                    <p class="text-xs sm:text-sm text-gray-700">
                        <strong>Paso 1:</strong> Escanea el QR con <strong>Yape o Plin</strong> por <strong>S/ ${cost.total.toFixed(2)}</strong>.<br>
                        <strong>Paso 2:</strong> Ingresa el número de operación (6 a 8 dígitos) que aparece en tu comprobante:
                    </p>
                    <div>
                        <label for="yape-op-code" class="block text-xs font-bold text-gray-800 mb-1">Número de Operación Yape / Plin *</label>
                        <input type="text" id="yape-op-code" maxlength="8" placeholder="Ej. 492817" class="w-full bg-white border border-gray-300 rounded-xl px-3.5 py-2.5 text-sm font-mono focus:ring-2 focus:ring-emerald-500 focus:outline-none">
                    </div>
                </div>
            </div>
        `;
    } else if (method === 'tarjeta') {
        confirmBtnText.textContent = `Pagar S/ ${cost.total.toFixed(2)} con Tarjeta`;
        detailsBox.innerHTML = `
            <div class="space-y-3">
                <p class="text-xs text-gray-600">Ingresa los datos de tu tarjeta de débito o crédito. Conexión cifrada y segura.</p>
                <div>
                    <label for="card-number" class="block text-xs font-bold text-gray-800 mb-1">Número de Tarjeta (16 dígitos) *</label>
                    <input type="text" id="card-number" maxlength="19" placeholder="4557 8800 1234 5678" class="w-full bg-white border border-gray-300 rounded-xl px-3.5 py-2.5 text-sm font-mono focus:ring-2 focus:ring-emerald-500 focus:outline-none">
                </div>
                <div class="grid grid-cols-2 gap-3">
                    <div>
                        <label for="card-expiry" class="block text-xs font-bold text-gray-800 mb-1">Vencimiento (MM/AA) *</label>
                        <input type="text" id="card-expiry" maxlength="5" placeholder="09/29" class="w-full bg-white border border-gray-300 rounded-xl px-3.5 py-2.5 text-sm font-mono focus:ring-2 focus:ring-emerald-500 focus:outline-none">
                    </div>
                    <div>
                        <label for="card-cvv" class="block text-xs font-bold text-gray-800 mb-1">Código CVV (3 dígitos) *</label>
                        <input type="password" id="card-cvv" maxlength="4" placeholder="123" class="w-full bg-white border border-gray-300 rounded-xl px-3.5 py-2.5 text-sm font-mono focus:ring-2 focus:ring-emerald-500 focus:outline-none">
                    </div>
                </div>
            </div>
        `;
    } else if (method === 'ventanilla') {
        appState.booking.cipConfirmed = false;
        confirmBtnText.textContent = `Validar Pago y Generar Pase QR`;
        detailsBox.innerHTML = `
            <div class="space-y-3">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-white p-3.5 rounded-xl border border-gray-300">
                    <div>
                        <span class="text-xs font-bold text-gray-500 uppercase block">Código de Pago Municipal (CIP)</span>
                        <span class="font-mono text-xl font-extrabold text-gray-900">${appState.booking.cipCode}</span>
                    </div>
                    <span class="text-xs font-bold bg-amber-100 text-amber-900 px-3 py-1 rounded-full">
                        Plazo máximo: 2 horas
                    </span>
                </div>
                <p class="text-xs sm:text-sm text-gray-700">
                    Ideal si prefieres pagar en efectivo en cualquier <strong>Caja Municipal, Agente BCP/BBVA o Ventanilla del Parque</strong> indicando el código <strong>${appState.booking.cipCode}</strong> por <strong>S/ ${cost.total.toFixed(2)}</strong>.
                </p>
                <div class="flex flex-col sm:flex-row items-center justify-between gap-3 pt-1">
                    <span id="cip-status-label" class="text-xs font-bold text-amber-700 flex items-center gap-1.5">
                        <i class="ph-fill ph-clock-countdown text-base"></i> Esperando confirmación de pago en caja...
                    </span>
                    <button type="button" onclick="simulateCipPaymentConfirmation()" id="btn-simulate-cip" class="bg-gray-900 hover:bg-gray-800 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition">
                        Simular: Confirmar Pago Realizado
                    </button>
                </div>
            </div>
        `;
    }
}

function simulateCipPaymentConfirmation() {
    appState.booking.cipConfirmed = true;
    hideBookingValidation();
    const label = document.getElementById('cip-status-label');
    const btn = document.getElementById('btn-simulate-cip');
    if (label) {
        label.className = 'text-xs font-bold text-emerald-700 flex items-center gap-1.5';
        label.innerHTML = '<i class="ph-fill ph-check-circle text-base"></i> ¡Pago en ventanilla verificado en sistema!';
    }
    if (btn) {
        btn.disabled = true;
        btn.className = 'bg-emerald-100 text-emerald-800 text-xs font-bold px-4 py-2.5 rounded-xl cursor-default';
        btn.textContent = 'Pago Validado ✓';
    }
    showToast('Pago CIP verificado. Ahora haz clic en "Validar Pago y Generar Pase QR".');
}

function confirmFinalBooking() {
    if (!appState.currentUser) {
        showBookingValidation('Aún no has iniciado sesión o registrado tus datos. Haz clic en "Identificarme Ahora" en el recuadro superior.');
        return;
    }

    const method = appState.booking.paymentMethod;
    let paymentMethodLabel = '';
    let paymentReference = '';

    if (method === 'yape') {
        const opCode = (document.getElementById('yape-op-code')?.value || '').trim();
        if (!/^\d{6,8}$/.test(opCode)) {
            showBookingValidation('Falta el Número de Operación de Yape o Plin (debe tener entre 6 y 8 números) para verificar tu pago.');
            document.getElementById('yape-op-code')?.focus();
            return;
        }
        paymentMethodLabel = 'Yape / Plin';
        paymentReference = `Op. #${opCode}`;
    } else if (method === 'tarjeta') {
        const cardNum = (document.getElementById('card-number')?.value || '').replace(/\s+/g, '');
        const cardExp = (document.getElementById('card-expiry')?.value || '').trim();
        const cardCvv = (document.getElementById('card-cvv')?.value || '').trim();

        if (!/^\d{13,16}$/.test(cardNum)) {
            showBookingValidation('El número de tarjeta debe contener entre 13 y 16 dígitos numéricos.');
            document.getElementById('card-number')?.focus();
            return;
        }
        if (!/^\d{2}\/\d{2}$/.test(cardExp)) {
            showBookingValidation('Ingresa la fecha de vencimiento de la tarjeta en formato MM/AA (ejemplo: 09/29).');
            document.getElementById('card-expiry')?.focus();
            return;
        }
        if (!/^\d{3,4}$/.test(cardCvv)) {
            showBookingValidation('Ingresa el código de seguridad CVV de 3 o 4 dígitos ubicado al reverso de tu tarjeta.');
            document.getElementById('card-cvv')?.focus();
            return;
        }
        paymentMethodLabel = 'Tarjeta Débito/Crédito';
        paymentReference = `Terminada en •••• ${cardNum.slice(-4)}`;
    } else if (method === 'ventanilla') {
        if (!appState.booking.cipConfirmed) {
            showBookingValidation('El Pase QR permanece bloqueado hasta confirmar el pago del código CIP. Haz clic en "Simular: Confirmar Pago Realizado" tras abonar.');
            return;
        }
        paymentMethodLabel = 'Caja / Ventanilla Municipal';
        paymentReference = appState.booking.cipCode;
    }

    hideBookingValidation();
    const place = PLACES_DATA.find(p => p.id === appState.booking.placeId);
    const cost = calculateReservationCost(place);
    const randomCode = `CP-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const receiptCode = `REC-${Math.floor(100000 + Math.random() * 900000)}`;

    const reservationRecord = {
        qrCode: randomCode,
        receiptCode,
        holder: appState.currentUser.name,
        dni: appState.currentUser.dni,
        placeName: place.name,
        date: appState.booking.date,
        timeSlot: appState.booking.timeSlot,
        guests: appState.booking.guests,
        amountPaid: cost.total.toFixed(2),
        paymentMethod: paymentMethodLabel,
        paymentRef: paymentReference,
        isVisitor: appState.currentUser.residency === 'visitante',
        familyName: appState.currentUser.familyName || ''
    };

    appState.booking.lastReceipt = reservationRecord;
    appState.paidReservations.unshift(reservationRecord);

    document.getElementById('stepper-progress-bar').style.width = '100%';
    const circle4 = document.getElementById('step-circle-4');
    if (circle4) {
        circle4.classList.remove('bg-gray-200', 'text-gray-600');
        circle4.classList.add('bg-emerald-500', 'text-white');
    }

    document.getElementById('booking-step-3').classList.add('hidden');
    document.getElementById('booking-success-screen').classList.remove('hidden');
    document.getElementById('qr-ticket-code').textContent = randomCode;
    document.getElementById('qr-receipt-code').textContent = `Recibo Municipal: ${receiptCode}`;

    document.getElementById('qr-ticket-summary').innerHTML = `
        <div class="flex justify-between border-b border-gray-200 pb-1.5 mb-1.5">
            <span class="font-bold text-gray-900">Estado de Pago:</span>
            <span class="font-extrabold text-emerald-700">PAGADO (S/ ${reservationRecord.amountPaid})</span>
        </div>
        <p><strong>Titular:</strong> ${reservationRecord.holder} (DNI ${reservationRecord.dni})</p>
        <p><strong>Recinto:</strong> ${reservationRecord.placeName}</p>
        <p><strong>Fecha y Hora:</strong> ${reservationRecord.date} (${reservationRecord.timeSlot})</p>
        <p><strong>Método de Pago:</strong> ${reservationRecord.paymentMethod} (${reservationRecord.paymentRef})</p>
        ${reservationRecord.isVisitor ? `<p class="text-emerald-700"><strong>Permiso Familiar:</strong> Autorizado por ${reservationRecord.familyName}</p>` : ''}
    `;

    renderPaidReservationsHistory();
    showToast(`¡Pago de S/ ${reservationRecord.amountPaid} confirmado! Tu Pase QR está listo.`);
}

function renderPaidReservationsHistory() {
    const container = document.getElementById('my-reservations-history');
    const list = document.getElementById('reservations-history-list');
    const badge = document.getElementById('reservations-count-badge');

    if (!appState.paidReservations.length) {
        container.classList.add('hidden');
        return;
    }

    container.classList.remove('hidden');
    badge.textContent = `${appState.paidReservations.length} pagada(s)`;

    list.innerHTML = appState.paidReservations.map(res => `
        <div class="bg-white rounded-xl p-4 border border-gray-200 flex flex-col justify-between gap-2 shadow-sm">
            <div class="flex items-start justify-between gap-2">
                <div>
                    <span class="inline-block text-[10px] font-extrabold uppercase bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                        PAGADO &bull; S/ ${res.amountPaid}
                    </span>
                    <h5 class="font-bold text-sm text-gray-900 mt-1">${res.placeName}</h5>
                </div>
                <span class="font-mono text-xs font-bold text-gray-700 bg-gray-100 px-2 py-1 rounded-md">${res.qrCode}</span>
            </div>
            <p class="text-xs text-gray-600">${res.date} &bull; ${res.timeSlot} &bull; ${res.paymentMethod}</p>
            <div class="flex justify-between items-center pt-2 border-t border-gray-100 text-xs">
                <span class="text-gray-500">Recibo: ${res.receiptCode}</span>
                <button onclick="downloadSimulatedReceipt('${res.qrCode}')" class="font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1">
                    <i class="ph-bold ph-file-text"></i> Comprobante
                </button>
            </div>
        </div>
    `).join('');
}

function downloadSimulatedReceipt(qrCode = null) {
    const res = qrCode
        ? appState.paidReservations.find(r => r.qrCode === qrCode)
        : appState.booking.lastReceipt;

    if (!res) return;

    const receiptText = [
        '==========================================',
        '   MUNICIPALIDAD - PROYECTO CONECTA PARQUES',
        '       COMPROBANTE OFICIAL DE RESERVA',
        '==========================================',
        `Estado:         PAGADO`,
        `Código Pase QR: ${res.qrCode}`,
        `Recibo Muni:    ${res.receiptCode}`,
        `Titular:        ${res.holder} (DNI: ${res.dni})`,
        `Espacio:        ${res.placeName}`,
        `Fecha y Hora:   ${res.date} | ${res.timeSlot}`,
        `Monto Pagado:   S/ ${res.amountPaid}`,
        `Método de Pago: ${res.paymentMethod} (${res.paymentRef})`,
        '==========================================',
        'Presente este comprobante o su QR al ingresar.'
    ].join('\n');

    const blob = new Blob([receiptText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Comprobante_${res.qrCode}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    showToast(`Comprobante ${res.receiptCode} descargado.`);
}

function resetBookingWizard() {
    goToBookingStep(1);
}

function showBookingValidation(msg) {
    const box = document.getElementById('booking-validation-alert');
    document.getElementById('booking-validation-msg').textContent = msg;
    box.classList.remove('hidden');
}

function hideBookingValidation() {
    document.getElementById('booking-validation-alert').classList.add('hidden');
}

// 7. RUTINAS AVANZADAS Y CRONÓMETRO INTERACTIVO
function filterRoutines(level) {
    document.querySelectorAll('.routine-filter-btn').forEach(btn => {
        if (btn.textContent.trim() === level || (level === 'todos' && btn.textContent.trim() === 'Todos')) {
            btn.classList.remove('bg-white', 'text-gray-700', 'border-gray-300');
            btn.classList.add('bg-emerald-500', 'text-white');
        } else {
            btn.classList.add('bg-white', 'text-gray-700', 'border-gray-300');
            btn.classList.remove('bg-emerald-500', 'text-white');
        }
    });
    renderRoutines(level);
}

function renderRoutines(level) {
    const filtered = level === 'todos' 
        ? ROUTINES_DATA 
        : ROUTINES_DATA.filter(r => r.level === level);

    const grid = document.getElementById('routines-grid');
    grid.innerHTML = filtered.map(routine => `
        <div class="adaptive-card bg-white rounded-2xl p-5 border border-gray-200 shadow-sm flex flex-col justify-between space-y-4 hover:border-emerald-500 transition">
            <div class="space-y-2">
                <div class="flex items-center justify-between">
                    <span class="text-xs font-bold px-2.5 py-1 rounded-full ${routine.level === 'Avanzado' ? 'bg-gray-900 text-white' : 'bg-emerald-100 text-emerald-800'}">
                        Nivel ${routine.level}
                    </span>
                    <span class="text-xs font-semibold text-gray-500 flex items-center gap-1">
                        <i class="ph-bold ph-clock"></i> ${routine.duration}
                    </span>
                </div>
                <h3 class="font-extrabold text-lg text-gray-900">${routine.title}</h3>
                <p class="text-xs text-emerald-700 font-medium flex items-center gap-1">
                    <i class="ph-fill ph-map-pin"></i> ${routine.place}
                </p>
                <p class="text-sm text-gray-600">${routine.description}</p>
            </div>

            <div class="pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
                <span class="text-xs text-gray-500">${routine.exercises.length} estaciones</span>
                <button onclick="selectRoutineForTimer('${routine.id}')" class="bg-emerald-500 hover:bg-emerald-600 text-white text-xs sm:text-sm font-bold px-4 py-2 rounded-xl transition flex items-center gap-1.5">
                    <i class="ph-fill ph-play-circle text-base"></i> Cargar en Cronómetro
                </button>
            </div>
        </div>
    `).join('');
}

function selectRoutineForTimer(routineId) {
    const routine = ROUTINES_DATA.find(r => r.id === routineId);
    if (routine) {
        loadRoutineIntoTimer(routine);
        showToast(`Rutina "${routine.title}" cargada en el cronómetro.`);

        // En celulares, desplazar suavemente hacia el cronómetro para iniciar de inmediato
        if (window.innerWidth < 1024) {
            const timerBox = document.getElementById('timer-display');
            if (timerBox) {
                timerBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }
    }
}

function loadRoutineIntoTimer(routine) {
    pauseTimer();
    appState.timer.routine = routine;
    appState.timer.exerciseIndex = 0;
    appState.timer.secondsLeft = routine.exercises[0].seconds;

    document.getElementById('timer-routine-title').textContent = routine.title;
    document.getElementById('timer-routine-place').innerHTML = `<i class="ph-fill ph-map-pin text-emerald-600"></i> ${routine.place}`;
    document.getElementById('timer-level-badge').textContent = routine.level;
    updateTimerUI();
}

function updateTimerUI() {
    const { routine, exerciseIndex, secondsLeft } = appState.timer;
    const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
    const secs = String(secondsLeft % 60).padStart(2, '0');
    document.getElementById('timer-display').textContent = `${mins}:${secs}`;

    const currentEx = routine.exercises[exerciseIndex];
    document.getElementById('timer-exercise-name').textContent = `Estación ${exerciseIndex + 1}/${routine.exercises.length}: ${currentEx.name}`;

    const list = document.getElementById('timer-exercises-list');
    list.innerHTML = routine.exercises.map((ex, idx) => `
        <li class="flex justify-between items-center p-2 rounded-lg ${idx === exerciseIndex ? 'bg-emerald-50 text-emerald-900 font-bold border border-emerald-200' : 'text-gray-600'}">
            <span>${idx + 1}. ${ex.name}</span>
            <span class="text-xs font-mono">${ex.seconds}s</span>
        </li>
    `).join('');
}

function startTimer() {
    if (appState.timer.isRunning) return;
    appState.timer.isRunning = true;
    appState.timer.intervalId = setInterval(() => {
        if (appState.timer.secondsLeft > 0) {
            appState.timer.secondsLeft--;
            updateTimerUI();
        } else {
            const nextIdx = appState.timer.exerciseIndex + 1;
            if (nextIdx < appState.timer.routine.exercises.length) {
                appState.timer.exerciseIndex = nextIdx;
                appState.timer.secondsLeft = appState.timer.routine.exercises[nextIdx].seconds;
                updateTimerUI();
                showToast(`¡Cambio! Siguiente: ${appState.timer.routine.exercises[nextIdx].name}`);
            } else {
                pauseTimer();
                showToast('¡Felicidades! Completaste toda la rutina deportiva.');
            }
        }
    }, 1000);
}

function pauseTimer() {
    appState.timer.isRunning = false;
    if (appState.timer.intervalId) {
        clearInterval(appState.timer.intervalId);
        appState.timer.intervalId = null;
    }
}

function resetTimer() {
    loadRoutineIntoTimer(appState.timer.routine);
}

function saveCurrentRoutine() {
    if (!appState.currentUser) {
        openAuthModal('register');
        showAuthFeedback('error', 'Inicia sesión o regístrate', 'Crea tu cuenta rápida para guardar rutinas personalizadas en tu perfil.');
        return;
    }
    showToast(`Rutina "${appState.timer.routine.title}" guardada en el perfil de ${appState.currentUser.name}.`);
}

// 8. REGISTRO E INICIO DE SESIÓN DIDÁCTICO CON VALIDACIÓN CLARA
function openAuthModal(tab = 'register', forceVisitor = false) {
    document.getElementById('auth-modal').classList.remove('hidden');
    switchAuthTab(tab);
    hideAuthFeedback();

    if (forceVisitor && tab === 'register') {
        document.getElementById('radio-visitante').checked = true;
        toggleVisitorFields(true);
    }
}

function closeAuthModal() {
    document.getElementById('auth-modal').classList.add('hidden');
}

function switchAuthTab(tab) {
    hideAuthFeedback();
    const regForm = document.getElementById('form-register');
    const logForm = document.getElementById('form-login');
    const tabReg = document.getElementById('tab-register');
    const tabLog = document.getElementById('tab-login');

    if (tab === 'register') {
        regForm.classList.remove('hidden');
        logForm.classList.add('hidden');
        tabReg.className = 'py-3 font-bold text-sm border-b-2 border-emerald-500 text-emerald-700 bg-white';
        tabLog.className = 'py-3 font-semibold text-sm text-gray-600 hover:text-gray-900';
    } else {
        regForm.classList.add('hidden');
        logForm.classList.remove('hidden');
        tabLog.className = 'py-3 font-bold text-sm border-b-2 border-emerald-500 text-emerald-700 bg-white';
        tabReg.className = 'py-3 font-semibold text-sm text-gray-600 hover:text-gray-900';
    }
}

function toggleVisitorFields(isVisitor) {
    const box = document.getElementById('visitor-family-fields');
    if (isVisitor) {
        box.classList.remove('hidden');
    } else {
        box.classList.add('hidden');
    }
}

function showAuthFeedback(type, title, text) {
    const box = document.getElementById('auth-feedback-box');
    const icon = document.getElementById('auth-feedback-icon');
    document.getElementById('auth-feedback-title').textContent = title;
    document.getElementById('auth-feedback-text').textContent = text;

    box.classList.remove('hidden', 'bg-red-50', 'border-red-300', 'text-red-900', 'bg-emerald-50', 'border-emerald-300', 'text-emerald-900');

    if (type === 'error') {
        box.classList.add('bg-red-50', 'border-red-300', 'text-red-900');
        icon.className = 'ph-fill ph-warning-circle text-red-600 text-xl shrink-0 mt-0.5';
    } else {
        box.classList.add('bg-emerald-50', 'border-emerald-300', 'text-emerald-900');
        icon.className = 'ph-fill ph-check-circle text-emerald-600 text-xl shrink-0 mt-0.5';
    }
}

function hideAuthFeedback() {
    document.getElementById('auth-feedback-box').classList.add('hidden');
}

function handleRegisterSubmit(e) {
    e.preventDefault();
    const residency = document.querySelector('input[name="residency"]:checked').value;
    const name = document.getElementById('reg-name').value.trim();
    const dni = document.getElementById('reg-dni').value.trim();
    const skill = document.getElementById('reg-skill').value;
    const famDni = document.getElementById('fam-dni').value.trim();
    const famName = document.getElementById('fam-name').value.trim();

    if (!name || name.length < 3) {
        showAuthFeedback('error', 'Falta tu Nombre Completo', 'Por favor escribe tu nombre y apellido en el primer recuadro para poder identificarte.');
        document.getElementById('reg-name').focus();
        return;
    }
    if (!/^\d{8}$/.test(dni)) {
        showAuthFeedback('error', 'DNI Incompleto o Incorrecto', 'Tu número de DNI debe tener exactamente 8 números (sin letras ni espacios).');
        document.getElementById('reg-dni').focus();
        return;
    }
    if (residency === 'visitante') {
        if (!/^\d{8}$/.test(famDni)) {
            showAuthFeedback('error', 'Falta el DNI del Familiar Residente', 'Como vienes de otro distrito, ingresa los 8 dígitos del DNI de tu familiar que vive en el distrito para conceder el permiso.');
            document.getElementById('fam-dni').focus();
            return;
        }
        if (!famName || famName.length < 3) {
            showAuthFeedback('error', 'Falta el Nombre del Familiar Residente', 'Escribe el nombre completo de tu familiar residente para validar tu autorización de ingreso.');
            document.getElementById('fam-name').focus();
            return;
        }
    }

    appState.currentUser = {
        name,
        dni,
        residency,
        familyDni: famDni,
        familyName: famName
    };

    if (residency === 'visitante') {
        setSegment('visitante');
    } else {
        setSegment(skill);
    }

    updateUIForLoggedInUser();
    showAuthFeedback(
        'success',
        '¡Registro Completado con Éxito!',
        residency === 'visitante'
            ? `Bienvenido/a ${name}. Tu permiso de visitante ha sido aprobado mediante tu familiar ${famName}.`
            : `Bienvenido/a ${name}. Ya puedes reservar cualquier parque o cancha del distrito.`
    );

    setTimeout(() => {
        closeAuthModal();
        if (appState.booking.step === 3) renderBookingSummary();
    }, 1600);
}

function handleLoginSubmit(e) {
    e.preventDefault();
    const dni = document.getElementById('login-dni').value.trim();
    if (!/^\d{8}$/.test(dni)) {
        showAuthFeedback('error', 'Falta tu DNI de 8 dígitos', 'Por favor ingresa los 8 números de tu DNI para iniciar sesión.');
        document.getElementById('login-dni').focus();
        return;
    }

    appState.currentUser = {
        name: 'Vecino Registrado',
        dni: dni,
        residency: 'vecino',
        familyDni: '',
        familyName: ''
    };

    updateUIForLoggedInUser();
    showAuthFeedback('success', '¡Sesión Iniciada Correctamente!', `Has ingresado con el DNI ${dni}. Redirigiendo a tu panel...`);

    setTimeout(() => {
        closeAuthModal();
        if (appState.booking.step === 3) renderBookingSummary();
    }, 1300);
}

function updateUIForLoggedInUser() {
    const user = appState.currentUser;
    if (!user) return;

    const headerControls = document.getElementById('auth-header-controls');
    headerControls.innerHTML = `
        <div class="flex items-center gap-2 bg-gray-100 border border-gray-200 px-3 py-1.5 rounded-xl">
            <div class="w-7 h-7 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold text-xs">
                ${user.name.charAt(0).toUpperCase()}
            </div>
            <div class="text-left">
                <span class="text-xs font-bold text-gray-900 block leading-tight">${user.name.split(' ')[0]}</span>
                <span class="text-[10px] text-emerald-700 font-semibold block">${user.residency === 'visitante' ? 'Permiso Familiar' : 'Vecino Activo'}</span>
            </div>
        </div>
    `;

    const heroStatus = document.getElementById('hero-user-status');
    heroStatus.innerHTML = `
        <div class="flex items-center justify-between">
            <div class="flex items-center gap-3">
                <div class="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-extrabold text-lg">
                    ${user.name.charAt(0).toUpperCase()}
                </div>
                <div>
                    <h3 class="font-bold text-gray-900">${user.name}</h3>
                    <p class="text-xs text-gray-500">DNI: ${user.dni} &bull; ${user.residency === 'visitante' ? 'Visitante Autorizado' : 'Vecino del Distrito'}</p>
                </div>
            </div>
            <span class="bg-emerald-500 text-white text-xs font-bold px-2.5 py-1 rounded-full">Activo</span>
        </div>
        ${user.residency === 'visitante' ? `
            <div class="bg-emerald-50 border border-emerald-200 rounded-lg p-2.5 text-xs text-emerald-900">
                <i class="ph-fill ph-shield-check text-emerald-600"></i> Autorizado por familiar residente: <strong>${user.familyName}</strong>
            </div>
        ` : ''}
    `;
}

// 9. MANUAL DE INTERACCIÓN AL USUARIO (MODAL POR SEGMENTO)
const MANUAL_GUIDES = {
    facil: {
        title: 'Guía Visual para Vecinos (Modo Fácil)',
        subtitle: 'Diseñada con letras grandes y pasos sencillos, sin complicaciones.',
        steps: [
            { icon: 'ph-hand-pointing', title: '1. Activa el Modo Fácil arriba', desc: 'En la barra gris superior haz clic en "1. Vecino (Modo Fácil)". Todos los botones crecerán automáticamente.' },
            { icon: 'ph-user-plus', title: '2. Regístrate solo con tu Nombre y DNI', desc: 'No necesitas correos complejos ni contraseñas difíciles. Solo ingresa tu nombre y los 8 números de tu DNI.' },
            { icon: 'ph-calendar-check', title: '3. Reserva y Paga en 3 clics', desc: 'Elige tu parque o taller (ej. Tai Chi), selecciona el día, realiza tu pago y muestra el código QR al llegar.' }
        ]
    },
    tech: {
        title: 'Guía Rápida para Usuarios Avanzados (Modo Tech)',
        subtitle: 'Aprovecha filtros instantáneos, rutinas de entrenamiento y pases QR.',
        steps: [
            { icon: 'ph-funnel', title: '1. Filtra el Mapa Interactivo', desc: 'Usa los filtros por categoría (Espacios Deportivos, Parques Zonales) para ver disponibilidad y tarifas en tiempo real.' },
            { icon: 'ph-barbell', title: '2. Rutinas con Cronómetro Integrado', desc: 'En la sección de Rutinas Avanzadas puedes cargar circuitos de Calistenia o HIIT directamente al temporizador en vivo.' },
            { icon: 'ph-qr-code', title: '3. Reserva Express con Pago Digital', desc: 'Selecciona cualquier bloque horario disponible, abona con Yape/Plin o Tarjeta y descarga tu comprobante.' }
        ]
    },
    visitante: {
        title: 'Guía para Visitantes de Otros Distritos',
        subtitle: '¿Cómo obtener permiso mediante un familiar que vive en el distrito?',
        steps: [
            { icon: 'ph-identification-card', title: '1. Selecciona "Soy de otro distrito"', desc: 'Al presionar "Registrarse", marca la opción "Soy de otro distrito" en el formulario.' },
            { icon: 'ph-users', title: '2. Vincula a tu Familiar Residente', desc: 'Se desplegarán dos campos adicionales: ingresa el DNI (8 dígitos) y el nombre completo de tu familiar vecino.' },
            { icon: 'ph-seal-check', title: '3. Permiso Concedido Automáticamente', desc: 'Con el vínculo familiar validado, podrás reservar canchas, parques y actividades municipales con tarifa visitante (+20%).' }
        ]
    }
};

function openManualModal(defaultSegment = null) {
    document.getElementById('manual-modal').classList.remove('hidden');
    switchManualTab(defaultSegment || appState.segment);
}

function closeManualModal() {
    document.getElementById('manual-modal').classList.add('hidden');
}

function switchManualTab(segKey) {
    document.querySelectorAll('.manual-tab-btn').forEach(btn => {
        btn.className = 'manual-tab-btn px-4 py-2 rounded-t-xl font-semibold text-xs sm:text-sm text-gray-600 hover:text-gray-900';
    });
    const activeTab = document.getElementById(`man-tab-${segKey}`);
    if (activeTab) {
        activeTab.className = 'manual-tab-btn px-4 py-2 rounded-t-xl font-bold text-xs sm:text-sm bg-white border-t border-x border-gray-200 text-emerald-700';
    }

    const guide = MANUAL_GUIDES[segKey] || MANUAL_GUIDES.tech;
    const body = document.getElementById('manual-content-body');
    body.innerHTML = `
        <div>
            <h4 class="text-lg font-extrabold text-gray-900">${guide.title}</h4>
            <p class="text-sm text-gray-600 mt-0.5">${guide.subtitle}</p>
        </div>
        <div class="space-y-3">
            ${guide.steps.map(s => `
                <div class="bg-gray-50 border border-gray-200 rounded-xl p-4 flex items-start gap-3.5">
                    <div class="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                        <i class="ph-bold ${s.icon} text-xl"></i>
                    </div>
                    <div>
                        <h5 class="font-bold text-sm text-gray-900">${s.title}</h5>
                        <p class="text-xs sm:text-sm text-gray-600 mt-0.5">${s.desc}</p>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

// 10. MODAL DE ATENCIÓN CIUDADANA DEL PIE DE PÁGINA Y NOTIFICACIONES
function openFooterServiceModal(tabKey = 'soporte') {
    document.getElementById('footer-service-modal').classList.remove('hidden');
    switchFooterServiceTab(tabKey);
}

function closeFooterServiceModal() {
    document.getElementById('footer-service-modal').classList.add('hidden');
}

function switchFooterServiceTab(tabKey) {
    ['soporte', 'contacto', 'reportes', 'terminos'].forEach(t => {
        const btn = document.getElementById(`f-tab-${t}`);
        if (!btn) return;
        if (t === tabKey) {
            btn.className = 'py-2.5 border-b-2 border-emerald-500 text-emerald-700 bg-white';
        } else {
            btn.className = 'py-2.5 text-gray-600 hover:text-gray-900';
        }
    });

    const titleEl = document.getElementById('footer-modal-title');
    const iconEl = document.getElementById('footer-modal-icon');
    const bodyEl = document.getElementById('footer-modal-body');

    if (tabKey === 'soporte') {
        titleEl.textContent = 'Soporte Técnico Vecinal';
        iconEl.className = 'ph-bold ph-headset text-xl';
        bodyEl.innerHTML = `
            <div class="space-y-4 text-sm text-gray-700">
                <p>¿Tienes problemas con tu registro, el pago o la lectura de tu Pase QR? Nuestro equipo municipal te asiste de inmediato:</p>
                <div class="bg-gray-50 border border-gray-200 rounded-xl p-4 space-y-2">
                    <p><strong>Mesa de Ayuda Telefónica:</strong> (01) 610-4500 Anexo 204</p>
                    <p><strong>WhatsApp Vecinal:</strong> +51 987 654 321</p>
                    <p><strong>Horario de Atención:</strong> Lunes a Domingo de 07:00 AM a 09:00 PM</p>
                </div>
                <button onclick="closeFooterServiceModal(); openManualModal();" class="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-2.5 rounded-xl transition">
                    Abrir Manual Paso a Paso
                </button>
            </div>
        `;
    } else if (tabKey === 'contacto') {
        titleEl.textContent = 'Contacto Municipal';
        iconEl.className = 'ph-bold ph-phone-call text-xl';
        bodyEl.innerHTML = `
            <form onsubmit="event.preventDefault(); closeFooterServiceModal(); showToast('Mensaje enviado a la Gerencia de Parques y Deportes.');" class="space-y-3 text-sm">
                <p class="text-gray-600">Envía tus consultas o sugerencias sobre talleres y recintos deportivos:</p>
                <div>
                    <label class="block text-xs font-bold text-gray-700 mb-1">Tu Nombre *</label>
                    <input type="text" required placeholder="Nombre completo" class="w-full border border-gray-300 rounded-xl px-3.5 py-2 focus:ring-2 focus:ring-emerald-500 focus:outline-none">
                </div>
                <div>
                    <label class="block text-xs font-bold text-gray-700 mb-1">Consulta *</label>
                    <textarea rows="3" required placeholder="Escribe tu consulta aquí..." class="w-full border border-gray-300 rounded-xl px-3.5 py-2 focus:ring-2 focus:ring-emerald-500 focus:outline-none"></textarea>
                </div>
                <button type="submit" class="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-2.5 rounded-xl transition">
                    Enviar Consulta
                </button>
            </form>
        `;
    } else if (tabKey === 'reportes') {
        titleEl.textContent = 'Reportes Vecinales e Incidencias';
        iconEl.className = 'ph-bold ph-warning-octagon text-xl';
        bodyEl.innerHTML = `
            <form onsubmit="event.preventDefault(); closeFooterServiceModal(); showToast('Reporte vecinal registrado con código #INC-2026.');" class="space-y-3 text-sm">
                <p class="text-gray-600">Reporta luminarias malogradas, mantenimiento de áreas verdes o estado de canchas:</p>
                <div>
                    <label class="block text-xs font-bold text-gray-700 mb-1">Parque o Recinto *</label>
                    <select class="w-full border border-gray-300 rounded-xl px-3.5 py-2 bg-white focus:ring-2 focus:ring-emerald-500 focus:outline-none">
                        ${PLACES_DATA.map(p => `<option value="${p.id}">${p.name}</option>`).join('')}
                    </select>
                </div>
                <div>
                    <label class="block text-xs font-bold text-gray-700 mb-1">Detalle de la Incidencia *</label>
                    <textarea rows="3" required placeholder="Describe brevemente lo ocurrido..." class="w-full border border-gray-300 rounded-xl px-3.5 py-2 focus:ring-2 focus:ring-emerald-500 focus:outline-none"></textarea>
                </div>
                <button type="submit" class="w-full bg-gray-900 hover:bg-gray-800 text-white font-bold py-2.5 rounded-xl transition">
                    Registrar Reporte Ciudadano
                </button>
            </form>
        `;
    } else if (tabKey === 'terminos') {
        titleEl.textContent = 'Términos de Uso y Privacidad';
        iconEl.className = 'ph-bold ph-shield-check text-xl';
        bodyEl.innerHTML = `
            <div class="space-y-3 text-xs sm:text-sm text-gray-600 leading-relaxed">
                <p><strong>1. Protección de Datos Personales:</strong> Los datos recopilados (DNI y nombres) se utilizan exclusivamente para el control de acceso y reservas municipales conforme a la Ley N° 29733.</p>
                <p><strong>2. Tarifas y Pagos:</strong> Las tarifas diferenciadas garantizan el mantenimiento sostenible de los espacios deportivos y áreas verdes del distrito.</p>
                <p><strong>3. Permisos de Visitantes:</strong> Los visitantes de otros distritos deben contar con el respaldo de un vecino residente activo.</p>
            </div>
        `;
    }
}

let toastTimeout = null;
function showToast(message) {
    const toast = document.getElementById('toast-notification');
    const msgEl = document.getElementById('toast-message');
    if (!toast || !msgEl) return;

    msgEl.textContent = message;
    toast.classList.remove('hidden');

    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        toast.classList.add('hidden');
    }, 4000);
}