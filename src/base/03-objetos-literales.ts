console.log("\n\n ----- Objetos Literales ----- \n\n");

// Crear un objeto literal
const person = {
    firstName: 'Manuel',
    lastName: 'Campoy',
    age: 20
};

// Imprimir valor de una propiedad de un objeto
console.log(person);
console.log("Nombre: " + person.firstName);
console.log("Apellido: " + person.lastName);
console.log("Edad: " + person.age);

// Modificar una propiedad de un objeto
person.firstName = 'Alejandro';
person.lastName = 'Terán';
person.age = 21;

console.log(person);

// Esto no se puede hacer
/*
person = {
    firstName: 'Juan',
    lastName: 'Perez',
    age: 30
};
*/

// Crear un objeto denominado student
// y que apunte al mismo objeto que person
const student = person;
console.log(student);

// Modificar el valor de las propiedades del objeto student
student.firstName = 'Juan';
student.lastName = 'Perez';
student.age = 30;
console.log(person, student);

// Crear un objeto diferente a partir del
// Objeto person utilizando el operador:
// spread (...)
const teacher = { ...person, address: {
    street: 'Av. Siempre Viva',
    number: 742,
    city: 'Springfield'
}};
teacher.firstName = 'Ana';
teacher.lastName = 'Gonzalez';
teacher.age = 40;
console.log(teacher);

// Crear un objeto a partir del objeto person
// denominado employee y agregar la propiedad
// address: la cual contiene postalcode y city
const employee = { ...person, address: {
    postalCode: '12345',
    city: 'Madrid'
}};
employee.firstName = 'Laura';
employee.lastName = 'Martinez';
employee.age = 35;
console.log(employee);

const newTeacher = { ...teacher };

newTeacher.address.number = 123;
console.log( teacher, newTeacher );

const otherTeacher = structuredClone( teacher );
console.log( otherTeacher );
