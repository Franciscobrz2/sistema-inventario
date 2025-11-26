import { db } from "../config/db.js";
import { v4 as uuid } from "uuid";
export const saleRepository = {
    getAll: async (filter) => {
        const saleFilter = filter ? `WHERE client_id LIKE '%${filter}%'` : '';
        const [resultSale] = await db.execute('SELECT * FROM sale ' + saleFilter);
        return resultSale

    },
    getById: async (id, filter) => {
        const saleFilter = filter ? `WHERE client_id LIKE '%${filter}%'` : '';
        const [resultSale] = await db.execute('SELECT * FROM sale WHERE id = ? ' + saleFilter, [id]);
        return resultSale[0];
    },
    create: async (data) => {
        const id = uuid();
        const [resultSale] = await db.execute(
            `INSERT INTO sale 
            (id, client_id, author_id) 
            VALUES (?, ?, ?)`, 
        [id, data.client_id, data?.author_id || null]);
        return resultSale;
    },
    update: async (id, data) => {
        const [resultSale] = await db.execute(
            `UPDATE sale 
            SET client_id = ?, author_id = ? 
            WHERE id = ?`, 
        [data.client_id, data?.author_id || null, id]);
        return resultSale;
    },
    delete: async (id) => {
        const [resultSale] = await db.execute('DELETE FROM sale WHERE id = ?', [id]);
        return resultSale;

    }
}