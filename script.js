//1.ouvir o evento de quando o usuario sair do campo de Cep
document.getElementById("cep").addEventListener("blur", (evento) => {
    const elemento = evento.target;
    const cepInformado = elemento.value;
    // Recuperar o numero do localStorage
    const numeroSalvo = localStorage.getItem("numero");
    if (numeroSalvo) {
        document.getElementById("numero").value = numeroSalvo;
    }

    // 1. Validar se o cep tem 8 dígitos
    if (!(cepInformado.length === 8)) return;
    //se o cep mudou, limpar o campo numero
     const cepSalvo = localStorage.getItem("cep");
     if (cepSalvo !== cepInformado) {
        document.getElementById("numero").value = "";
     }

    // 2. Fazer a requisição para o viacep
    fetch(`https://viacep.com.br/ws/${cepInformado}/json/`)
        .then(response => response.json())
        .then(dados => {
            if (!dados.erro) {
                document.getElementById("logradouro").value = dados.logradouro;
                document.getElementById("bairro").value = dados.bairro;
                document.getElementById("cidade").value = dados.localidade;
                document.getElementById("estado").value = dados.uf;
                document.getElementById("numero").focus();

                // Salvar os dados no localStorage
                localStorage.setItem("logradouro", dados.logradouro);
                localStorage.setItem("bairro", dados.bairro);
                localStorage.setItem("cidade", dados.localidade);
                localStorage.setItem("estado", dados.uf);
            } else {
                console.log("CEP não encontrado");
            }
        })
        .catch(erro => console.log("Erro ao buscar o CEP", erro));
         // Salvar o cep no localStorage
        localStorage.setItem("cep", cepInformado);
});
// Recuperar o cep e numero do localStorage
document.getElementById("cep").value = localStorage.getItem("cep");
if (localStorage.getItem("cep")) {
    document.getElementById("cep").dispatchEvent(new Event("blur"));
}
document.getElementById("numero").addEventListener("blur", (evento) => {
    localStorage.setItem("numero", document.getElementById("numero").value);
});


// botão salvar e recuperar os dados do formulário no localStorage
document.getElementById("salvar").addEventListener("click", () => {
    localStorage.setItem("cep", document.getElementById("cep").value);
    localStorage.setItem("logradouro", document.getElementById("logradouro").value);
    localStorage.setItem("bairro", document.getElementById("bairro").value);
    localStorage.setItem("cidade", document.getElementById("cidade").value);
    localStorage.setItem("estado", document.getElementById("estado").value);
    localStorage.setItem("numero", document.getElementById("numero").value);
});

// botão limpar todas as informações do formulário e do localStorage
document.getElementById("limpar").addEventListener("click", () => {
    const confirmacao = confirm("Tem certeza que deseja limpar todas as informações?");
    if (!confirmacao) return;// se o usuario clicar em cancelar, não faz nada
    // limpar os campos do formulário
    document.getElementById("cep").value = "";
    document.getElementById("logradouro").value = "";
    document.getElementById("bairro").value = "";
    document.getElementById("cidade").value = "";
    document.getElementById("estado").value = "";
    document.getElementById("numero").value = "";
    // limpar o localStorage
    localStorage.removeItem("cep");
    localStorage.removeItem("logradouro");
    localStorage.removeItem("bairro");
    localStorage.removeItem("cidade");
    localStorage.removeItem("estado");
    localStorage.removeItem("numero");
    document.getElementById("cep").focus();
    
}
);