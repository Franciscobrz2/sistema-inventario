import { saleDetailRepository } from "../repository/sale_detail.repository.js";

export const saleDetailService = {
    getAll: async (filter) =>{
        return await saleDetailRepository.getAll(filter);
    
    },
    getById: async (id, filter) =>{
        console.log(id,"en service");
        if(!id){
            throw new Error("El id es requerido");
        }
        const saleDetail = await saleDetailRepository.getById(id, filter);
        if(!saleDetail){
            throw new Error("La venta no existe");
        }
        return saleDetail;
    },
    create: async (data) =>{
        if(!data.sale_id || !data.product_id || !data.quantity || !data.price_unit || !data.subtotal){
            throw new Error("Los datos son requeridos");
        }
        // const saleDetailExists = await saleDetailRepository.saleDetailExists(data.sale_id, data.product_id);
        // if(saleDetailExists){
        //     throw new Error("El detalle de la venta ya existe");
        // }
        return await saleDetailRepository.create(data);
    },
    update: async (id, data) =>{
        if(!id){
            throw new Error("El id es requerido");
        }
        if(!data.sale_id || !data.product_id || !data.quantity || !data.price_unit || !data.subtotal){
            throw new Error("Los datos son requeridos");
        }
        const saleDetail = await saleDetailRepository.getById(id);
        if(!saleDetail){
            throw new Error("La venta no existe");
        }
        return await saleDetailRepository.update(id, data);
    },
    delete: async (id) =>{
        if(!id){
            throw new Error("El id es requerido");
        }
        const saleDetail = await saleDetailRepository.getById(id);
        if(!saleDetail){
            throw new Error("La venta no existe");
        }
        return await saleDetailRepository.delete(id);
    }
}