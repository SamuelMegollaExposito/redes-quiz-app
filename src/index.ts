// 1. Definición de Tipos
interface Pregunta {
    id: number;
    texto: string;
    respuesta: boolean;
}

interface RespuestaUsuario extends Pregunta {
    eleccionUsuario: boolean;
    esCorrecta: boolean;
}

// 2. Variables de Estado
let todasLasPreguntas: Pregunta[] = [];
let seleccionadas: Pregunta[] = [];
let indiceActual = 0;
let resultados: RespuestaUsuario[] = [];

const appDiv = document.getElementById('app') as HTMLDivElement;

// 3. Cargar datos
async function cargarPreguntas() {
    const res = await fetch('/preguntas.json');
    todasLasPreguntas = await res.json();
    mostrarPantallaInicio();
}

// --- VISTAS ---

function mostrarPantallaInicio() {
    appDiv.innerHTML = `
        <div class="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
            <h1 class="text-2xl font-bold mb-4">Configura tu Test</h1>
            <p class="mb-4 text-gray-600">Preguntas disponibles: ${todasLasPreguntas.length}</p>
            <input type="number" id="cantidad" value="3" min="1" max="${todasLasPreguntas.length}" 
                   class="w-full border p-2 rounded mb-4">
            <button id="btn-comenzar" class="w-full bg-blue-600 text-white py-2 rounded font-bold hover:bg-blue-700">
                Comenzar Test
            </button>
        </div>
    `;

    document.getElementById('btn-comenzar')?.addEventListener('click', () => {
        const cant = parseInt((document.getElementById('cantidad') as HTMLInputElement).value);
        comenzarTest(cant);
    });
}

function comenzarTest(cantidad: number) {
    // Mezclar y seleccionar
    seleccionadas = [...todasLasPreguntas]
        .sort(() => 0.5 - Math.random())
        .slice(0, cantidad);
    
    indiceActual = 0;
    resultados = [];
    mostrarPregunta();
}

function mostrarPregunta() {
    const p = seleccionadas[indiceActual];
    appDiv.innerHTML = `
        <div class="bg-white p-8 rounded-xl shadow-lg w-full max-w-md text-center">
            <span class="text-sm text-gray-400">Pregunta ${indiceActual + 1} de ${seleccionadas.length}</span>
            <h2 class="text-xl font-semibold my-6">${p.texto}</h2>
            <div class="flex gap-4">
                <button id="btn-v" class="flex-1 bg-green-500 text-white py-3 rounded-lg hover:bg-green-600">Verdadero</button>
                <button id="btn-f" class="flex-1 bg-red-500 text-white py-3 rounded-lg hover:bg-red-600">Falso</button>
            </div>
        </div>
    `;

    document.getElementById('btn-v')?.addEventListener('click', () => procesarRespuesta(true));
    document.getElementById('btn-f')?.addEventListener('click', () => procesarRespuesta(false));
}

function procesarRespuesta(eleccion: boolean) {
    const p = seleccionadas[indiceActual];
    resultados.push({
        ...p,
        eleccionUsuario: eleccion,
        esCorrecta: eleccion === p.respuesta
    });

    if (indiceActual + 1 < seleccionadas.length) {
        indiceActual++;
        mostrarPregunta();
    } else {
        mostrarResultados();
    }
}

function mostrarResultados() {
    const aciertos = resultados.filter(r => r.esCorrecta).length;
    const nota = ((aciertos / resultados.length) * 10).toFixed(2);

    appDiv.innerHTML = `
        <div class="bg-white p-8 rounded-xl shadow-lg w-full max-w-2xl">
            <h2 class="text-3xl font-bold text-center mb-2">Nota: ${nota}</h2>
            <p class="text-center text-gray-600 mb-6 font-medium">Has acertado ${aciertos} de ${resultados.length}</p>
            
            <div class="space-y-3">
                ${resultados.map(r => `
                    <div class="p-4 rounded-lg border-l-4 ${r.esCorrecta ? 'bg-green-50 border-green-500' : 'bg-red-50 border-red-500'}">
                        <p class="font-bold">${r.texto}</p>
                        <p class="text-sm">Tu respuesta: ${r.eleccionUsuario ? 'V' : 'F'} | Correcta: ${r.respuesta ? 'V' : 'F'}</p>
                    </div>
                `).join('')}
            </div>

            <button id="btn-reiniciar" class="mt-8 w-full bg-gray-800 text-white py-3 rounded-lg">Volver al inicio</button>
        </div>
    `;

    document.getElementById('btn-reiniciar')?.addEventListener('click', mostrarPantallaInicio);
}

// Iniciar App
cargarPreguntas();