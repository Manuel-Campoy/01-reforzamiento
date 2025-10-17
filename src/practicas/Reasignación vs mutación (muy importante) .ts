const user = { id: 1, name: 'Ana' };
user.name = 'Ana María';  // Si mutación permitida
// user = { id: 2 }       // No puedes reasignar la referencia 

const nums = [1, 2, 3];
nums.push(4);             // Si mutación
// nums = []              // No puedes reasignar
