const assert = require('assert')

// Importar las funciones de los ejercicios
const ejercicio01 = require('./ejercicio01')
const ejercicio02 = require('./ejercicio02')
const ejercicio03 = require('./ejercicio03')
const ejercicio04 = require('./ejercicio04')
const ejercicio05 = require('./ejercicio05')
const ejercicio06 = require('./ejercicio06')
const ejercicio07 = require('./ejercicio07')
const ejercicio08 = require('./ejercicio08')
const ejercicio09 = require('./ejercicio09')
const ejercicio10 = require('./ejercicio10')
const ejercicio11 = require('./ejercicio11')
const ejercicio12 = require('./ejercicio12')
const ejercicio13 = require('./ejercicio13')
const ejercicio14 = require('./ejercicio14')
const ejercicio15 = require('./ejercicio15')

// Tests para ejercicio01
console.log('Tests para ejercicio01:')
assert.strictEqual(ejercicio01.sumar(2, 3), 5, '2 + 3 debería ser 5')
assert.strictEqual(ejercicio01.sumar(-1, 1), 0, '-1 + 1 debería ser 0')
assert.strictEqual(ejercicio01.sumar(0, 0), 0, '0 + 0 debería ser 0')
console.log('✓ Tests de ejercicio01 pasados')

// Tests para ejercicio02
console.log('\nTests para ejercicio02:')
assert.strictEqual(ejercicio02.restar(5, 3), 2, '5 - 3 debería ser 2')
assert.strictEqual(ejercicio02.restar(1, 1), 0, '1 - 1 debería ser 0')
assert.strictEqual(ejercicio02.restar(0, 0), 0, '0 - 0 debería ser 0')
console.log('✓ Tests de ejercicio02 pasados')

// Tests para ejercicio03
console.log('\nTests para ejercicio03:')
assert.strictEqual(ejercicio03.multiplicar(2, 3), 6, '2 * 3 debería ser 6')
assert.strictEqual(ejercicio03.multiplicar(-2, 3), -6, '-2 * 3 debería ser -6')
assert.strictEqual(ejercicio03.multiplicar(0, 5), 0, '0 * 5 debería ser 0')
console.log('✓ Tests de ejercicio03 pasados')

// Tests para ejercicio04
console.log('\nTests para ejercicio04:')
assert.strictEqual(ejercicio04.dividir(6, 2), 3, '6 / 2 debería ser 3')
assert.strictEqual(ejercicio04.dividir(5, 2), 2.5, '5 / 2 debería ser 2.5')
assert.strictEqual(ejercicio04.dividir(0, 5), 0, '0 / 5 debería ser 0')
console.log('✓ Tests de ejercicio04 pasados')

// Tests para ejercicio05
console.log('\nTests para ejercicio05:')
assert.strictEqual(ejercicio05.esPar(2), true, '2 debería ser par')
assert.strictEqual(ejercicio05.esPar(3), false, '3 no debería ser par')
assert.strictEqual(ejercicio05.esPar(0), true, '0 debería ser par')
console.log('✓ Tests de ejercicio05 pasados')

// Tests para ejercicio06
console.log('\nTests para ejercicio06:')
assert.strictEqual(ejercicio06.esPositivo(5), true, '5 debería ser positivo')
assert.strictEqual(ejercicio06.esPositivo(-3), false, '-3 no debería ser positivo')
assert.strictEqual(ejercicio06.esPositivo(0), false, '0 no debería ser positivo')
console.log('✓ Tests de ejercicio06 pasados')

// Tests para ejercicio07
console.log('\nTests para ejercicio07:')
assert.strictEqual(ejercicio07.calcularPromedio([1, 2, 3]), 2, 'Promedio de [1,2,3] debería ser 2')
assert.strictEqual(ejercicio07.calcularPromedio([0, 0, 0]), 0, 'Promedio de [0,0,0] debería ser 0')
assert.strictEqual(ejercicio07.calcularPromedio([-1, 0, 1]), 0, 'Promedio de [-1,0,1] debería ser 0')
console.log('✓ Tests de ejercicio07 pasados')

// Tests para ejercicio08
console.log('\nTests para ejercicio08:')
assert.strictEqual(ejercicio08.encontrarMaximo([1, 2, 3]), 3, 'Máximo de [1,2,3] debería ser 3')
assert.strictEqual(ejercicio08.encontrarMaximo([-1, -2, -3]), -1, 'Máximo de [-1,-2,-3] debería ser -1')
assert.strictEqual(ejercicio08.encontrarMaximo([0]), 0, 'Máximo de [0] debería ser 0')
console.log('✓ Tests de ejercicio08 pasados')

// Tests para ejercicio09
console.log('\nTests para ejercicio09:')
assert.strictEqual(ejercicio09.encontrarMinimo([1, 2, 3]), 1, 'Mínimo de [1,2,3] debería ser 1')
assert.strictEqual(ejercicio09.encontrarMinimo([-1, -2, -3]), -3, 'Mínimo de [-1,-2,-3] debería ser -3')
assert.strictEqual(ejercicio09.encontrarMinimo([0]), 0, 'Mínimo de [0] debería ser 0')
console.log('✓ Tests de ejercicio09 pasados')

// Tests para ejercicio10
console.log('\nTests para ejercicio10:')
assert.strictEqual(ejercicio10.contarVocales('hola'), 2, '"hola" debería tener 2 vocales')
assert.strictEqual(ejercicio10.contarVocales('aeiou'), 5, '"aeiou" debería tener 5 vocales')
assert.strictEqual(ejercicio10.contarVocales('xyz'), 0, '"xyz" debería tener 0 vocales')
console.log('✓ Tests de ejercicio10 pasados')

// Tests para ejercicio11
console.log('\nTests para ejercicio11:')
assert.strictEqual(ejercicio11.invertirString('hola'), 'aloh', '"hola" invertido debería ser "aloh"')
assert.strictEqual(ejercicio11.invertirString(''), '', 'String vacío invertido debería ser vacío')
assert.strictEqual(ejercicio11.invertirString('a'), 'a', '"a" invertido debería ser "a"')
console.log('✓ Tests de ejercicio11 pasados')

// Tests para ejercicio12
console.log('\nTests para ejercicio12:')
assert.strictEqual(ejercicio12.esPalindromo('ana'), true, '"ana" debería ser palíndromo')
assert.strictEqual(ejercicio12.esPalindromo('hola'), false, '"hola" no debería ser palíndromo')
assert.strictEqual(ejercicio12.esPalindromo('a'), true, '"a" debería ser palíndromo')
console.log('✓ Tests de ejercicio12 pasados')

// Tests para ejercicio13
console.log('\nTests para ejercicio13:')
assert.strictEqual(ejercicio13.calcularFactorial(5), 120, 'Factorial de 5 debería ser 120')
assert.strictEqual(ejercicio13.calcularFactorial(0), 1, 'Factorial de 0 debería ser 1')
assert.strictEqual(ejercicio13.calcularFactorial(1), 1, 'Factorial de 1 debería ser 1')
console.log('✓ Tests de ejercicio13 pasados')

// Tests para ejercicio14
console.log('\nTests para ejercicio14:')
assert.strictEqual(ejercicio14.esPrimo(2), true, '2 debería ser primo')
assert.strictEqual(ejercicio14.esPrimo(4), false, '4 no debería ser primo')
assert.strictEqual(ejercicio14.esPrimo(1), false, '1 no debería ser primo')
console.log('✓ Tests de ejercicio14 pasados')

// Tests para ejercicio15
console.log('\nTests para ejercicio15:')
assert.deepStrictEqual(ejercicio15.fibonacci(5), [0, 1, 1, 2, 3], 'Fibonacci de 5 debería ser [0,1,1,2,3]')
assert.deepStrictEqual(ejercicio15.fibonacci(1), [0], 'Fibonacci de 1 debería ser [0]')
assert.deepStrictEqual(ejercicio15.fibonacci(0), [], 'Fibonacci de 0 debería ser []')
console.log('✓ Tests de ejercicio15 pasados')

console.log('\n¡Todos los tests han sido completados exitosamente!')
