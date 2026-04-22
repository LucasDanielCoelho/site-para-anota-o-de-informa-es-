const express = require("express");
const app = express();

app.use(express.json());

let usuarios = [];

app.post("/cadastro", (req, res) => {
  usuarios.push(req.body);
  res.send("OK");
});

app.get("/admin", (req, res) => {
  res.json(usuarios);
});

app.listen(3000, () => console.log("Rodando"));