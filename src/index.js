import cors from "cors";
import express from "express";

const app = express();

app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:3001",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type"],
  }),
);

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

let nextId = 1;
const jogos = [];

app.post("/jogos", (req, res) => {
  const { nome, categoria } = req.body;
  const novoJogo = { id: nextId++, nome, categoria };
  jogos.push(novoJogo);
  res.status(201).json(novoJogo);
});

app.delete("/jogos/:id", (req, res) => {
  const { id } = req.params;
  const index = jogos.findIndex((jogo) => jogo.id === parseInt(id));
  if (index !== -1) {
    jogos.splice(index, 1);
    res.status(204).send();
  } else {
    res.status(404).send("Jogo não encontrado");
  }
});

app.put("/jogos/:id", (req, res) => {
  const { id } = req.params;
  const { nome, categoria } = req.body;
  console.log(req.body);

  const jogo = jogos.find((j) => j.id === parseInt(id));

  if (!jogo) {
    return res.status(404).send("Jogo não encontrado");
  }
  if (nome !== undefined) {
    jogo.nome = nome;
  }
  if (categoria !== undefined) {
    jogo.categoria = categoria;
  }
  res.json(jogo);
});

app.get("/jogos", (req, res) => {
  res.json(jogos);
});
