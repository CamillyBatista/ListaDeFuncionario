//api.js

const URL = "http://localhost:3000/funcionarios";

export function getFuncionarios() {
    return fetch(URL) //faz requisição GET 
        .then(res => res.json ());    
}

export function addFuncionario(nome){
    return fetch (URL, {
        method: "POST", // diz que é envio de dados 
        headers:{
            "Content-Type": "application/json" //formato json
        },
        body: JSON.stringify({ nome }) 
    });
}

export function deleteFuncionario(id){
    return fetch(`${URL}/${id}`, {
        method: "DELETE" //DELETAR PELO ID
    });
}