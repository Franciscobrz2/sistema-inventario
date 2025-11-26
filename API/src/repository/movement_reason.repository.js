import { db } from "../config/db.js";
import { v4 as uuid } from "uuid";
export const movementReasonRepository = {
    getAll: async (filter) => {
        const movementReasonFilter = filter ? `WHERE name LIKE '%${filter}%'` : '';
        const [resultReason] = await db.execute('SELECT * FROM movement_reason ' + movementReasonFilter);
        return resultReason

    },
    getById: async (id, filter) => {
        const movementReasonFilter = filter ? `WHERE name LIKE '%${filter}%'` : '';
        const [resultReason] = await db.execute('SELECT * FROM movement_reason WHERE id = ? ' + movementReasonFilter, [id]);
        return resultReason[0];
    },
    create: async (data) => {
        const id = uuid();
        const [resultReason] = await db.execute(
            `INSERT INTO movement_reason 
            (id, name, type, author_id) 
            VALUES (?, ?, ?, ?)`, 
        [id, data.name, data.type, data?.author_id || null]);
        return resultReason;
    },
    update: async (id, data) => {
        const [resultReason] = await db.execute(
            `UPDATE movement_reason 
            SET name = ?, type = ?, author_id = ? 
            WHERE id = ?`, 
        [data.name, data.type, data?.author_id || null, id]);
        return resultReason;
    },
    delete: async (id) => {
        const [resultReason] = await db.execute('DELETE FROM movement_reason WHERE id = ?', [id]);
        return resultReason;

    }
}