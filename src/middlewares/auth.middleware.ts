import type { RequestHandler } from "express";
import type { NextFunction, Request, Response } from "express";
import { jwtHelpers } from "../utils/jwtHelpers";
import type { JwtPayload } from "jsonwebtoken";

const verifyToken: RequestHandler = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    throw new Error("Access Denied.. Token Not Found");
  }


    try {
            const decode = jwtHelpers.verifyToken(authHeader)


            req.user = decode as JwtPayload


            console.log(decode)

            next()
        } catch (error) {
            
        }
};


const authorizedRoles = (...roles : string[]) => {


    return (req:Request,res:Response,next:NextFunction) => {


        if(!req.user || !roles.includes(req.user.role)){


            const error = new Error("Forbidden ... Don't have access")

            error.statusCode = 401
            throw error
        }

        next()
    }

}

export const authMiddleWare = {
    verifyToken,authorizedRoles
}
