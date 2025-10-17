{
    const a = 1;   // solo aquí
    let b = 2;     // solo aquí
    var c = 3;     // ¡sale del bloque!
}

console.log(typeof a); // ReferenceError
console.log(typeof b); // ReferenceError
console.log(c);        // 3  ← var “escapa” del bloque
