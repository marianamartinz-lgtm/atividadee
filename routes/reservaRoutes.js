const express = require("express");
const router = express.Router();
const reservaController = require("../controllers/reservaController");

router.post("/reserva", reservaController.reservar);

module.exports = router;