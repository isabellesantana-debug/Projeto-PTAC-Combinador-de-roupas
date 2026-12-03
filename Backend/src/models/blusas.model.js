
import prisma from "../lib/prisma.js";

export async function findAll() {
    return prisma.blusa.findMany({
        where: { deletedAt: null }
    });
}

export async function findById(id) {
    return prisma.blusa.findFirst({
        where: {
            id,
            deletedAt: null
        }
    });
}

export async function create(dados) {
    return prisma.blusa.create({
        data: dados
    });
}

export async function update(id, dados) {
    const blusa = await findById(id);

    if (!blusa) return null;

    return prisma.blusa.update({
        where: { id },
        data: dados
    });
}

export async function patch(id, dados) {
    return update(id, dados);
}

export async function remove(id) {
    const blusa = await findById(id);

    if (!blusa) return null;

    return prisma.blusa.update({
        where: { id },
        data: { deletedAt: new Date() }
    });
}
