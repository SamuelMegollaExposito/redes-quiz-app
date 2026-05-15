
interface Pregunta {
    id: number;
    texto: string;
    respuesta: boolean;
    explicacion?: string;
    tipo: 'original' | 'ia';
}

interface RespuestaUsuario extends Pregunta {
    eleccionUsuario: boolean;
    esCorrecta: boolean;
}


let preguntasOriginales: Pregunta[] = [];
let preguntasIA: Pregunta[] = [];
let seleccionadas: Pregunta[] = [];
let indiceActual = 0;
let resultados: RespuestaUsuario[] = [];

const appDiv = document.getElementById('app') as HTMLDivElement;

async function cargarDatos() {
    try {
        const [resOrig, resIA] = await Promise.all([
            fetch('preguntas.json'),
            fetch('preguntas_ia.json')
        ]);
        
        preguntasOriginales = await resOrig.json();
        preguntasIA = await resIA.json();
        
        // Inyectamos el tipo a cada pregunta por seguridad
        preguntasOriginales = preguntasOriginales.map(p => ({ ...p, tipo: 'original' }));
        preguntasIA = preguntasIA.map(p => ({ ...p, tipo: 'ia' }));
        
        mostrarPantallaInicio();
    } catch (error) {
        console.error("Error cargando preguntas:", error);
        appDiv.innerHTML = `
            <div class="bg-white p-8 rounded-xl shadow-lg text-center">
                <p class="text-red-500 font-bold">Error al cargar las preguntas.</p>
                <p class="text-sm text-gray-500">Asegúrate de que preguntas.json y preguntas_ia.json están en la carpeta public.</p>
            </div>
        `;
    }
}

function mostrarPantallaInicio() {
    appDiv.innerHTML = `
        <div class="bg-white p-8 rounded-xl shadow-lg w-full max-w-md relative">
            <h1 class="text-2xl font-bold mb-6 text-center text-blue-700">Quiz de Redes</h1>
            
            <div class="space-y-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700">Modo de estudio:</label>
                    <select id="modo" class="w-full border p-2 rounded mt-1 bg-gray-50 outline-none focus:ring-2 focus:ring-blue-400">
                        <option value="original">Solo Test Originales (${preguntasOriginales.length})</option>
                        <option value="ia">Solo Generadas por IA (${preguntasIA.length})</option>
                        <option value="mixto">Mezcla (Ambas)</option>
                    </select>
                </div>

                <div>
                    <label class="block text-sm font-medium text-gray-700">Número de preguntas:</label>
                    <input type="number" id="cantidad" value="10" min="1" max="100"
                           class="w-full border p-2 rounded mt-1 outline-none focus:ring-2 focus:ring-blue-400">
                </div>

                <button id="btn-comenzar" class="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition-colors shadow-md">
                    Empezar Test
                </button>
            </div>

            <!-- MARCA DE AGUA -->
            <p class="text-[10px] text-gray-300 mt-8 italic text-left">Hecho por Samuel Megolla Expósito</p>
        </div>
    `;

    document.getElementById('btn-comenzar')?.addEventListener('click', () => {
        const modo = (document.getElementById('modo') as HTMLSelectElement).value;
        const cant = parseInt((document.getElementById('cantidad') as HTMLInputElement).value);
        comenzarTest(modo, cant);
    });
}


function comenzarTest(modo: string, cantidad: number) {
    let pool: Pregunta[] = [];

    if (modo === 'original') pool = [...preguntasOriginales];
    else if (modo === 'ia') pool = [...preguntasIA];
    else pool = [...preguntasOriginales, ...preguntasIA];

    // Mezclar aleatoriamente y seleccionar N preguntas
    seleccionadas = pool
        .sort(() => 0.5 - Math.random())
        .slice(0, Math.min(cantidad, pool.length));
    
    indiceActual = 0;
    resultados = [];
    mostrarPregunta();
}


function mostrarPregunta() {
    const p = seleccionadas[indiceActual];
    const badgeStyle = p.tipo === 'original' 
        ? 'bg-purple-100 text-purple-700 border-purple-200' 
        : 'bg-blue-100 text-blue-700 border-blue-200';
    const badgeText = p.tipo === 'original' ? 'Preguntas oficiales' : 'Preguntas gptazo';

    appDiv.innerHTML = `
        <div id="card" class="bg-white p-8 rounded-xl shadow-lg w-full max-w-2xl text-center transition-all duration-300 border border-transparent">
            <div class="flex justify-between items-center mb-6">
                <span class="text-[10px] font-bold px-2 py-1 rounded border ${badgeStyle}">${badgeText}</span>
                <span class="text-sm text-gray-400 font-medium">Pregunta ${indiceActual + 1} de ${seleccionadas.length}</span>
            </div>

            <h2 class="text-xl font-semibold mb-8 text-gray-800 leading-snug">${p.texto}</h2>
            
            <div id="controles" class="flex gap-4">
                <button id="btn-v" class="flex-1 bg-green-500 text-white py-4 rounded-xl hover:bg-green-600 font-bold transition-transform active:scale-95 shadow-sm">Verdadero</button>
                <button id="btn-f" class="flex-1 bg-red-500 text-white py-4 rounded-xl hover:bg-red-600 font-bold transition-transform active:scale-95 shadow-sm">Falso</button>
            </div>

            <div id="feedback" class="hidden mt-6 p-6 rounded-xl text-left border animate-in fade-in zoom-in duration-300">
                <p id="feedback-status" class="font-black text-xl mb-3"></p>
                <div class="bg-white/50 p-4 rounded-lg border border-white/20">
                    <p id="feedback-text" class="text-gray-700 leading-relaxed"></p>
                </div>
                <button id="btn-siguiente" class="w-full mt-6 bg-gray-800 text-white py-3 rounded-xl font-bold hover:bg-black transition-colors shadow-lg">
                    ${indiceActual + 1 === seleccionadas.length ? 'Finalizar y ver nota' : 'Siguiente Pregunta'}
                </button>
            </div>

            <!-- MARCA DE AGUA -->
            <p class="text-[10px] text-gray-300 mt-8 italic text-left">Hecho por Samuel Megolla Expósito</p>
        </div>
    `;

    document.getElementById('btn-v')?.addEventListener('click', () => procesarRespuesta(true));
    document.getElementById('btn-f')?.addEventListener('click', () => procesarRespuesta(false));
}


function procesarRespuesta(eleccion: boolean) {
    const p = seleccionadas[indiceActual];
    const esCorrecta = eleccion === p.respuesta;
    resultados.push({ ...p, eleccionUsuario: eleccion, esCorrecta });

    const card = document.getElementById('card');
    const controles = document.getElementById('controles');
    const feedback = document.getElementById('feedback');
    const fStatus = document.getElementById('feedback-status');
    const fText = document.getElementById('feedback-text');

    if (controles && feedback && card && fStatus && fText) {
        controles.classList.add('hidden');
        feedback.classList.remove('hidden');
        
        if (esCorrecta) {
            card.classList.add('ring-4', 'ring-green-400', 'bg-green-50');
            fStatus.innerHTML = "¡Respuesta Correcta epstein";
            fStatus.className = "font-black text-xl mb-3 text-green-700";
        } else {
            card.classList.add('ring-4', 'ring-red-400', 'bg-red-50');
            fStatus.innerHTML = "Respuesta Incorrecta puto tonto";
            fStatus.className = "font-black text-xl mb-3 text-red-700";
        }

        fText.innerHTML = `<span class="block text-xs uppercase font-bold text-gray-400 mb-1">Explicación técnica:</span> ${p.explicacion || 'No hay una explicación detallada para esta pregunta.'}`;
        
        document.getElementById('btn-siguiente')?.addEventListener('click', () => {
            if (indiceActual + 1 < seleccionadas.length) {
                indiceActual++;
                mostrarPregunta();
            } else {
                mostrarResultados();
            }
        });
    }
}

function mostrarResultados() {
    const aciertos = resultados.filter(r => r.esCorrecta).length;
    const nota = ((aciertos / resultados.length) * 10).toFixed(2);
    const esAprobado = Number(nota) >= 5;

    appDiv.innerHTML = `
        <div class="bg-white p-8 rounded-xl shadow-lg w-full max-w-3xl">
            <div class="text-center mb-10">
                <h2 class="text-5xl font-black mb-2 ${esAprobado ? 'text-green-600' : 'text-red-600'}">${nota}</h2>
                <p class="text-gray-500 font-medium italic">Has acertado ${aciertos} de ${resultados.length} preguntas</p>
            </div>
            
            <h3 class="font-bold text-gray-400 uppercase text-xs tracking-widest mb-4">Revisión del test</h3>
            <div class="space-y-4 max-h-[50vh] overflow-y-auto pr-2 custom-scrollbar">
                ${resultados.map(r => `
                    <div class="p-5 rounded-xl border-l-8 ${r.esCorrecta ? 'bg-green-50 border-green-500' : 'bg-red-50 border-red-500'}">
                        <div class="flex justify-between items-start mb-2">
                            <span class="text-[9px] font-black uppercase px-2 py-0.5 rounded bg-white/50 text-gray-500 border border-black/5">${r.tipo}</span>
                            <span class="text-[10px] font-bold ${r.esCorrecta ? 'text-green-600' : 'text-red-600'}">${r.esCorrecta ? 'ACIERTO' : 'FALLO'}</span>
                        </div>
                        <p class="font-bold text-gray-800 mb-3">${r.texto}</p>
                        <div class="grid grid-cols-2 gap-2 mb-3">
                            <div class="text-[10px] bg-white/60 p-2 rounded"><strong>Tu respuesta:</strong> ${r.eleccionUsuario ? 'Verdadero' : 'Falso'}</div>
                            <div class="text-[10px] bg-white/60 p-2 rounded"><strong>Correcta:</strong> ${r.respuesta ? 'Verdadero' : 'Falso'}</div>
                        </div>
                        <p class="text-xs text-gray-600 leading-relaxed bg-white/30 p-3 rounded-lg italic">
                            ${r.explicacion}
                        </p>
                    </div>
                `).join('')}
            </div>

            <button id="btn-reiniciar" class="mt-10 w-full bg-blue-600 text-white py-4 rounded-2xl font-black hover:bg-blue-700 transition-all shadow-lg active:scale-95">
                VOLVER
            </button>

            <!-- MARCA DE AGUA -->
            <p class="text-[10px] text-gray-300 mt-8 italic text-left">Hecho por Samuel Megolla Expósito</p>
        </div>
    `;
    document.getElementById('btn-reiniciar')?.addEventListener('click', mostrarPantallaInicio);
}


cargarDatos();