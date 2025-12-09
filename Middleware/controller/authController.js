const authService = require("../services/authService");

const authController = {
  async login(req, res) {
    try {
      const resultado = await authService.login(req.body);
      if (resultado.error) {
        return res.status(401).json({ error: resultado.error });
      }
      res.json(resultado);
    } catch (error) {
      console.error("Error en authController:", error);
      res.status(500).json({ error: "Error al iniciar sesión" });
    }
  },

  async register(req, res) {
    try {
      const usuario = await authService.register(req.body);
      res.status(201).json({ mensaje: "Registro exitoso", usuario });
    } catch (error) {
      console.error("Error en register:", error);
      res.status(500).json({ error: "Error al registrar el usuario" });
    }
  },
  async prueba(req, res) {
        try {
            // Aquí podrías acceder a req.user si usas middleware de autenticación
            res.json({ mensaje: "Acceso autorizado a la ruta protegida" });
        } catch (error) {
            console.error("Error en prueba:", error);
            res.status(500).json({ error: "Error en la ruta protegida" });
        }
    }

};

module.exports = authController;