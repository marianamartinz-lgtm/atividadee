const express = require("express");
const app = express();

const reservaRoutes = require("./routes/reservaRoutes");
const errorHandler = require("./middleware/errorHandler");

app.use(express.json());

// rotas
app.use("/api", reservaRoutes);

// handler global
app.use(errorHandler);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});