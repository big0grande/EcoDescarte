const mongoose = require("mongoose");

async function connectDatabase() {

    try {

        const mongoURI =
            process.env.MONGODB_URI ||
            "mongodb://127.0.0.1:27017/ecodescarte";

        await mongoose.connect(
            mongoURI
        );

        console.log(
            "MongoDB conectado com sucesso."
        );

    } catch (error) {

        console.error(
            "Erro ao conectar ao MongoDB:"
        );

        console.error(error);

        process.exit(1);
    }
}

module.exports = connectDatabase;