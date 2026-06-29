const Ecopoint =
    require("../models/Ecopoint");

async function getAllEcopoints(req, res, next) {

    try {

        const { search, category } = req.query;

        const query = {};

        if (search && search.trim() !== "") {

            query.$or = [
                {
                    name: {
                        $regex: search,
                        $options: "i"
                    }
                },
                {
                    district: {
                        $regex: search,
                        $options: "i"
                    }
                },
                {
                    address: {
                        $regex: search,
                        $options: "i"
                    }
                }
            ];
        }

        if (category && category.trim() !== "") {

            query.acceptedItems = {
                $in: [
                    new RegExp(`^${category}$`, "i")
                ]
            };
        }

        const ecopoints = await Ecopoint.find(query);

        return res.status(200).json({
            success: true,
            data: ecopoints
        });

    } catch (error) {

        next(error);

    }

}

async function getEcopointById(
    req,
    res,
    next
) {

    try {

        const { id } =
            req.params;

        const ecopoint =
            await Ecopoint.findById(id);

        if (!ecopoint) {

            return res.status(404).json({
                success: false,
                message:
                    "Ecoponto não encontrado."
            });
        }

        return res.status(200).json({
            success: true,
            data: ecopoint
        });

    } catch (error) {

        next(error);
    }
}

async function createEcopoint(
    req,
    res,
    next
) {

    try {

        const ecopoint =
            await Ecopoint.create(
                req.body
            );

        return res.status(201).json({
            success: true,
            data: ecopoint
        });

    } catch (error) {

        next(error);
    }
}

async function updateEcopoint(
    req,
    res,
    next
) {

    try {

        const { id } =
            req.params;

        const ecopoint =
            await Ecopoint.findByIdAndUpdate(
                id,
                req.body,
                {
                    new: true,
                    runValidators: true
                }
            );

        if (!ecopoint) {

            return res.status(404).json({
                success: false,
                message:
                    "Ecoponto não encontrado."
            });
        }

        return res.status(200).json({
            success: true,
            data: ecopoint
        });

    } catch (error) {

        next(error);
    }
}

async function deleteEcopoint(
    req,
    res,
    next
) {

    try {

        const { id } =
            req.params;

        const ecopoint =
            await Ecopoint.findByIdAndDelete(
                id
            );

        if (!ecopoint) {

            return res.status(404).json({
                success: false,
                message:
                    "Ecoponto não encontrado."
            });
        }

        return res.status(200).json({
            success: true,
            message:
                "Ecoponto removido com sucesso."
        });

    } catch (error) {

        next(error);
    }
}

module.exports = {
    getAllEcopoints,
    getEcopointById,
    createEcopoint,
    updateEcopoint,
    deleteEcopoint
};