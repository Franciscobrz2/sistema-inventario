import { movementReasonRepository } from "../repository/movement_reason.repository.js";

export const movementReasonService = {
    getAll: async (filter) =>{
        return await movementReasonRepository.getAll(filter);
    
    },
    getById: async (id, filter) =>{
        console.log(id,"en service");
        if(!id){
            throw new Error("El id es requerido");
        }
        const movementReason = await movementReasonRepository.getById(id, filter);
        if(!movementReason){
            throw new Error("El motivo no existe");
        }
        return movementReason;
    },
    create: async (data) =>{
        if(!data.name || !data.author_id){
            throw new Error("Los datos son requeridos");
        }
        const movementReasonExists = await movementReasonRepository.movementReasonExists(data.name, data.author_id);
        if(movementReasonExists){
            throw new Error("El motivo ya existe");
        }
        return await movementReasonRepository.create(data);
    },
    update: async (id, data) =>{
        if(!id){
            throw new Error("El id es requerido");
        }
        if(!data.name || !data.author_id){
            throw new Error("Los datos son requeridos");
        }
        const movementReason = await movementReasonRepository.getById(id);
        if(!movementReason){
            throw new Error("El motivo no existe");
        }
        return await movementReasonRepository.update(id, data);
    },
    delete: async (id) =>{
        if(!id){
            throw new Error("El id es requerido");
        }
        const movementReason = await movementReasonRepository.getById(id);
        if(!movementReason){
            throw new Error("El motivo no existe");
        }
        return await movementReasonRepository.delete(id);
    }
}