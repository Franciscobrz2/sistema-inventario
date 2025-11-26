import { db } from "../config/db.js";
import { v4 as uuid } from "uuid";
export const inventoryMovementRepository = {
    getAll: async (filter) => {
        const inventoryMovementFilter = filter ? `WHERE name LIKE '%${filter}%'` : '';
        const [resultInventory] = await db.execute('SELECT * FROM inventory_movement' + inventoryMovementFilter);
        return resultInventory

    },
    getById: async (id, filter) => {
        const inventoryMovementFilter = filter ? `WHERE name LIKE '%${filter}%'` : '';
        const [resultInventory] = await db.execute('SELECT * FROM inventory_movement WHERE id = ? ' + inventoryMovementFilter, [id]);
        return resultInventory[0];
    },
    create: async (data) => {
        const id = uuid();
        // const createdAt = new Date().toISOString();
        console.log(data);
        const [resultInventory] = await db.execute(
            `INSERT INTO inventory_movement 
            (id, type, quantity, notes, created_at, author_id, product_id, reason_id) 
            VALUES (?, ?, ?, ?, NOW(3), ?, ?, ?)`, [
            id,
            data.type,
            data.quantity,
            data.notes,
            data?.author_id || null,
            data.product_id,
            data.reason_id
        ]);
        return resultInventory;
    },
    update: async (id, data) => {
        const [resultInventory] = await db.execute(
            `UPDATE inventory_movement 
            SET type = ?, quantity = ?, notes = ?, author_id = ?, product_id = ?, reason_id = ? 
            WHERE id = ?`, [
            data.type,
            data.quantity,
            data.notes,
            data?.author_id || null,
            data.product_id,
            data.reason_id,
            id
        ]);
        return resultInventory;
    },
    delete: async (id) => {
        const [resultInventory] = await db.execute('DELETE FROM inventory_movement WHERE id = ?', [id]);
        return resultInventory;

    }
}