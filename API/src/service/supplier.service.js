import { supplierRepository } from "../repository/supplier.repository.js";

export const supplierService = {
    getAll: async (filter) =>{
        return await supplierRepository.getAll(filter);
    
    },
    getById: async (id, filter) =>{
        if(!id){
            throw new Error("El id es requerido");
        }
        const supplier = await supplierRepository.getById(id, filter);
        if(!supplier){
            throw new Error("El proveedor no existe");
        }
        return supplier;
    },
    create: async (data) =>{
        if(!data.name || !data.description || !data.price || !data.sku || !data.quantity || !data.category_id || !data.supplier_id || !data.author_id){
            throw new Error("Los datos son requeridos");
        }
        const supplierExists = await supplierRepository.supplierExists(data.name, data.author_id);
        if(supplierExists){
            throw new Error("El proveedor ya existe");
        }
        return await supplierRepository.create(data);
    },
    update: async (id, data) =>{
        if(!id){
            throw new Error("El id es requerido");
        }
        if(!data.name || !data.description || !data.price || !data.sku || !data.quantity || !data.category_id || !data.supplier_id || !data.author_id){
            throw new Error("Los datos son requeridos");
        }
        const supplier = await supplierRepository.getById(id);
        if(!supplier){
            throw new Error("El proveedor no existe");
        }
        return await supplierRepository.update(id, data);
    },
    delete: async (id) =>{
        if(!id){
            throw new Error("El id es requerido");
        }
        const supplier = await supplierRepository.getById(id);
        if(!supplier){
            throw new Error("El proveedor no existe");
        }
        return await productRepository.delete(id);
    }
}