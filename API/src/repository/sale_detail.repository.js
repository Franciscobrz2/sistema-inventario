import { db } from "../config/db.js";
import { v4 as uuid } from "uuid";
export const saleDetailRepository = {
    getAll: async (filter) => {
        const saleDetailFilter = filter ? `WHERE sale_id LIKE '%${filter}%'` : '';
        const [resultSaleDetail] = await db.execute('SELECT * FROM sale_detail ' + saleDetailFilter);
        return resultSaleDetail

    },
    getById: async (id, filter) => {
        const saleDetailFilter = filter ? `WHERE sale_id LIKE '%${filter}%'` : '';
        const [resultSaleDetail] = await db.execute('SELECT * FROM sale_detail WHERE id = ? ' + saleDetailFilter, [id]);
        return resultSaleDetail[0];
    },
    create: async (data) => {
        const id = uuid();
        const [resultSaleDetail] = await db.execute(
            `INSERT INTO sale_detail 
            (
                id, 
                sale_id, 
                product_id, 
                quantity, 
                price_unit, 
                subtotal
            ) 
            VALUES (?, ?, ?, ?, ?, ?)`, 
        [
            id,
            data.sale_id,
            data.product_id,
            data.quantity,
            data.price_unit,
            data.subtotal
        ]);
        return resultSaleDetail;
    },
    update: async (id, data) => {
        const [resultSaleDetail] = await db.execute(
            `UPDATE sale_detail 
            SET 
            sale_id = ?, 
            product_id = ?, 
            quantity = ?, 
            price_unit = ?, 
            subtotal = ? 
            WHERE id = ?`, 
        [
            data.sale_id,
            data.product_id,
            data.quantity,
            data.price_unit,
            data.subtotal,
            id
        ]);
        return resultSaleDetail;
    },
    delete: async (id) => {
        const [resultSaleDetail] = await db.execute('DELETE FROM sale_detail WHERE id = ?', [id]);
        return resultSaleDetail;

    }
}