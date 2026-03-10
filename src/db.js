import {createPool} from 'mysql2/promise'; // Conexion con MySQL
import {DB_HOST,DB_PORT,DB_DATABASE,DB_USER,DB_PASSWORD} from './config.js'


export const pool= createPool({ //Espera los parametros de los datos 
    host: DB_HOST,
    user: DB_USER,
    password: DB_PASSWORD,
    port:DB_PORT,
    database:DB_DATABASE
})

