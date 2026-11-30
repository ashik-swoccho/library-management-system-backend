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



create table if not exists books(
id serial primary key,
title varchar(100) not null,
description varchar(255) not null,
author varchar(144) not null ,
isbn varchar(199) unique not null ,
total_copies INT not null check (total_copies >=0),
available_copies INT not null check (available_copies >=0),

created_at TIMESTAMP Default current_timestamp
)

`



export const initDB = async()=> {

    await pool.query(createTableQuery);
    console.log("Database Table Created");
    




}