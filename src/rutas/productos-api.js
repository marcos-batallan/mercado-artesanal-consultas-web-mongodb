const express = require("express");
const { validarProducto } = require("../middleware/productos");
const { validarCambioProducto } = require("../middleware/cambios-productos");
function crearRouterProductosApi(controlador) {
  const router = express.Router();
  router.get("/", controlador.listarApi);
  router.get("/consulta", controlador.consultarApi);
  router.get("/:id", controlador.obtenerApi);
  router.post("/", validarProducto, controlador.crearApi);
  router.delete("/:id", controlador.eliminarApi);
  router.put(
    "/:id",
    validarProducto,
    validarCambioProducto,
    controlador.reemplazarApi,
  );
  router.patch("/:id", validarCambioProducto, controlador.actualizarApi);
  return router;
}
module.exports = { crearRouterProductosApi };
