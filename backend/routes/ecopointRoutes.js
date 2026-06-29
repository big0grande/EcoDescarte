const express = require("express");

const router = express.Router();

const {
    getAllEcopoints,
    getEcopointById,
    createEcopoint,
    updateEcopoint,
    deleteEcopoint
} = require(
    "../controllers/ecopointController"
);

/*
|--------------------------------------------------------------------------
| GET - TODOS OS ECOPONTOS
|--------------------------------------------------------------------------
*/

router.get(
    "/",
    getAllEcopoints
);

/*
|--------------------------------------------------------------------------
| GET - ECOPONTO POR ID
|--------------------------------------------------------------------------
*/

router.get(
    "/:id",
    getEcopointById
);

/*
|--------------------------------------------------------------------------
| POST - CRIAR ECOPONTO
|--------------------------------------------------------------------------
*/

router.post(
    "/",
    createEcopoint
);

/*
|--------------------------------------------------------------------------
| PUT - ATUALIZAR ECOPONTO
|--------------------------------------------------------------------------
*/

router.put(
    "/:id",
    updateEcopoint
);

/*
|--------------------------------------------------------------------------
| DELETE - REMOVER ECOPONTO
|--------------------------------------------------------------------------
*/

router.delete(
    "/:id",
    deleteEcopoint
);

module.exports = router;