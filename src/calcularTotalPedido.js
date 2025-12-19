// Gerado com o prompt:
// "Crie uma função que calcule o total de um pedido
// aplicando 10% de desconto quando o valor for maior que 100"

function calcularTotalPedido(valor) {
  if (valor > 100) {
    return valor * 0.9;
  }
  return valor;
}

module.exports = calcularTotalPedido;
