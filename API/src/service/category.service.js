import { categoryRepository } from "../repository/category.repository.js";

export const categoryService = {
    getAll: async (filter) =>{
        return await categoryRepository.getAll(filter);
    
    },
    getById: async (id, filter) =>{
        if(!id){
            throw new Error("El id es requerido");
        }
        const category = await categoryRepository.getById(id, filter);
        if(!category){
            throw new Error("La categoria no existe");
        }
        return category;
    },
    create: async (data) =>{
        if(!data.name || !data.author_id){
            throw new Error("Los datos son requeridos");
        }
        const categoryExists = await categoryRepository.categoryExists(data.name, data.author_id);
        if(categoryExists){
            throw new Error("La categoria ya existe");
        }
        return await categoryRepository.create(data);
    },
    update: async (id, data) =>{
        if(!id){
            throw new Error("El id es requerido");
        }
        if(!data.name || !data.author_id){
            throw new Error("Los datos son requeridos");
        }
        const category = await categoryRepository.getById(id);
        if(!category){
            throw new Error("La categoria no existe");
        }
        return await categoryRepository.update(id, data);
    },
    delete: async (id) =>{
        if(!id){
            throw new Error("El id es requerido");
        }
        const category = await categoryRepository.getById(id);
        if(!category){
            throw new Error("La categoria no existe");
        }
        return await categoryRepository.delete(id);
    }
}