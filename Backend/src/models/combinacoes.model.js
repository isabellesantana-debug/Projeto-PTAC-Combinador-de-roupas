
import prisma from "../lib/prisma.js";

export async function findAll() {
    return prisma.combinacao.findMany();
}

export async function findById(id) {
    return prisma.combinacao.findUnique({
        where: { id }
    });
}

export async function create(dados) {
    return prisma.combinacao.create({
        data: dados
    });
}

export async function remove(id) {
    const combinacao = await findById(id);

    if (!combinacao) return null;

    return prisma.combinacao.delete({
        where: { id }
    });
}
