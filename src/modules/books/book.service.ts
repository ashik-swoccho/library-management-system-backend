import { pool } from "../../config/db";
import type { IBook } from "./book.interface";

const createBookIntoDB = async (payload: IBook) => {
  const { title, description, author, isbn, total_copies, available_copies } =
    payload;

  const result = await pool.query(
    `
        insert into books(title,description,author,isbn,total_copies,available_copies) values ($1,$2,$3,$4,$5,$6) returning *
        `,
    [title, description, author, isbn, total_copies, available_copies],
  );

  return result.rows[0];
};

const getAllBooksFromDB = async (search: string = "") => {
  const normalSearch = search.trim();

  if (!normalSearch) {
    const result = await pool.query(`

        select * from books
        
        `);

    return result.rows;
  }

  const result = await pool.query(
    `

        select * from books where title ILIKE $1 OR description ILIKE $1
        
        `,
    [`%${normalSearch}%`],
  );

  return result.rows;
};

const updateBookIntoDB = async (payload: Partial<IBook>, id: string) => {
  const { title, description, author, isbn, total_copies, available_copies } =
    payload;

  const result = await pool.query(
    `update books
        
        set 
        title = COALESCE($1,title),
        description = COALESCE($2,description),
        author = COALESCE($3,author),
        isbn = COALESCE($4,isbn),
        total_copies = COALESCE($5,total_copies),
        available_copies = COALESCE($6,available_copies)

        where id = $7
        returning *
        `,
    [
      title ?? null,
      description ?? null,
      author ?? null,
      isbn ?? null,
      total_copies ?? null,
      available_copies ?? null,
      id
    ],
  );


  return result.rows[0]
};


const deleteBookFromDB = async(id:string) => {
    await pool.query(`DELETE from books where id=$1` , [id])

    return;
}

export const bookService = {
  createBookIntoDB,
  getAllBooksFromDB,
  updateBookIntoDB,
  deleteBookFromDB
};
