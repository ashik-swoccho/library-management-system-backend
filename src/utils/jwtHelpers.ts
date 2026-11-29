import jwt, { type JwtPayload } from "jsonwebtoken"
import config from "../config";

const generateToken =(payload :JwtPayload) => {
    return jwt.sign(payload,config.JWT_SECRET as string,{
        expiresIn:"1d"
    })
}


const verifyToken = (token :string)=> {

    return jwt.verify(token, config.JWT_SECRET as string)
}


export const jwtHelpers = {
    generateToken,
    verifyToken
}