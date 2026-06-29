require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDatabase =
    require("./config/database");

const ecopointRoutes =
    require("./routes/ecopointRoutes");

const errorHandler =
    require("./middleware/errorHandler");

const app = express();

const PORT =
    process.env.PORT || 3000;

/*
|--------------------------------------------------------------------------
| CONEXÃO MONGODB
|--------------------------------------------------------------------------
*/

connectDatabase();

/*
|--------------------------------------------------------------------------
| MIDDLEWARES
|--------------------------------------------------------------------------
*/

app.use(express.json());

app.use(cors());

/*
|--------------------------------------------------------------------------
| ROTAS
|--------------------------------------------------------------------------
*/

app.get("/", (req, res) => {

    res.json({
        success: true,
        message: "API EcoDescarte funcionando."
    });
});

app.use(
    "/api/ecopoints",
    ecopointRoutes
);

/*
|--------------------------------------------------------------------------
| ERROR HANDLER
|--------------------------------------------------------------------------
*/

app.use(errorHandler);

/*
|--------------------------------------------------------------------------
| SERVIDOR
|--------------------------------------------------------------------------
*/

app.listen(PORT, () => {

    console.log(
        `Servidor executando em http://localhost:${PORT}`
    );
});