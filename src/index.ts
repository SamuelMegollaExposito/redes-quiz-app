// --- 1. DEFINICIÓN DE INTERFACES ---
interface PreguntaSuelta {
    id: number;
    texto: string;
    respuesta: boolean;
    explicacion: string;
    tipo: 'original' | 'ia';
}

interface SubPregunta {
    texto: string;
    respuesta: boolean;
    explicacion: string;
}

interface Bloque {
    id: string;
    titulo: string;
    subpreguntas: SubPregunta[];
}

interface TestOficial {
    id: string;
    nombre: string;
    apartados: Bloque[];
}

// --- 2. ESTADO GLOBAL ---
let preguntasOriginales: PreguntaSuelta[] = [];
let preguntasIA: PreguntaSuelta[] = [];
let testOficiales: TestOficial[] = [];

let seleccionSueltas: PreguntaSuelta[] = [];
let seleccionBloques: Bloque[] = [];

let indiceActual = 0;
let aciertosGlobales = 0;
let respuestasBloqueUsuario: (boolean | null)[] = [];

const appDiv = document.getElementById('app') as HTMLDivElement;
const WATERMARK = `<p class="text-[10px] text-gray-300 mt-8 italic text-left">Hecho por Samuel Megolla Expósito</p>`;

// Función global para salir del test
(window as any).confirmarSalida = () => {
    if (confirm("¿Estás seguro de que quieres salir del test? Se perderá el progreso actual.")) {
        mostrarMenuPrincipal();
    }
};

// --- 3. CARGA DE DATOS ---
async function iniciarApp() {
    try {
        const [resO, resIA, resT1, resT2, resT3] = await Promise.all([
            fetch('preguntas.json'),
            fetch('preguntas_ia.json'),
            fetch('test_oficial_1.json'),
            fetch('test_oficial_2.json'),
            fetch('test_oficial_3.json')
        ]);

        preguntasOriginales = await resO.json();
        preguntasIA = await resIA.json();
        testOficiales = [await resT1.json(), await resT2.json(), await resT3.json()];

        mostrarMenuPrincipal();
    } catch (error) {
        appDiv.innerHTML = `<div class="p-8 bg-white rounded-xl shadow-lg text-center">
            <h1 class="text-red-500 font-bold">Error crítico al cargar archivos JSON</h1>
            <p class="text-xs text-gray-500 mt-2">Verifica que todos los archivos .json estén en la carpeta /public</p>
        </div>`;
    }
}

// --- 4. MENÚ PRINCIPAL ---
function mostrarMenuPrincipal() {
    appDiv.innerHTML = `
        <div class="bg-white p-8 rounded-2xl shadow-xl w-full max-w-lg animate-in fade-in zoom-in duration-300">
            <h1 class="text-3xl font-black mb-2 text-center text-blue-800 tracking-tighter uppercase">ULL REDES QUIZ</h1>
            <p class="text-center text-gray-400 text-xs mb-8 font-bold italic">intenta no suspender anda</p>
            
            <div class="space-y-6">
                <div class="p-4 bg-slate-50 rounded-xl border border-slate-100">
                    <h2 class="text-xs font-black text-slate-400 mb-3 uppercase tracking-widest">Modo Práctica (Sueltas)</h2>
                    <select id="select-modo" class="w-full p-3 rounded-lg border-2 border-white bg-white shadow-sm mb-3 outline-none focus:ring-2 focus:ring-blue-500 text-sm">
                        <option value="mixto">Mezcla (Original + IA)</option>
                        <option value="original">Solo Originales</option>
                        <option value="ia">Solo IA</option>
                    </select>
                    <input type="number" id="cantidad" value="10" min="1" max="100" class="w-full p-3 rounded-lg border-2 border-white shadow-sm mb-3 outline-none text-sm">
                    <button id="btn-practica" class="w-full bg-blue-600 text-white py-3 rounded-lg font-black hover:bg-blue-700 transition shadow-md">EMPEZAR PRÁCTICA</button>
                </div>

                <div class="p-4 bg-purple-50 rounded-xl border border-purple-100">
                    <h2 class="text-xs font-black text-purple-400 mb-3 uppercase tracking-widest">Exámenes Oficiales (Bloques)</h2>
                    <div class="grid grid-cols-1 gap-2">
                        ${testOficiales.map((t, i) => `
                            <button onclick="cargarTestOficial(${i})" class="w-full bg-white text-purple-700 border-2 border-purple-200 py-3 rounded-lg font-bold hover:bg-purple-600 hover:text-white transition text-sm shadow-sm">
                                ${t.nombre}
                            </button>
                        `).join('')}
                    </div>
                </div>
            </div>
            ${WATERMARK}
        </div>
    `;

    document.getElementById('btn-practica')?.addEventListener('click', () => {
        const modo = (document.getElementById('select-modo') as HTMLSelectElement).value;
        const cant = parseInt((document.getElementById('cantidad') as HTMLInputElement).value);
        iniciarModoPráctica(modo, cant);
    });
}

// --- 5. LÓGICA MODO PRÁCTICA (SUELTAS) ---
function iniciarModoPráctica(modo: string, cant: number) {
    let pool: PreguntaSuelta[] = [];
    if (modo === 'original') pool = [...preguntasOriginales];
    else if (modo === 'ia') pool = [...preguntasIA];
    else pool = [...preguntasOriginales, ...preguntasIA];

    seleccionSueltas = pool.sort(() => 0.5 - Math.random()).slice(0, cant);
    indiceActual = 0;
    aciertosGlobales = 0;
    renderPreguntaSuelta();
}

function renderPreguntaSuelta() {
    const p = seleccionSueltas[indiceActual];
    const badge = p.tipo === 'original' ? 'bg-blue-100 text-blue-600' : 'bg-green-100 text-green-600';
    
    appDiv.innerHTML = `
        <div id="card" class="bg-white p-8 rounded-2xl shadow-xl w-full max-w-2xl text-center border-2 border-transparent transition-all relative animate-in fade-in slide-in-from-right-4">
            <div class="flex justify-between items-center mb-6">
                <div class="flex items-center gap-4">
                    <span class="text-xs font-bold text-gray-300 uppercase">${indiceActual + 1} / ${seleccionSueltas.length}</span>
                    <button onclick="confirmarSalida()" class="text-[10px] font-black text-gray-300 hover:text-red-500 transition border border-gray-100 px-2 py-1 rounded hover:border-red-100">SALIR</button>
                </div>
            </div>
            <h2 class="text-xl font-bold text-slate-800 mb-10 leading-tight">${p.texto}</h2>
            <div id="controles" class="flex gap-4">
                <button onclick="responderSuelta(true)" class="flex-1 bg-green-500 text-white py-4 rounded-xl font-black hover:bg-green-600 transition shadow-lg">VERDADERO</button>
                <button onclick="responderSuelta(false)" class="flex-1 bg-red-500 text-white py-4 rounded-xl font-black hover:bg-red-600 transition shadow-lg">FALSO</button>
            </div>
            <div id="feedback" class="hidden mt-6 text-left p-5 rounded-xl border animate-in zoom-in duration-300">
                <p id="f-status" class="font-black text-lg mb-2"></p>
                <p id="f-text" class="text-sm text-gray-600 italic leading-relaxed"></p>
                <button id="btn-next" class="w-full mt-6 bg-slate-800 text-white py-3 rounded-lg font-bold hover:bg-black transition shadow-md">SIGUIENTE</button>
            </div>
            ${WATERMARK}
        </div>
    `;
}

(window as any).responderSuelta = (eleccion: boolean) => {
    const p = seleccionSueltas[indiceActual];
    const esCorrecta = eleccion === p.respuesta;
    if (esCorrecta) aciertosGlobales++;

    const card = document.getElementById('card');
    const controles = document.getElementById('controles');
    const feedback = document.getElementById('feedback');
    const fStatus = document.getElementById('f-status');
    const fText = document.getElementById('f-text');
    const btnNext = document.getElementById('btn-next');

    controles?.classList.add('hidden');
    feedback?.classList.remove('hidden');

    if (esCorrecta) {
        card?.classList.add('ring-4', 'ring-green-400', 'bg-green-50');
        fStatus!.innerHTML = "¡CORRECTO EPSTEIN!";
        fStatus!.className = "font-black text-lg mb-2 text-green-700";
    } else {
        card?.classList.add('ring-4', 'ring-red-400', 'bg-red-50');
        fStatus!.innerHTML = "FALLASTE";
        fStatus!.className = "font-black text-lg mb-2 text-red-700";
    }
    fText!.innerHTML = `<strong>Respuesta correcta: ${p.respuesta ? 'Verdadero' : 'Falso'}.</strong><br>${p.explicacion}`;

    btnNext?.addEventListener('click', () => {
        if (indiceActual + 1 < seleccionSueltas.length) {
            indiceActual++;
            renderPreguntaSuelta();
        } else {
            mostrarResultadosFinales(aciertosGlobales, seleccionSueltas.length);
        }
    });
};

// --- 6. LÓGICA MODO TEST OFICIAL (BLOQUES) ---
(window as any).cargarTestOficial = (idx: number) => {
    const test = testOficiales[idx];
    seleccionBloques = [...test.apartados];
    indiceActual = 0;
    aciertosGlobales = 0;
    renderBloqueOficial();
};

function renderBloqueOficial() {
    const b = seleccionBloques[indiceActual];
    respuestasBloqueUsuario = b.subpreguntas.map(() => null);

    appDiv.innerHTML = `
        <div class="bg-white p-8 rounded-2xl shadow-xl w-full max-w-4xl animate-in fade-in slide-in-from-bottom-4 duration-500 relative">
            <div class="flex justify-between items-center mb-6 border-b pb-4">
                <span class="text-[10px] font-black bg-purple-100 text-purple-700 px-3 py-1 rounded-full uppercase tracking-widest">Test Oficial</span>
                <div class="flex items-center gap-4">
                    <span class="text-xs font-bold text-gray-400 uppercase">Apartado ${indiceActual + 1} / ${seleccionBloques.length}</span>
                    <button onclick="confirmarSalida()" class="text-[10px] font-black text-gray-300 hover:text-red-500 transition border border-gray-100 px-2 py-1 rounded hover:border-red-100">SALIR</button>
                </div>
            </div>
            <h2 class="text-lg font-black text-gray-800 mb-8 bg-slate-50 p-4 rounded-xl border-l-4 border-purple-600">${b.titulo}</h2>

            <div class="space-y-8">
                ${b.subpreguntas.map((sub, i) => `
                    <div class="border-b border-slate-50 pb-6">
                        <p class="text-gray-700 font-medium mb-3 text-sm">${i + 1}. ${sub.texto}</p>
                        <div class="flex gap-2" id="btns-${i}">
                            <button onclick="seleccionarSub(${i}, true)" id="b-${i}-v" class="flex-1 py-2 border-2 border-slate-100 rounded-lg font-black text-xs hover:bg-slate-50 transition">V</button>
                            <button onclick="seleccionarSub(${i}, false)" id="b-${i}-f" class="flex-1 py-2 border-2 border-slate-100 rounded-lg font-black text-xs hover:bg-slate-50 transition">F</button>
                        </div>
                        <div id="feed-${i}" class="hidden mt-3 p-3 rounded-lg border text-[11px] leading-relaxed animate-in zoom-in duration-300 italic text-gray-500"></div>
                    </div>
                `).join('')}
            </div>

            <button id="btn-verificar" disabled class="w-full mt-10 bg-purple-600 text-white py-4 rounded-xl font-black opacity-30 cursor-not-allowed shadow-lg transition-all">VERIFICAR APARTADO</button>
            ${WATERMARK}
        </div>
    `;

    document.getElementById('btn-verificar')?.addEventListener('click', verificarBloqueActual);
}

(window as any).seleccionarSub = (idx: number, val: boolean) => {
    respuestasBloqueUsuario[idx] = val;
    const bV = document.getElementById(`b-${idx}-v`);
    const bF = document.getElementById(`b-${idx}-f`);
    
    [bV, bF].forEach(b => b?.classList.remove('bg-green-600', 'bg-red-600', 'text-white', 'border-transparent'));
    if (val) bV?.classList.add('bg-green-600', 'text-white', 'border-transparent');
    else bF?.classList.add('bg-red-600', 'text-white', 'border-transparent');

    const btnMain = document.getElementById('btn-verificar') as HTMLButtonElement;
    if (respuestasBloqueUsuario.every(r => r !== null)) {
        btnMain.disabled = false;
        btnMain.classList.remove('opacity-30', 'cursor-not-allowed');
    }
};

function verificarBloqueActual() {
    const b = seleccionBloques[indiceActual];
    let todoCorrecto = true;

    b.subpreguntas.forEach((sub, i) => {
        const ok = respuestasBloqueUsuario[i] === sub.respuesta;
        if (!ok) todoCorrecto = false;

        const f = document.getElementById(`feed-${i}`);
        const g = document.getElementById(`btns-${i}`);
        if (f && g) {
            f.classList.remove('hidden');
            f.classList.add(ok ? 'bg-green-50' : 'bg-red-50', ok ? 'border-green-100' : 'border-red-100');
            f.innerHTML = `<strong>${ok ? '✅' : '❌'} Respuesta: ${sub.respuesta ? 'V' : 'F'}</strong><br>${sub.explicacion}`;
            g.classList.add('pointer-events-none', 'opacity-40');
        }
    });

    if (todoCorrecto) aciertosGlobales++;

    const btn = document.getElementById('btn-verificar') as HTMLButtonElement;
    btn.innerHTML = todoCorrecto ? "¡APARTADO CORRECTO! CONTINUAR" : "❌ APARTADO FALLIDO - CONTINUAR";
    btn.className = `w-full mt-10 py-4 rounded-xl font-black text-white shadow-xl ${todoCorrecto ? 'bg-green-600' : 'bg-red-600'}`;
    
    btn.onclick = () => {
        if (indiceActual + 1 < seleccionBloques.length) {
            indiceActual++;
            renderBloqueOficial();
        } else {
            mostrarResultadosFinales(aciertosGlobales, seleccionBloques.length);
        }
    };
}

// --- 7. RESULTADOS ---
function mostrarResultadosFinales(puntos: number, total: number) {
    const nota = ((puntos / total) * 10).toFixed(2);
    const aprobado = Number(nota) >= 5;

    appDiv.innerHTML = `
        <div class="bg-white p-10 rounded-3xl shadow-2xl w-full max-w-md text-center animate-in fade-in zoom-in duration-500">
            <h2 class="text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Nota Final</h2>
            <div class="text-8xl font-black mb-4 ${aprobado ? 'text-green-600' : 'text-red-600'}">${nota}</div>
            <p class="text-gray-500 font-bold mb-10 uppercase text-sm italic">Has superado ${puntos} de ${total}</p>
            <button onclick="location.reload()" class="w-full bg-slate-900 text-white py-4 rounded-2xl font-black hover:scale-105 transition shadow-lg active:scale-95">VOLVER AL MENÚ</button>
            ${WATERMARK}
        </div>
    `;
}

// --- 8. INICIO ---
iniciarApp();