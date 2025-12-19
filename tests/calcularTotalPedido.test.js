// Gerado com o prompt:
// "Crie testes unitários em Jest para a função calcularTotalPedido"

const calcularTotalPedido = require('../src/calcularTotalPedido');

test('aplica desconto quando valor é maior que 100', () => {
  expect(calcularTotalPedido(200)).toBe(180);
});

test('não aplica desconto quando valor é menor ou igual a 100', () => {
  expect(calcularTotalPedido(100)).toBe(100);
  expect(calcularTotalPedido(50)).toBe(50);
});
