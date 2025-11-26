import { userRepository } from "../repository/user.repository.js";
export const userService = {
    getAll: async () =>{
        return await userRepository.getAll();
    
    },
    getById: async (id) =>{
        console.log(id,"en service");
        if(!id){
            throw new Error("El id es requerido");
        }
        return await userRepository.getById(id);
    },
    create: async (data) =>{
        if(!data){
            throw new Error("Los datos son requeridos");
        }
        const existingUser = await userRepository.findByEmail(data.email);
        // Si el repositorio devuelve un usuario, significa que el email ya está en uso.
        if (existingUser) {
            throw new Error("El email ya se encuentra registrado");
        }
        return await userRepository.create(data);
    },
    update: async (id, data) =>{
        if(!id){
            throw new Error("El id es requerido");
        }

        return await userRepository.update(id, data);
    },
    delete: async (id) =>{
        if(!id){
            throw new Error("El id es requerido");
        }
        return await userRepository.delete(id);
    }
}
