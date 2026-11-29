import pg, { Pool } from "pg"
import config from ".";

export const pool = new Pool({
    connectionString : config.DATABASE_URL
})



const createTableQuery = `
create table if not exists users (
id serial primary key,
name varchar(255) not null,
email varchar(255) unique not null,
password varchar(100) not null,
role varchar(25) CHECK (role IN ('admin' , 'member')) DEFAULT 'member'
);





`


export const initDB = async()=> {

    await pool.query(createTableQuery);
    console.log("Database Table Created");
    




}