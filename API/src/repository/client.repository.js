import { db } from "../config/db.js";
import { v4 as uuid } from "uuid";
export const clientRepository = {
    getAll: async (filter) => {
        const clientFilter = filter ? `WHERE name LIKE '%${filter}%'` : '';
        const [resultClient] = await db.execute('SELECT * FROM client ' + clientFilter);
        return resultClient

    },
    getById: async (id, filter) => {
        const clientFilter = filter ? `WHERE name LIKE '%${filter}%'` : '';
        const [resultClient] = await db.execute('SELECT * FROM client WHERE id = ? ' + clientFilter, [id]);
        return resultClient[0];
    },
    create: async (data) => {
        const id = uuid();
        const [resultClient] = await db.execute('INSERT INTO client (id, name, email, phone, created_at, updated_at) VALUES (?, ?, ?, ?, NOW(), NOW())', [id, data.name, data.email, data.phone]);
        return resultClient;
    },
    update: async (id, data) => {
        const [resultClient] = await db.execute('UPDATE client SET name = ?, email = ?, phone = ?, updated_at = NOW() WHERE id = ?', [data.name, data.email, data.phone, id]);
        return resultClient;
    },
    delete: async (id) => {
        const [resultClient] = await db.execute('DELETE FROM client WHERE id = ?', [id]);
        return resultClient;

    }
}