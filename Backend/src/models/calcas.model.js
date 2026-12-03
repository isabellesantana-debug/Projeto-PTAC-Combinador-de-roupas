
import prisma from "../lib/prisma.js";

export async function findAll() {
    return prisma.calca.findMany({
        where: { deletedAt: null }
    });
}

export async function findById(id) {
    return prisma.calca.findFirst({
        where: {
            id,
            deletedAt: null
        }
    });
}

export async function create(dados) {
    return prisma.calca.create({
        data: dados
    });
}

export async function update(id, dados) {
    const calca = await findById(id);

    if (!calca) return null;

    return prisma.calca.update({
        where: { id },
        data: dados
    });
}

export async function patch(id, dados) {
    return update(id, dados);
}

export async function remove(id) {
    const calca = await findById(id);

    if (!calca) return null;

    return prisma.calca.update({
        where: { id },
        data: { deletedAt: new Date() }
    });
}
