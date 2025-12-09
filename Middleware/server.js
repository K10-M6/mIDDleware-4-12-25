const express = require('express');
const app = express();
const authRoutes = require("./routes/authRoutes");
const cors = require('cors');

app.use(cors({
  origin: "*",//enlace del frontend
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: (['Content-Type'], "authorization")
}));

app.use(express.json());
app.use("/api", authRoutes); // Aquí ya estás usando las rutas correctamente

app.listen(4000, () => {
  console.log('Server is running on port 4000');
});