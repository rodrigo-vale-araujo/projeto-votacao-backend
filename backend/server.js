const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
const candidates = [
  {
    id: 1,
    name: "Pão carioquinha com ovo mexido e café",
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=800",
    votes: 0,
  },
  {
    id: 2,
    name: "Cuscuz com ovo e café",
    image: "https://images.unsplash.com/photo-1673960802455-ec189a6207e5?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    votes: 0,
  },
  {
    id: 3,
    name: "Tapioca recheada com café",
    image: "https://images.unsplash.com/photo-1676515231566-eb804ac487c1?q=80&w=1043&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    votes: 0,
  },
];

let votedUsers = new Set();

app.get("/candidates", (req, res) => {
  res.json(candidates);
});

app.post("/vote", (req, res) => {
  const { candidateId, userId } = req.body;

  if (!candidateId || !userId) {
    return res.status(400).json({ message: "Dados inválidos" });
  }

  if (votedUsers.has(userId)) {
    return res.status(400).json({ message: "Usuário já votou" });
  }

  const candidate = candidates.find((c) => c.id === candidateId);

  if (!candidate) {
    return res.status(404).json({ message: "Opção não encontrada" });
  }

  candidate.votes += 1;
  votedUsers.add(userId);

  return res.json({ message: "Voto realizado com sucesso" });
});

app.get("/results", (req, res) => {
  const sorted = [...candidates].sort((a, b) => b.votes - a.votes);
  res.json(sorted);
});

app.post("/reset", (req, res) => {
  candidates.forEach((c) => (c.votes = 0));
  votedUsers.clear();

  res.json({ message: "Votos resetados com sucesso" });
});

const PORT = process.env.PORT || 5000;

app.get("/", (req, res) => {
  res.send("API de votação online 🚀");
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});