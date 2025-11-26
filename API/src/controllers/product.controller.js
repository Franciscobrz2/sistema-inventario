import { productService } from "../service/product.service.js";

export const productController = {
    getAll: async (req, res) => {
        try {
            const { filter } = req.query;
            const products = await productService.getAll(filter);
            res.json(products);
        } catch (err) {
            console.error(err);
            res.status(500).json({ success: false, message: "Error interno del servidor." });
        }
    },
    getById: async (req, res) => {
        try {
            const { filter } = req.query;
            const { id } = req.params;
            const product = await productService.getById(id, filter);
            res.json(product);
        } catch (err) {
            console.error(err);
            res.status(500).json({ success: false, message: "Error interno del servidor." });
        }
    },
    create: async (req, res) => {
        try {
            const { name, description, price, sku, quantity, author_id, category_id, supplier_id } = req.body;
            const newProduct = await productService.create({ name, description, price, sku, quantity, author_id, category_id, supplier_id });
            res.status(201).json({ success: true, data: newProduct });
        } catch (err) {
            console.error(err);
            res.status(500).json({ success: false, message: "Error interno del servidor." });
        }
    },
    update: async (req, res) => {
        try {
            const { id } = req.params; 
            const { name, description, price, sku, quantity, author_id, category_id, supplier_id } = req.body;
            const product = await productService.update(id, { name, description, price, sku, quantity, author_id, category_id, supplier_id });
            res.json(product);
        } catch (err) {
            console.error(err);
            res.status(500).json({ success: false, message: "Error interno del servidor." });
        }
    },
    delete: async (req, res) => {
        try {
            const { id } = req.params; 
            const product = await productService.delete(id);
            res.json(product);
        } catch (err) {
            console.error(err);
            res.status(500).json({ success: false, message: "Error interno del servidor." });
        }
    }

}