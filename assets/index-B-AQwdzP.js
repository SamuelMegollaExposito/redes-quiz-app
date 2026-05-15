(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})(),((e,t)=>()=>(t||(e((t={exports:{}}).exports,t),e=null),t.exports))((()=>{var e=[],t=[],n=[],r=[],i=[],a=0,o=0,s=[],c=document.getElementById(`app`),l=`<p class="text-[10px] text-gray-300 mt-8 italic text-left">Hecho por Samuel Megolla Expósito</p>`;window.confirmarSalida=()=>{confirm(`¿Estás seguro de que quieres salir del test? Se perderá el progreso actual.`)&&d()};async function u(){try{let[r,i,a,o,s]=await Promise.all([fetch(`./preguntas.json`),fetch(`./preguntas_ia.json`),fetch(`./test_oficial_1.json`),fetch(`./test_oficial_2.json`),fetch(`./test_oficial_3.json`)]);e=await r.json(),t=await i.json(),n=[await a.json(),await o.json(),await s.json()],d()}catch{c.innerHTML=`<div class="p-8 bg-white rounded-xl shadow-lg text-center">
            <h1 class="text-red-500 font-bold">Error crítico al cargar archivos JSON</h1>
            <p class="text-xs text-gray-500 mt-2">Verifica que todos los archivos .json estén en la carpeta /public</p>
        </div>`}}function d(){c.innerHTML=`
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
                        ${n.map((e,t)=>`
                            <button onclick="cargarTestOficial(${t})" class="w-full bg-white text-purple-700 border-2 border-purple-200 py-3 rounded-lg font-bold hover:bg-purple-600 hover:text-white transition text-sm shadow-sm">
                                ${e.nombre}
                            </button>
                        `).join(``)}
                    </div>
                </div>
            </div>
            ${l}
        </div>
    `,document.getElementById(`btn-practica`)?.addEventListener(`click`,()=>{let e=document.getElementById(`select-modo`).value;f(e,parseInt(document.getElementById(`cantidad`).value))})}function f(n,i){let s=[];s=n===`original`?[...e]:n===`ia`?[...t]:[...e,...t],r=s.sort(()=>.5-Math.random()).slice(0,i),a=0,o=0,p()}function p(){let e=r[a];e.tipo,c.innerHTML=`
        <div id="card" class="bg-white p-8 rounded-2xl shadow-xl w-full max-w-2xl text-center border-2 border-transparent transition-all relative animate-in fade-in slide-in-from-right-4">
            <div class="flex justify-between items-center mb-6">
                <div class="flex items-center gap-4">
                    <span class="text-xs font-bold text-gray-300 uppercase">${a+1} / ${r.length}</span>
                    <button onclick="confirmarSalida()" class="text-[10px] font-black text-gray-300 hover:text-red-500 transition border border-gray-100 px-2 py-1 rounded hover:border-red-100">SALIR</button>
                </div>
            </div>
            <h2 class="text-xl font-bold text-slate-800 mb-10 leading-tight">${e.texto}</h2>
            <div id="controles" class="flex gap-4">
                <button onclick="responderSuelta(true)" class="flex-1 bg-green-500 text-white py-4 rounded-xl font-black hover:bg-green-600 transition shadow-lg">VERDADERO</button>
                <button onclick="responderSuelta(false)" class="flex-1 bg-red-500 text-white py-4 rounded-xl font-black hover:bg-red-600 transition shadow-lg">FALSO</button>
            </div>
            <div id="feedback" class="hidden mt-6 text-left p-5 rounded-xl border animate-in zoom-in duration-300">
                <p id="f-status" class="font-black text-lg mb-2"></p>
                <p id="f-text" class="text-sm text-gray-600 italic leading-relaxed"></p>
                <button id="btn-next" class="w-full mt-6 bg-slate-800 text-white py-3 rounded-lg font-bold hover:bg-black transition shadow-md">SIGUIENTE</button>
            </div>
            ${l}
        </div>
    `}window.responderSuelta=e=>{let t=r[a],n=e===t.respuesta;n&&o++;let i=document.getElementById(`card`),s=document.getElementById(`controles`),c=document.getElementById(`feedback`),l=document.getElementById(`f-status`),u=document.getElementById(`f-text`),d=document.getElementById(`btn-next`);s?.classList.add(`hidden`),c?.classList.remove(`hidden`),n?(i?.classList.add(`ring-4`,`ring-green-400`,`bg-green-50`),l.innerHTML=`¡CORRECTO EPSTEIN!`,l.className=`font-black text-lg mb-2 text-green-700`):(i?.classList.add(`ring-4`,`ring-red-400`,`bg-red-50`),l.innerHTML=`FALLASTE`,l.className=`font-black text-lg mb-2 text-red-700`),u.innerHTML=`<strong>Respuesta correcta: ${t.respuesta?`Verdadero`:`Falso`}.</strong><br>${t.explicacion}`,d?.addEventListener(`click`,()=>{a+1<r.length?(a++,p()):g(o,r.length)})},window.cargarTestOficial=e=>{i=[...n[e].apartados],a=0,o=0,m()};function m(){let e=i[a];s=e.subpreguntas.map(()=>null),c.innerHTML=`
        <div class="bg-white p-8 rounded-2xl shadow-xl w-full max-w-4xl animate-in fade-in slide-in-from-bottom-4 duration-500 relative">
            <div class="flex justify-between items-center mb-6 border-b pb-4">
                <span class="text-[10px] font-black bg-purple-100 text-purple-700 px-3 py-1 rounded-full uppercase tracking-widest">Test Oficial</span>
                <div class="flex items-center gap-4">
                    <span class="text-xs font-bold text-gray-400 uppercase">Apartado ${a+1} / ${i.length}</span>
                    <button onclick="confirmarSalida()" class="text-[10px] font-black text-gray-300 hover:text-red-500 transition border border-gray-100 px-2 py-1 rounded hover:border-red-100">SALIR</button>
                </div>
            </div>
            <h2 class="text-lg font-black text-gray-800 mb-8 bg-slate-50 p-4 rounded-xl border-l-4 border-purple-600">${e.titulo}</h2>

            <div class="space-y-8">
                ${e.subpreguntas.map((e,t)=>`
                    <div class="border-b border-slate-50 pb-6">
                        <p class="text-gray-700 font-medium mb-3 text-sm">${t+1}. ${e.texto}</p>
                        <div class="flex gap-2" id="btns-${t}">
                            <button onclick="seleccionarSub(${t}, true)" id="b-${t}-v" class="flex-1 py-2 border-2 border-slate-100 rounded-lg font-black text-xs hover:bg-slate-50 transition">V</button>
                            <button onclick="seleccionarSub(${t}, false)" id="b-${t}-f" class="flex-1 py-2 border-2 border-slate-100 rounded-lg font-black text-xs hover:bg-slate-50 transition">F</button>
                        </div>
                        <div id="feed-${t}" class="hidden mt-3 p-3 rounded-lg border text-[11px] leading-relaxed animate-in zoom-in duration-300 italic text-gray-500"></div>
                    </div>
                `).join(``)}
            </div>

            <button id="btn-verificar" disabled class="w-full mt-10 bg-purple-600 text-white py-4 rounded-xl font-black opacity-30 cursor-not-allowed shadow-lg transition-all">VERIFICAR APARTADO</button>
            ${l}
        </div>
    `,document.getElementById(`btn-verificar`)?.addEventListener(`click`,h)}window.seleccionarSub=(e,t)=>{s[e]=t;let n=document.getElementById(`b-${e}-v`),r=document.getElementById(`b-${e}-f`);[n,r].forEach(e=>e?.classList.remove(`bg-green-600`,`bg-red-600`,`text-white`,`border-transparent`)),t?n?.classList.add(`bg-green-600`,`text-white`,`border-transparent`):r?.classList.add(`bg-red-600`,`text-white`,`border-transparent`);let i=document.getElementById(`btn-verificar`);s.every(e=>e!==null)&&(i.disabled=!1,i.classList.remove(`opacity-30`,`cursor-not-allowed`))};function h(){let e=i[a],t=!0;e.subpreguntas.forEach((e,n)=>{let r=s[n]===e.respuesta;r||(t=!1);let i=document.getElementById(`feed-${n}`),a=document.getElementById(`btns-${n}`);i&&a&&(i.classList.remove(`hidden`),i.classList.add(r?`bg-green-50`:`bg-red-50`,r?`border-green-100`:`border-red-100`),i.innerHTML=`<strong>${r?`✅`:`❌`} Respuesta: ${e.respuesta?`V`:`F`}</strong><br>${e.explicacion}`,a.classList.add(`pointer-events-none`,`opacity-40`))}),t&&o++;let n=document.getElementById(`btn-verificar`);n.innerHTML=t?`¡APARTADO CORRECTO! CONTINUAR`:`❌ APARTADO FALLIDO - CONTINUAR`,n.className=`w-full mt-10 py-4 rounded-xl font-black text-white shadow-xl ${t?`bg-green-600`:`bg-red-600`}`,n.onclick=()=>{a+1<i.length?(a++,m()):g(o,i.length)}}function g(e,t){let n=(e/t*10).toFixed(2);c.innerHTML=`
        <div class="bg-white p-10 rounded-3xl shadow-2xl w-full max-w-md text-center animate-in fade-in zoom-in duration-500">
            <h2 class="text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Nota Final</h2>
            <div class="text-8xl font-black mb-4 ${Number(n)>=5?`text-green-600`:`text-red-600`}">${n}</div>
            <p class="text-gray-500 font-bold mb-10 uppercase text-sm italic">Has superado ${e} de ${t}</p>
            <button onclick="location.reload()" class="w-full bg-slate-900 text-white py-4 rounded-2xl font-black hover:scale-105 transition shadow-lg active:scale-95">VOLVER AL MENÚ</button>
            ${l}
        </div>
    `}u()}))();