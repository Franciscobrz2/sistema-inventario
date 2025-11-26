import { db } from "../config/db.js";
import { v4 as uuid } from "uuid";
export const categoryRepository = {
    getAll: async (filter) => {
        const categoryFilter = filter ? `WHERE name LIKE '%${filter}%'` : '';
        const [resultCategory] = await db.execute('SELECT * FROM category ' + categoryFilter);
        return resultCategory

    },
    getById: async (id, filter) => {
        const categoryFilter = filter ? `WHERE name LIKE '%${filter}%'` : '';
        const [resultCategory] = await db.execute('SELECT * FROM category WHERE id = ? ' + categoryFilter, [id]);
        return resultCategory;
    },
    categoryExists: async (name, author_id) => {
        const [resultCategory] = await db.execute('SELECT * FROM category WHERE name= ? AND author_id = ?', [name, author_id]);
        return resultCategory.length > 0;
    },
    create: async (data) => {
        const id = uuid();
        const [resultCategory] = await db.execute('INSERT INTO category (id, name, author_id) VALUES (?, ?, ?)', [id, data.name, data.author_id]);
        return resultCategory;
    },
    update: async (id, data) => {
        const [resultCategory] = await db.execute('UPDATE category SET name = ?, author_id = ? WHERE id = ?', [data.name, data.author_id, id]);
        return resultCategory;
    },
    delete: async (id) => {
        const [resultCategory] = await db.execute('DELETE FROM category WHERE id = ?', [id]);
        return resultCategory;

    }
}