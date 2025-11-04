import 'dotenv/config'; 
import express from "express";
import connectDB from "./src/config/db.js";
import taskRoutes from "./src/routes/TaskRoutes.js";

const app = express();

// Middleware para interpretar JSON
app.use(express.json());

app.use("/api/tasks", taskRoutes);

const PORT = process.env.PORT || 3000;

// Conecta ao MongoDB e inicia o servidor
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
  });
});
