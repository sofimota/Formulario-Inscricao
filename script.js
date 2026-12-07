const emailInput = document.querySelector("input[type='email']");
const mensagemEmail = document.querySelector("#erro-email");

emailInput.addEventListener("input", () => {
    const value = emailInput.value;
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const caracteresProibidos = "*/-+;:.~´!#$%¨&*()[]{}?°ºª`";
    
    let temProibido = false;
    for (let i = 0; i < value.length; i++) {
        if (caracteresProibidos.includes(value[i])) {
            temProibido = true;
            break;
        }
    }

    if (temProibido) {
        emailInput.classList.add("invalido");
        emailInput.classList.remove("valido");
        mensagemEmail.textContent = "E-mail inválido, retire o caractere especial.";
    } else if (emailRegex.test(value)) {
        emailInput.classList.add("valido");
        emailInput.classList.remove("invalido");
        mensagemEmail.textContent = "E-mail válido!";
    } else if (value.length > 0) {
        emailInput.classList.add("invalido");
        emailInput.classList.remove("valido");
        mensagemEmail.textContent = "Digite um e-mail completo (ex: nome@email.com).";
    } else {
        emailInput.classList.remove("valido", "invalido");
        mensagemEmail.textContent = "";
    }
});

const telefoneInput = document.querySelector("input[type='tel']");
const mensagemTelefone = document.querySelector("#erro-telefone");

telefoneInput.addEventListener("input", () => {
    const value = telefoneInput.value;
    let qtdNumeros = 0;
    let temLetra = false;

    for (let i = 0; i < value.length; i++) {
        if (value[i] >= '0' && value[i] <= '9') {
            qtdNumeros++;
        } else if (value[i] !== ' ' && value[i] !== '(' && value[i] !== ')' && value[i] !== '-') {
            temLetra = true;
        }
    }

    if (qtdNumeros > 11) {
        telefoneInput.value = value.substring(0, value.length - 1);
        return;
    }

    if (temLetra) {
        telefoneInput.classList.add("invalido");
        telefoneInput.classList.remove("valido");
        mensagemTelefone.textContent = "Não pode conter letras.";
    } else if (qtdNumeros > 0 && qtdNumeros < 10) {
        telefoneInput.classList.add("invalido");
        telefoneInput.classList.remove("valido");
        mensagemTelefone.textContent = "Digite o número completo (10 ou 11 dígitos).";
    } else if (qtdNumeros === 10 || qtdNumeros === 11) {
        telefoneInput.classList.add("valido");
        telefoneInput.classList.remove("invalido");
        mensagemTelefone.textContent = "Telefone válido!";
    } else {
        telefoneInput.classList.remove("valido", "invalido");
        mensagemTelefone.textContent = "";
    }
});

function validarCPF(cpf) {
    let numeros = "";
    for (let i = 0; i < cpf.length; i++) {
        if (cpf[i] >= '0' && cpf[i] <= '9') {
            numeros = numeros + cpf[i];
        }
    }

    if (numeros.length !== 11) {
        return false;
    }

    if (numeros === '00000000000' || numeros === '11111111111' || numeros === '22222222222' || 
        numeros === '33333333333' || numeros === '44444444444' || numeros === '55555555555' || 
        numeros === '66666666666' || numeros === '77777777777' || numeros === '88888888888' || 
        numeros === '99999999999') {
        return false;
    }

    let soma = 0;
    for (let i = 0; i < 9; i++) {
        soma = soma + Number(numeros[i]) * (10 - i);
    }
    let resto = (soma * 10) % 11;
    if (resto === 10 || resto === 11) {
        resto = 0;
    }
    if (resto !== Number(numeros[9])) {
        return false;
    }

    soma = 0;
    for (let i = 0; i < 10; i++) {
        soma = soma + Number(numeros[i]) * (11 - i);
    }
    resto = (soma * 10) % 11;
    if (resto === 10 || resto === 11) {
        resto = 0;
    }
    if (resto !== Number(numeros[10])) {
        return false;
    }

    return true;
}

const cpfInput = document.querySelectorAll("input[type='text']")[2];
const mensagemCpf = document.querySelector("#erro-cpf");

cpfInput.addEventListener("input", () => {
    const value = cpfInput.value;

    if (validarCPF(value)) {
        cpfInput.classList.add("valido");
        cpfInput.classList.remove("invalido");
        mensagemCpf.textContent = "CPF válido!";
    } else if (value.length > 0) {
        cpfInput.classList.add("invalido");
        cpfInput.classList.remove("valido");
        mensagemCpf.textContent = "CPF inválido (verifique os dígitos).";
    } else {
        cpfInput.classList.remove("valido", "invalido");
        mensagemCpf.textContent = "";
    }
});

const dataInput = document.querySelectorAll("input[type='text']")[1];
const mensagemData = document.querySelector("#erro-data");

dataInput.addEventListener("input", () => {
    const value = dataInput.value.trim();
    const partes = value.split('/');
    
    let dataValida = false;
    if (partes.length === 3) {
        const dia = Number(partes[0]);
        const mes = Number(partes[1]);
        const ano = Number(partes[2]);

        if (!isNaN(dia) && !isNaN(mes) && !isNaN(ano)) {
            const dataDigitada = new Date(ano, mes - 1, dia);
            const hoje = new Date();

            if (dataDigitada.getDate() === dia && 
                dataDigitada.getMonth() === mes - 1 && 
                dataDigitada.getFullYear() === ano && 
                dataDigitada <= hoje) {
                dataValida = true;
            }
        }
    }

    if (dataValida) {
        dataInput.classList.add("valido");
        dataInput.classList.remove("invalido");
        mensagemData.textContent = "Data de nascimento válida!";
    } else if (value.length > 0) {
        dataInput.classList.add("invalido");
        dataInput.classList.remove("valido");
        mensagemData.textContent = "Data inválida ou no futuro (use DD/MM/AAAA).";
    } else {
        dataInput.classList.remove("valido", "invalido");
        mensagemData.textContent = "";
    }
});