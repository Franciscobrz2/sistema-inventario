import { productRepository } from "../repository/product.repository.js";

export const productService = {
    getAll: async (filter) =>{
        return await productRepository.getAll(filter);
    
    },
    getById: async (id, filter) =>{
        if(!id){
            throw new Error("El id es requerido");
        }
        const product = await productRepository.getById(id, filter);
        if(!product){
            throw new Error("El producto no existe");
        }
        return product;
    },
    create: async (data) =>{
        if(!data.name || !data.description || !data.price || !data.sku || !data.quantity || !data.category_id || !data.supplier_id || !data.author_id){
            throw new Error("Los datos son requeridos");
        }
        // const productExists = await productRepository.productExists(data.name, data.author_id);
        // if(productExists){
        //     throw new Error("El producto ya existe");
        // }
        return await productRepository.create(data);
    },
    update: async (id, data) =>{
        if(!id){
            throw new Error("El id es requerido");
        }
        if(!data.name || !data.description || !data.price || !data.sku || !data.quantity || !data.category_id || !data.supplier_id || !data.author_id){
            throw new Error("Los datos son requeridos");
        }
        // const product = await productRepository.getById(id);
        // if(!product){
        //     throw new Error("El producto no existe");
        // }
        return await productRepository.update(id, data);
    },
    delete: async (id) =>{
        if(!id){
            throw new Error("El id es requerido");
        }
        const product = await productRepository.getById(id);
        if(!product){
            throw new Error("El producto no existe");
        }
        return await productRepository.delete(id);
    }
}