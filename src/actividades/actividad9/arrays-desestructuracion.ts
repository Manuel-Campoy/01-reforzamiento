// Crear un array
const characterNames = ['Leonel Messi', 'Cristiano Ronaldo', 'Neymar Jr'];

// Obtener los datos por medio de desestructuracion 
const [data1, data2, data3] = characterNames;

console.log({data1, data2, data3});

const [, , neymar] = characterNames;

console.log({ neymar });

const returnsArrayFn = () => {
    return ['ABC', 123] as const; // Agregamos const para evitar cambios en el array
};

// Recuperar datos por invocación a la función
const [letters, numbers] = returnsArrayFn();

console.log(letters, numbers);

function useState(initialValue: string): [string, (newValue: string) => void] {
  const value = initialValue;

  const setValue = (newValue: string): void => {
    console.log(newValue);
  };

  return [value, setValue];
}

const [name,setName] = useState('Roberto Carlos');
console.log(name);
setName('Ronaldinho Gaucho')