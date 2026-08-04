export function criarItem(funcionario, onDelete) {
    const item = document.createElement("li");
    //3. colocar nome no <li>
    const texto = document.createElement("span");
    texto.textContent = funcionario.nome;

    const botao = document.createElement("button");
    botao.textContent = "X";

    //evento (sem onclick no html)
    botao.addEventListener("click", () => {
        onDelete(funcionario.id);
    });

    //4.adicionar na lista 
    item.appendChild(texto);
    item.appendChild(botao);

    return item;//4.adicionar na lista 
    item.appendChild(texto);
    item.appendChild(botao);

    return item;
}