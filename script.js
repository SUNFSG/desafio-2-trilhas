// funcoes para mostrar e tirar o erro

// deixa a borda vermelha e coloca a mensagem embaixo do campo
function mostrarErro(id, mensagem) {
  let campo = document.getElementById(id);
  let textoErro = document.getElementById('erro-' + id);

  campo.classList.add('invalido');
  textoErro.innerText = mensagem;
}

// volta o campo ao normal
function tirarErro(id) {
  let campo = document.getElementById(id);
  let textoErro = document.getElementById('erro-' + id);

  campo.classList.remove('invalido');
  textoErro.innerText = '';
}