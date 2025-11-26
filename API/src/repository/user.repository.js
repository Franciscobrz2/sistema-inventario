import { db } from "../config/db.js";
import { v4 as uuidv4 } from "uuid";
import bcrypt from "bcrypt";

export const userRepository = {
    getAll: async (filter) => {
        const userFilter = filter ? `WHERE name LIKE '%${filter}%'` : '';
        const [resultUser] = await db.execute('SELECT * FROM user ' + userFilter);
        return resultUser
        
    },
    getById: async (id, filter) => {
        const userFilter = filter ? `WHERE name LIKE '%${filter}%'` : '';
        const [resultUser] = await db.execute('SELECT * FROM user WHERE id = ? ' + userFilter, [id]);
        return resultUser;
    },
    findByEmail: async (email) => {
        const [resultUser] = await db.execute('SELECT id, email FROM user WHERE email = ?', [email]);
        return resultUser[0];
    },
    create: async (data) => {
        const { name, email, password } = data;
        const saltRounds = 12;
        //utiliza algoritmo estandar de blowfish 
        const hashedPassword = await bcrypt.hash(password, saltRounds);
        const id = uuidv4();
        const [resultUser] = await db.execute('INSERT INTO user (id, name, email, password, created_at, updated_at) VALUES (?, ?, ?, ?, NOW(3), NOW(3))', [id, name, email, hashedPassword]);
        return resultUser;
    },
    update: async (id, data) => {
        const { name, email, password, role } = data;
        const [resultUser] = await db.execute('UPDATE user SET name = ?, email = ?, password = ? WHERE id = ?', [name, email, password, role, id]);
        return resultUser;
    },
    delete: async (id) => {
        const [resultUser] = await db.execute('DELETE FROM user WHERE id = ?', [id]);
        return resultUser;
    
    }

}