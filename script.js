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

// telefone da pessoa
function validarTelefone() {
  let telefone = document.getElementById('telefone').value;

  // Essa função é para tirr os traços e espaços 
  telefone = telefone.replace('(', '');
  telefone = telefone.replace(')', '');
  telefone = telefone.replace('-', '');
  telefone = telefone.replaceAll(' ', '');

  // função para informar que no telefone tem letras
  if (isNaN(telefone)) {
    mostrarErro('telefone', 'O telefone não pode ter letras');
    return false;
  }

  // ddd + numero do celular da 11
  if (telefone.length != 11) {
    mostrarErro('telefone', 'Insira um número de celular válido');
    return false;
  }

  tirarErro('telefone');
  return true;
}

// email
function validarEmail() {
  let email = document.getElementById('email').value;

  // confere se ta no formato certor
  let formato = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (formato.test(email) == false) {
    mostrarErro('email', 'Insira um e-mail válido');
    return false;
  }

  tirarErro('email');
  return true;
}
