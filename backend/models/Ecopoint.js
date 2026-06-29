const mongoose = require("mongoose");

const OFFICIAL_CATEGORIES = [
    "Celulares",
    "Pilhas",
    "Baterias",
    "Computadores",
    "Notebooks",
    "Monitores",
    "Cabos",
    "Carregadores",
    "Impressoras"
];

const EcopointSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            minlength: 3,
            maxlength: 100,
            trim: true
        },

        address: {
            type: String,
            required: true,
            minlength: 5,
            maxlength: 200,
            trim: true
        },

        district: {
            type: String,
            required: true,
            trim: true
        },

        city: {
            type: String,
            default: "Ji-Paraná",
            trim: true
        },

        state: {
            type: String,
            default: "RO",
            trim: true
        },

        phone: {
            type: String,
            required: true,
            trim: true
        },

        openingHours: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            required: true,
            trim: true
        },

        guidelines: {
            type: String,
            required: true,
            trim: true
        },

        acceptedItems: {
            type: [String],
            required: true,

            validate: {
                validator(items) {

                    return (
                        Array.isArray(items) &&
                        items.length > 0 &&
                        items.every(item =>
                            OFFICIAL_CATEGORIES.includes(item)
                        )
                    );

                },

                message: "Categorias inválidas."
            }
        },

        latitude: {
            type: Number,
            required: true
        },

        longitude: {
            type: Number,
            required: true
        },

        image: {
            type: String,
            default: "/assets/images/default-ecopoint.jpg"
        },

        status: {
            type: String,
            enum: [
                "ABERTO",
                "FECHADO"
            ],
            default: "ABERTO"
        }
    },
    {
        timestamps: true
    }
);

EcopointSchema.index({
    name: 1
});

EcopointSchema.index({
    district: 1
});

module.exports =
    mongoose.model(
        "Ecopoint",
        EcopointSchema
    );