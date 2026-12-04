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