
//De Concatenación a Template Strings
const nombre = 'Manuel';
const curso = 'JS/TS';
const msg1 = `Hola ${nombre}, bienvenido al curso de ${curso}`;
const msg2 = `Hoy es ${new Date().toDateString()}`;

console.log(msg1, msg2);

//Interpolación de expresiones
const a = 7;
const b = 5;
const etiqueta = (n: number) => (n % 2 === 0 ? 'par' : 'impar');

console.log(`${a} es ${etiqueta(a)}; ${b} es ${etiqueta(b)}; total -> ${a} + ${b} = ${a + b}`);

//Multilínea y legibilidad
const ayuda = `
Comandos útiles:
    - npm run dev
    - npm run build
    - npm run preview
`;

console.log(ayuda.trim());

//Template para HTML
export function renderFase4TemplateHtml() {
    const alumno = { nombre: 'Manuel', avance: 85, tema: 'Template Strings' };

    const tarjeta = `
    <article class = "card">
        <h2>${alumno.nombre}</h2>
        <p>Tema: <strong>${alumno.tema}</strong></p>
        <p>Avance: ${alumno.avance}%</p>
        </article>
    `;

    return tarjeta;
}

//Formateo básico de números y fechas
const precio = 1234.5;
const mxn = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' }).format(precio);
const hoy = new Intl.DateTimeFormat('es-MX', { dateStyle: 'medium' }).format(new Date());

console.log(`Total: ${mxn} | Fecha: ${hoy}`);

//Mini-reto
//Objeto a crear: reporte 
const reporte = {
    curso: 'JS/TS Bases',
    unidad: 1,
    temas: ['Variables', 'Template Strings', 'Funciones'],
    completado: 0.4
};

const templateHtmlReporte = `
<section>
    <h3>Curso: ${reporte.curso} (Unidad ${reporte.unidad})</h3>
    <p>Temas: ${reporte.temas.join(', ')}</p>
    <p>Progeso: ${Math.round(reporte.completado * 100)}%</p>
</section>
`;

console.log(templateHtmlReporte); 