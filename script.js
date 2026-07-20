const funcionarios = document.getElementById("listadefuncionarios");

//Faz uma requisição GET para a api externa buscar todos os funcionarios 
fetch("https://crudcrud.com/api/e65641287c1a4c959a7d8202051d2ab9/funcionarios")
.then(resposta => resposta.json()) //Converte o corpo da resposta  em JSON
.then((listadefuncionarios) => {
        //itera sobre cada funcionario no array
    listadefuncionarios.forEach(funcionario => {
        //cria um novo elemento  na lista (<li>) para cada funcionario
        const item = document.createElement("li");
        //Define o conteudo HTML do item, incluindo descrição e botão
        item.innerHTML = `${funcionario.descricao} <button onclick ="remove('${funcionario._id}')">X</button>`;
        //Adiciona o novo item à lista de tarefas do html
        funcionarios.appendChild(item);
    });
});
// Adiciona um ouvinte de evento de click no botão "Adicionar"
document.getElementById("add").addEventListener("click", () => {
//Pega adescrição que o usuario digitou
    const descricao = document.getElementById("nome").value;
    //Faz uma requisição Post para a Api externa para criar o funcionario
    fetch("https://crudcrud.com/api/e65641287c1a4c959a7d8202051d2ab9/funcionarios", {
        //definimos como POST, mas podemos usar GET, POST, PUT e DELETE
        method: "POST",
        //Define os cabeçalhos da requisição com o tipo do conteudo json 
        headers: {
            "Content-Type": "application/json"
        },
        //converte um objeto JS para uma string json 
        body: JSON.stringify({descricao : descricao})
    })
    .then(resposta => resposta.json())
    .then((funcionario) => {
        const item = document.createElement("li");
        item.innerHTML=`${funcionario.descricao}<button onclick="remove('${funcionario._id}')">X</button>`;
        
        funcionarios.appendChild(item);
    })
});

function remove(id, item) {
    console.log(id);

    fetch(`https://crudcrud.com/api/e65641287c1a4c959a7d8202051d2ab9/funcionarios/${id}`, {
        method:"DELETE"
    })  
        .then(res => {
            console.log("Deletado com sucesso")
        })
}
