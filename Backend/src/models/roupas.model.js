
import prisma from "../lib/prisma.js";

export async function findAll() {
    return prisma.roupa.findMany({
        orderBy: {
            createdAt: "desc"
        }
    });
}

export async function findById(id) {
    return prisma.roupa.findUnique({
        where: { id }
    });
}

export async function create(dados) {
    return prisma.roupa.create({
        data: dados
    });
}

export async function update(id, dados) {
    return prisma.roupa.update({
        where: { id },
        data: dados
    });
}

export async function patch(id, dados) {
    return update(id, dados);
}

export async function remove(id) {
    return prisma.roupa.delete({
        where: { id }
    });
}
