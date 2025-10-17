console.log('----- FASE 1: Crear funciones y retornar -----')

function greet(name:string):string {
    return `Hola ${name}`;
}

const message = greet('Manuel');

console.log(message);

console.log('----- FASE 2: Funciones de flecha -----')

const greet2 = (name:string):string => {
    return `Hola ${name}`;
}

const message2 = greet2('Alejandro');

console.log(message, message2);

function getUser(){
    return {
        id:'ABC-123',
        username: 'elProfesor'
    };
}

const user = getUser();
console.log(user);

const getUser2 = () => {
    return {
        id: 'ABC-123',
        username: 'elProfesor'
    };
}

const user2 = getUser2();
console.log(user2);

console.log('----- FASE 3: Return implicito -----')

const getStudent = () => ({
    id: 'ABC-123',
    username: 'Pancho Perez'
});

const student = getStudent();
console.log(student);

console.log('----- FASE 4: JavaScript Callbacks -----')

/*
myNumber.forEach(function(value){
    console.log({ value });
});

Otra forma de expresar el ejemplo anterior es con la función flecha
myNumber.forEach((value) => {
    console.log({ value });
}); */

console.log('----- FASE 5: Parámetros: opcionales, por defecto, rest y "named params" -----')

function greet3(name: string, title?: string): string {
    return title ? `Hello, ${title} ${name}` : `Hello, ${name}`;
}

function padLeft(text: string, count: number = 2, char:string = ' '): string {
    return char.repeat(count) + text;
}

function average(...values: number[]): number {
    return values.length ? values.reduce((a,b)=>a+b,0)/values.length : 0;
}

type FormatOpts = { upper?: boolean; trim?: boolean; prefix?: string};

function formatText(text: string, { upper=false, trim=true, prefix=''}:
    FormatOpts = {}): string
    {
        const cleaned = trim ? text.trim() : text;
        const core = upper ? cleaned.toUpperCase() : cleaned;
        return `${prefix}${core}`;
    }

    console.log(greet3('Ana'), greet3('Ana', 'Dr.'));
    console.log(padLeft('TS', 3, '-'), average(10,20,30));
    console.log(formatText( 'Hello ', {upper:true, prefix:'>'}));