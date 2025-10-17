console.log('----- FASE 1: Bases de la desestructuración -----')

const person = {
    name: 'Tony Startk',
    age: 42,
    key: 'Ironman'
};

const { name, age, key} = person;

console.log({name,age,key}); // Imprime como un objeto
console.log(name,age,key);   // Imprime solo el valor de las propiedades

const { name: nameHero, age: ageHero, key: keyHero} = person;  // Alias de propiedades
console.log({ nameHero, ageHero, keyHero });  // Imprime como un objeto

console.log('----- FASE 2: Trabajar con funciones, objetos, interfaces y desestructuración -----')

interface Hero {
    name: string;
    age: number;
    key: string;
    rank?: string;
}

const useContext = ({ name, age, key, rank}: Hero) => {
    return {
        keyName: key,
        user: {
            name,
            age
        },
        rank: rank
    }
}

const context = useContext(person);

console.log(context);

const { keyName, user, rank } = useContext(person);
console.log({ keyName, user, rank});

const { name: nameH, age: ageH } = user;
console.log({ keyName, nameH, ageH, rank });