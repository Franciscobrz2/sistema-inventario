import { saleRepository } from "../repository/sale.repository.js";

export const saleService = {
    getAll: async (filter) =>{
        return await saleRepository.getAll(filter);
    
    },
    getById: async (id, filter) =>{
        if(!id){
            throw new Error("El id es requerido");
        }
        const sale = await saleRepository.getById(id, filter);
        if(!sale){
            throw new Error("La venta no existe");
        }
        return sale;
    },
    create: async (data) =>{
        if(!data.client_id || !data.author_id){
            throw new Error("Los datos son requeridos");
        }
        return await saleRepository.create(data);
    },
    update: async (id, data) =>{
        if(!id){
            throw new Error("El id es requerido");
        }
        if(!data.client_id || !data.author_id){
            throw new Error("Los datos son requeridos");
        }
        const sale = await saleRepository.getById(id);
        if(!sale){
            throw new Error("La venta no existe");
        }
        return await saleRepository.update(id, data);
    },
    delete: async (id) =>{
        if(!id){
            throw new Error("El id es requerido");
        }
        const sale = await saleRepository.getById(id);
        if(!sale){
            throw new Error("La venta no existe");
        }
        return await saleRepository.delete(id);
    }
}