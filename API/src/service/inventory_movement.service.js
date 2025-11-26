import { inventoryMovementRepository } from "../repository/inventory_movement.repository.js";

export const inventoryMovementService = {
    getAll: async (filter) =>{
        return await inventoryMovementRepository.getAll(filter);
    
    },
    getById: async (id, filter) =>{
        console.log(id,"en service");
        if(!id){
            throw new Error("El id es requerido");
        }
        const inventoryMovement = await inventoryMovementRepository.getById(id, filter);
        if(!inventoryMovement){
            throw new Error("El movimiento no existe");
        }
        return inventoryMovement;
    },
    create: async (data) =>{
        if(!data.type || !data.quantity || !data.notes || !data.author_id || !data.product_id || !data.reason_id){
            throw new Error("Los datos son requeridos");
        }
        // const inventoryMovementExists = await inventoryMovementRepository.inventoryMovementExists(data.type, data.quantity, data.notes, data.author_id, data.product_id, data.reason_id);
        // if(inventoryMovementExists){
        //     throw new Error("El movimiento ya existe");
        // }
        return await inventoryMovementRepository.create(data);
    },
    update: async (id, data) =>{
        if(!id){
            throw new Error("El id es requerido");
        }
        if(!data.type || !data.quantity || !data.notes || !data.created_at || !data.author_id || !data.product_id || !data.reason_id){
            throw new Error("Los datos son requeridos");
        }
        const inventoryMovement = await inventoryMovementRepository.getById(id);
        if(!inventoryMovement){
            throw new Error("El movimiento no existe");
        }
        return await inventoryMovementRepository.update(id, data);
    },
    delete: async (id) =>{
        if(!id){
            throw new Error("El id es requerido");
        }
        const inventoryMovement = await inventoryMovementRepository.getById(id);
        if(!inventoryMovement){
            throw new Error("El movimiento no existe");
        }
        return await inventoryMovementRepository.delete(id);
    }
}