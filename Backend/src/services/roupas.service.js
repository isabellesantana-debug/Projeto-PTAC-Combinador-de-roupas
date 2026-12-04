
import * as roupasModel from "../models/roupas.model.js";

export async function findAll() {
    return roupasModel.findAll();
}

export async function findById(id) {
    return roupasModel.findById(id);
}

export async function create(dados) {
    return roupasModel.create({
        ...dados,
        estampa: dados.estampa?.trim() || "Lisa"
    });
}

export async function update(id, dados) {
    const roupa = await roupasModel.findById(id);

    if (!roupa) return null;

    return roupasModel.update(id, {
        ...dados,
        estampa: dados.estampa?.trim() || "Lisa"
    });
}

export async function patch(id, dados) {
    const roupa = await roupasModel.findById(id);

    if (!roupa) return null;

    const dadosAtualizados = { ...dados };

    if (dadosAtualizados.estampa !== undefined) {
        dadosAtualizados.estampa =
            dadosAtualizados.estampa.trim() || "Lisa";
    }

    return roupasModel.patch(id, dadosAtualizados);
}

export async function remove(id) {
    const roupa = await roupasModel.findById(id);

    if (!roupa) return null;

    return roupasModel.remove(id);
}
