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

// parte do cpf
function validarCpf() {
  let cpf = document.getElementById('cpf').value.replace(/[.\-]/g, '');

  if (cpf.length != 11 || isNaN(cpf)) {
    mostrarErro('cpf', 'O CPF precisa ter 11 números');
    return false;
  }

  // cpf com todos os numeros iguais nao pode
  if (/^(\d)\1+$/.test(cpf)) {
    mostrarErro('cpf', 'Insira um CPF válido');
    return false;
  }

  // primeiro numero
  let soma = 0;
  for (let i = 0; i < 9; i++) {
    soma += cpf[i] * (10 - i);
  }
  let digito1 = (soma * 10) % 11;
  if (digito1 == 10) digito1 = 0;

  // segundo numero
  soma = 0;
  for (let i = 0; i < 10; i++) {
    soma += cpf[i] * (11 - i);
  }
  let digito2 = (soma * 10) % 11;
  if (digito2 == 10) digito2 = 0;

  if (digito1 != cpf[9] || digito2 != cpf[10]) {
    mostrarErro('cpf', 'Insira um CPF válido');
    return false;
  }

  tirarErro('cpf');
  return true;
}

// data do nascimento
function validarNascimento() {
  let texto = document.getElementById('nascimento').value;
  let partes = texto.split('/');

  if (partes.length != 3 || partes[0].length != 2 || partes[1].length != 2 || partes[2].length != 4) {
    mostrarErro('nascimento', 'Use o formato dd/mm/aaaa');
    return false;
  }

  let dia = Number(partes[0]);
  let mes = Number(partes[1]);
  let ano = Number(partes[2]);

  // no javascript o mes comeca do 0, por isso o mes - 1
  let data = new Date(ano, mes - 1, dia);

  // se colocar 31/02 a data vira 02/03 sozinho, entao se mudou a data nao existe
  if (data.getDate() != dia || data.getMonth() != mes - 1 || data.getFullYear() != ano) {
    mostrarErro('nascimento', 'Essa data não existe');
    return false;
  }

  let hoje = new Date();
  if (data > hoje) {
    mostrarErro('nascimento', 'A data não pode ser no futuro');
    return false;
  }

  tirarErro('nascimento');
  return true;
}


// termos
function validarTermos() {
  let marcado = document.getElementById('termos').checked;

  if (marcado == false) {
    mostrarErro('termos', 'Você precisa aceitar os termos para se inscrever');
    return false;
  }

  tirarErro('termos');
  return true;
}


// eventos

// quando marca a caixa o erro some
document.getElementById('termos').addEventListener('change', validarTermos);

// quando sai do campo ja confere
document.getElementById('telefone').addEventListener('blur', validarTelefone);
document.getElementById('email').addEventListener('blur', validarEmail);
document.getElementById('cpf').addEventListener('blur', validarCpf);
document.getElementById('nascimento').addEventListener('blur', validarNascimento);

// quando clica em fazer inscricao confere tudo
document.getElementById('formulario').addEventListener('submit', function (evento) {
  evento.preventDefault(); // nao deixa a pagina recarregar

  let nascimentoOk = validarNascimento();
  let cpfOk = validarCpf();
  let emailOk = validarEmail();
  let telefoneOk = validarTelefone();
  let termosOk = validarTermos();

  if (nascimentoOk && cpfOk && emailOk && telefoneOk && termosOk) {
    alert('Inscrição feita com sucesso!');
  }
});
