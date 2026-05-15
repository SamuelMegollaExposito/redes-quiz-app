(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})(),((e,t)=>()=>(t||(e((t={exports:{}}).exports,t),e=null),t.exports))((()=>{var e=[],t=[],n=0,r=[],i=document.getElementById(`app`);async function a(){e=await(await fetch(`preguntas.json`)).json(),o()}function o(){i.innerHTML=`
        <div class="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
            <h1 class="text-2xl font-bold mb-4">Configura tu Test</h1>
            <input type="number" id="cantidad" value="5" min="1" max="${e.length}" 
                   class="w-full border p-2 rounded mb-4">
            <button id="btn-comenzar" class="w-full bg-blue-600 text-white py-2 rounded font-bold hover:bg-blue-700">
                Comenzar Test
            </button>
        </div>
    `,document.getElementById(`btn-comenzar`)?.addEventListener(`click`,()=>{s(parseInt(document.getElementById(`cantidad`).value))})}function s(i){t=[...e].sort(()=>.5-Math.random()).slice(0,i),n=0,r=[],c()}function c(){let e=t[n];i.innerHTML=`
        <div id="card" class="bg-white p-8 rounded-xl shadow-lg w-full max-w-2xl text-center transition-colors duration-300">
            <span class="text-sm text-gray-400">Pregunta ${n+1} de ${t.length}</span>
            <h2 class="text-xl font-semibold my-6">${e.texto}</h2>
            
            <div id="controles" class="flex gap-4">
                <button id="btn-v" class="flex-1 bg-green-500 text-white py-3 rounded-lg hover:bg-green-600 font-bold">Verdadero</button>
                <button id="btn-f" class="flex-1 bg-red-500 text-white py-3 rounded-lg hover:bg-red-600 font-bold">Falso</button>
            </div>

            <div id="feedback" class="hidden mt-6 p-4 rounded-lg text-left border">
                <p id="feedback-status" class="font-bold text-lg mb-2"></p>
                <p id="feedback-text" class="text-gray-700 italic"></p>
                <button id="btn-siguiente" class="w-full mt-4 bg-blue-600 text-white py-2 rounded font-bold">Siguiente Pregunta</button>
            </div>
        </div>
    `,document.getElementById(`btn-v`)?.addEventListener(`click`,()=>l(!0)),document.getElementById(`btn-f`)?.addEventListener(`click`,()=>l(!1))}function l(e){let i=t[n],a=e===i.respuesta;r.push({...i,eleccionUsuario:e,esCorrecta:a});let o=document.getElementById(`card`),s=document.getElementById(`controles`),l=document.getElementById(`feedback`),d=document.getElementById(`feedback-status`),f=document.getElementById(`feedback-text`);s&&l&&o&&d&&f&&(s.classList.add(`hidden`),l.classList.remove(`hidden`),a?(o.classList.replace(`bg-white`,`bg-green-100`),d.innerText=`✅ ¡Correcto!`,d.classList.add(`text-green-700`)):(o.classList.replace(`bg-white`,`bg-red-100`),d.innerText=`❌ Has fallado`,d.classList.add(`text-red-700`)),f.innerText=i.explicacion||`Sin explicación disponible.`,document.getElementById(`btn-siguiente`)?.addEventListener(`click`,()=>{n+1<t.length?(n++,c()):u()}))}function u(){i.innerHTML=`
        <div class="bg-white p-8 rounded-xl shadow-lg w-full max-w-3xl">
            <h2 class="text-3xl font-bold text-center mb-6">Resultado: ${(r.filter(e=>e.esCorrecta).length/r.length*10).toFixed(2)} / 10</h2>
            <div class="space-y-4">
                ${r.map(e=>`
                    <div class="p-4 rounded-lg border-l-4 ${e.esCorrecta?`bg-green-50 border-green-500`:`bg-red-50 border-red-500`}">
                        <p class="font-bold text-lg">${e.texto}</p>
                        <p class="text-sm mt-1">
                            Tu respuesta: <span class="font-bold">${e.eleccionUsuario?`V`:`F`}</span> | 
                            Correcta: <span class="font-bold">${e.respuesta?`V`:`F`}</span>
                        </p>
                        <p class="text-sm mt-2 text-gray-600 italic"><strong>Explicación:</strong> ${e.explicacion||`---`}</p>
                    </div>
                `).join(``)}
            </div>
            <button id="btn-reiniciar" class="mt-8 w-full bg-gray-800 text-white py-3 rounded-lg font-bold">Volver al inicio</button>
        </div>
    `,document.getElementById(`btn-reiniciar`)?.addEventListener(`click`,o)}a()}))();