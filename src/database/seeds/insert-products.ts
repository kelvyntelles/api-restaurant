import { Knex } from "knex";

export async function seed(knex: Knex): Promise<void> {
    await knex("products").del();

    await knex("products").insert([
        { name: "Isca de frango", price: 45 },
        { name: "Isca de peixe", price: 48 },
        { name: "Contra filé com fritas", price: 60 },
        { name: "Executivo de frando grelhado", price: 36 },
        { name: "Executivo de tilápia grelhada", price: 39 },
        { name: "Coca cola zero 350ml", price: 7.5 },
        { name: "Suco de laranja 500ml", price: 10 },
    ]);
};
