import { pool } from "../../config/db";
import { jwtHelpers } from "../../utils/jwtHelpers";
import { passwordHelpers } from "../../utils/passwordHelpers";
import type { IUser } from "./auth.interface";

const registerUserIntoDB = async (payload: IUser) => {
  const { name, email, password, role } = payload;

  const hashedPassword = await passwordHelpers.hashPassword(password);

  

  const result = await pool.query(`
    INSERT INTO users (name,email,password,role) VALUES ($1,$2,$3,COALESCE($4,'member')) RETURNING *
    `, [name,email,hashedPassword,role])


    return result.rows[0]
};



const loginUserIntoDB = async(email :string, password:string) => {
    const result = await pool.query(`
      select * from users where email = $1  
        ` , [email])


    const user = result.rows[0]

    if(!user || !(await passwordHelpers.compareHash(password,user.password))){
        throw new Error("Invalid Credentials")
        
    }


    const token = jwtHelpers.generateToken(user)

    delete user.password

    console.log(token);
    console.log(user);
    

    return {user , token}
}



export const authService = {
    registerUserIntoDB,
    loginUserIntoDB

}