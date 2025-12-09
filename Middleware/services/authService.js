const bcrypt = require('bcryptjs');
const { PrismaClient } = require('@prisma/client');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const prisma = new PrismaClient();

const authService = {
  async register(data) {
    const { nombre, email, password } = data;
    const datoencriptado = await bcrypt.hash(password, 10);

    const usuario = await prisma.usuario.create({
      data: {
        nombre,
        email,
        password: datoencriptado,
      },
    });

    return usuario;
  },

 async login(data) {
  try {
    const { email, password } = data;

    const usuarioEncontrado = await prisma.usuario.findUnique({
      where: { email }
    });

    if (!usuarioEncontrado) {
      return { error: "Usuario no encontrado" };
    }

    const desencriptado = await bcrypt.compare(password, usuarioEncontrado.password);

    if (!desencriptado) {
      return { error: "Credenciales incorrectas" };
    }

    const token = jwt.sign(
      { id: usuarioEncontrado.id, email: usuarioEncontrado.email },
      process.env.JWT_SECRET || "clave_secreta_segura",
      { expiresIn: "1h" }
    );

    return {
      mensaje: "Login exitoso",
      token,
      usuario: {
        id: usuarioEncontrado.id,
        nombre: usuarioEncontrado.nombre,
        email: usuarioEncontrado.email
      }
    };
  } catch (error) {
    console.error("Error en login:", error);
    return { error: "Error interno del servidor" };
  }
}
};

module.exports = authService;