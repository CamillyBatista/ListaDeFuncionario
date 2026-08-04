import express from 'express'
import { json } from "express";
import cors from 'cors'

const app = express()
app.use (cors())
app.use(express.json())

let funcionarios = []

app.post('/funcionarios', (req, res) => {
    const novoFuncionario = {
        id: Date.now(),
        nome: req.body.nome
    };
    funcionarios.push(novoFuncionario);
    res.status(201).json(novoFuncionario);
});
app.get('/funcionarios', (req, res) => {
    res.json(funcionarios)
})

app.delete("/funcionarios/:id", (req, res) => {
    console.log("bateu no DELETE", req.params.id);

    const id = Number(req.params.id);

    funcionarios = funcionarios.filter(f => f.id !== id);

    res.status(204).send();
});

app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000")
}
)
