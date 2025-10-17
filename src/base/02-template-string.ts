console.log("\n\n ----- Template Strings ----- \n\n");

const firstName = 'Manuel';
const lastName = 'Campoy';

console.log(firstName, ' ' , lastName);
// 'Manuel' \'Es el nombre de alguien\'
console.log('Manuel "Es el nombre de alguien" ');
// 
console.log("'0'Neal 'Es el apellido de alguien' ");

// Backtick `` o comillas invertidas (Alt + 96)
const fullName = `El nombre completo es: ${firstName} ${lastName}`;

console.log(fullName);

// Cadena multilínea con backticks
const template = `
    En este espacio puedo agregar cualquier bloque de código
    El nombre completo es ${firstName} ${lastName}`

console.log(template);

// Expreción matemática con backticks
console.log(`El resultado de 1 + 1 es: ${1 + 1}`);

let text =
`The quick
brown fox
jumps over
the lazy dog`;

console.log(text);

// Otro ejemplo de sustitución de expresiones
let price = 10;
let iva = 0.25;
let total = `El total es: ${(price * (1 + iva)).toFixed(2)}`;
console.log(total);

// Generar un template 
let header = "Template Strings";
let html_template = ` <h2>${header}</h2> `;
console.log(html_template);

// Otro template de HTML
let tags = ["Javascript", "TypeScript", "NodeJS"];
for (const tag of tags) {
    html_template += `
    <p> Lista de Strings </p>
    <li>${tag}</li>`;
}
console.log(html_template);