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
declare let preguntasOriginales: PreguntaSuelta[];
declare let preguntasIA: PreguntaSuelta[];
declare let testOficiales: TestOficial[];
declare let seleccionSueltas: PreguntaSuelta[];
declare let seleccionBloques: Bloque[];
declare let indiceActual: number;
declare let aciertosGlobales: number;
declare let respuestasBloqueUsuario: (boolean | null)[];
declare const appDiv: HTMLDivElement;
declare const WATERMARK = "<p class=\"text-[10px] text-gray-300 mt-8 italic text-left\">Hecho por Samuel Megolla Exp\u00F3sito</p>";
declare function iniciarApp(): Promise<void>;
declare function mostrarMenuPrincipal(): void;
declare function iniciarModoPráctica(modo: string, cant: number): void;
declare function renderPreguntaSuelta(): void;
declare function renderBloqueOficial(): void;
declare function verificarBloqueActual(): void;
declare function mostrarResultadosFinales(puntos: number, total: number): void;
