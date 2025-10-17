// 1. Define el array
const myArray:number[] = [1,2,3,4,5,6];

// 2. Imprime array
for (const myNumber of myArray) {
    console.log(myNumber, 'algo de texto');
}

// 3. Agregar datos al final del array
myArray.push(7);
myArray.push(8);

// 4. Imprime array
console.log(myArray);

// 5. Crear nuevo array usando spread
const myArray2 = [...myArray];

console.log( { myArray, myArray2 } );

// Si lo hacemos de esta manera, lo que estamos diciendo es que myArray2 apunta a myArray
// por lo que cualquier cambio realizado a myArray2 afectaría a myArray.
// const myArray2 = myArray;

// 6. Agregar nuevos datos al myArray2
myArray2.push(9);
myArray2.push(10);
myArray2.push(11);

console.log( { myArray, myArray2 } );

// 7. Declaración y tipado básico

// 1A) Dos formas equivalentes de tipar arreglos:
const numbersA: number[] = [1, 2, 3];       // Tipo de dato Numerico
const numbersB: Array<number> = [4, 5 ,6];  // Tipo de dato Array númerico

// 1B) Arreglo de strings y mixtos con unión (opcional):
const tags: string[] = ['frontend', 'typescript'];     // Tipo string
const mixed: Array<number | string> = [1, 'two', 3];   // Permite datos tipo string y numericos

// - Evita any: tipa siempre el arreglo
console.log(numbersA, numbersB, tags, mixed);

// 8. Patrón inmutable: crea NUEVOS arreglos
const base: ReadonlyArray<number> = [10, 20, 25, 40, 50, 5, 30];
// toSorted requiere target moderno; usa copia + sort para asegurar compatibilidad:
const sortedCopy = [...base].sort((a,b) => a - b);   // Crea una copia ordena de menor a mayor
const addedCopy = [...base, 40];                     // Crea una copia de base y agrega el 40;
const filtered = base.filter(n => n > 15);           // Crea una copia filtrada con numeros mayores a 15

// Imprime los resultados:
console.log('base: ', base,
    'sortedCopy: ', sortedCopy,
    'addedCopy: ', addedCopy,
    'filtered: ', filtered);