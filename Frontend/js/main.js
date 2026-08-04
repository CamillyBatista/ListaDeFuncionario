import { getFuncionarios, addFuncionario, deleteFuncionario } from "./api.js";
import { criarItem } from "./utils.js";
import { Funcionario } from "./classes.js";




const lista = document.getElementById("listadefuncionarios");
const input = document.getElementById("nome");
const botaoAdd = document.getElementById("add");
    

//carregar lista
function carregarFuncionario() {
    getFuncionarios().then(dados => {
        
        lista.innerHTML = "";

        //programação funcional
        dados.map(dado => new Funcionario(dado.id, dado.nome))
            .forEach(funcionario => {
                
                const item = criarItem(funcionario, handleDelete);
                lista.appendChild(item);
            });
    });
}

botaoAdd.addEventListener("click", () => {
    const nome = input.value;

    addFuncionario(nome).then(()=> {
        carregarFuncionario();
    });

    input.value = "";
})
    
  //deletar
  function handleDelete(id) {
    deleteFuncionario(id).then(() => {
        carregarFuncionario();
    });
  }

  //iniciar 
  carregarFuncionario();