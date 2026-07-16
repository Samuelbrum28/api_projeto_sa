const express = require("express");

const loggerMiddleware = require("./middlewares/loggerMiddleware");
const restauranteRoutes = require("./routes/restauranteRoutes");
const pontosTuristicosRoutes = require("./routes/pontosTuristicosRoutes");

const app = express();

app.use(express.json());
app.use(loggerMiddleware);

app.use(restauranteRoutes);
app.use(pontosTuristicosRoutes);

module.exports = app;
