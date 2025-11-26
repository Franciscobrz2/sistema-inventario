import { clientRepository } from "../repository/client.repository.js";

export const clientService = {
    getAll: async (filter) =>{
        return await clientRepository.getAll(filter);
    
    },
    getById: async (id, filter) =>{
        if(!id){
            throw new Error("El id es requerido");
        }
        return await clientRepository.getById(id, filter);
    },
    create: async (data) =>{
        if(!data.name || !data.email || !data.phone){
            throw new Error("Los datos son requeridos");
        }
        return await clientRepository.create(data);
    },
    update: async (id, data) =>{
        if(!id){
            throw new Error("El id es requerido");
        }
        if(!data.name || !data.email || !data.phone){
            throw new Error("Los datos son requeridos");
        }
        return await clientRepository.update(id, data);
    },
    delete: async () =>{
        if(!id){
            throw new Error("El id es requerido");
        }
        return await clientRepository.delete(id);
    }
}