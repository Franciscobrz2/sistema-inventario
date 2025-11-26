import { db } from "../config/db.js";
import { v4 as uuid } from "uuid";
export const productRepository = {
    getAll: async (filter) => {
        const productFilter = filter ? `WHERE name LIKE '%${filter}%'` : '';
        const [resultProduct] = await db.execute('SELECT * FROM product ' + productFilter);
        return resultProduct

    },
    getById: async (id, filter) => {
        const productFilter = filter ? `WHERE name LIKE '%${filter}%'` : '';
        const [resultProduct] = await db.execute('SELECT * FROM product WHERE id = ? ' + productFilter, [id]);
        return resultProduct[0];
    },
    create: async (data) => {
        const id = uuid();
        const [resultProduct] = await db.execute(
            `INSERT INTO product 
            (id, 
            name, 
            description, 
            price, 
            sku, 
            quantity, 
            created_at, 
            updated_at, 
            author_id, 
            category_id, 
            supplier_id) 
            VALUES (?, ?, ?, ?, ?, ?, NOW(), NOW(), ?, ?, ?)`, 
        [
            id, 
            data.name, 
            data.description, 
            data.price, 
            data.sku, 
            data.quantity, 
            data?.author_id || null, 
            data.category_id, 
            data.supplier_id
        ]);
        return resultProduct;
    },
    update: async (id, data) => {
        const [resultProduct] = await db.execute(
            `UPDATE product 
            SET 
            name = ?, 
            description = ?, 
            price = ?, 
            sku = ?, 
            quantity = ?, 
            updated_at = NOW(), 
            author_id = ?, 
            category_id = ?, 
            supplier_id = ? 
            WHERE id = ?`, 
        [
            data.name, 
            data.description, 
            data.price, 
            data.sku, 
            data.quantity, 
            data?.author_id || null, 
            data.category_id, 
            data.supplier_id,
            id
        ]);
        return resultProduct;
    },
    delete: async (id) => {
        const [resultProduct] = await db.execute('DELETE FROM product WHERE id = ?', [id]);
        return resultProduct;

    }
}