
import * as roupasService from "../services/roupas.service.js";

export async function listRoupas(req, res, next) {
  try {
    const roupas = await roupasService.findAll();

    res.json({
      data: roupas,
      meta: {
        total: roupas.length
      }
    });
  } catch (err) {
    next(err);
  }
}

export async function getRoupa(req, res, next) {
    try {
        const roupa = await roupasService.findById(req.params.id);

        if (!roupa) {
            return res.status(404).json({
                type: "NOT_FOUND",
                message: "Roupa não encontrada"
            });
        }

        res.json(roupa);
    } catch (err) {
        next(err);
    }
}

export async function createRoupa(req, res, next) {
    try {
        const roupa = await roupasService.create(req.body);
        res.status(201).json(roupa);
    } catch (err) {
        next(err);
    }
}

export async function updateRoupa(req, res, next) {
    try {
        const roupa = await roupasService.update(req.params.id, req.body);

        if (!roupa) {
            return res.status(404).json({
                type: "NOT_FOUND",
                message: "Roupa não encontrada"
            });
        }

        res.json(roupa);
    } catch (err) {
        next(err);
    }
}

export async function patchRoupa(req, res, next) {
    try {
        const roupa = await roupasService.patch(req.params.id, req.body);

        if (!roupa) {
            return res.status(404).json({
                type: "NOT_FOUND",
                message: "Roupa não encontrada"
            });
        }

        res.json(roupa);
    } catch (err) {
        next(err);
    }
}

export async function deleteRoupa(req, res, next) {
    try {
        const resultado = await roupasService.remove(req.params.id);

        if (!resultado) {
            return res.status(404).json({
                type: "NOT_FOUND",
                message: "Roupa não encontrada"
            });
        }

        res.status(204).end();
    } catch (err) {
        next(err);
    }
}
