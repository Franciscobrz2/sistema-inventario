import { db } from "../config/db.js";
import { v4 as uuid } from "uuid";
export const supplierRepository = {
    getAll: async (filter) => {
        const supplierFilter = filter ? `WHERE name LIKE '%${filter}%'` : '';
        const [resultSupplier] = await db.execute('SELECT * FROM supplier ' + supplierFilter);
        return resultSupplier

    },
    getById: async (id, filter) => {
        const supplierFilter = filter ? `WHERE name LIKE '%${filter}%'` : '';
        const [resultSupplier] = await db.execute('SELECT * FROM supplier WHERE id = ? ' + supplierFilter, [id]);
        return resultSupplier[0];
    },
    create: async (data) => {
        const id = uuid();
        const [resultSupplier] = await db.execute(
            `INSERT INTO supplier 
            (id, name, contact_name, phone, email, author_id) 
            VALUES (?, ?, ?, ?, ?, ?)`, 
        [id, data.name, data.contact_name, data.phone, data.email, data?.author_id || null]);
        return resultSupplier;
    },
    update: async (id, data) => {
        const [resultSupplier] = await db.execute(
            `UPDATE supplier 
            SET name = ?, contact_name = ?, phone = ?, email = ?, author_id = ? 
            WHERE id = ?`, 
        [data.name, data.contact_name, data.phone, data.email, data?.author_id || null, id]);
        return resultSupplier;
    },
    delete: async (id) => {
        const [resultSupplier] = await db.execute('DELETE FROM supplier WHERE id = ?', [id]);
        return resultSupplier;

    }
}