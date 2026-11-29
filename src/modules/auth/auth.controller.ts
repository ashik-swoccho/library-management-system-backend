import type { NextFunction, Request, Response } from "express";
import { passwordHelpers } from "../../utils/passwordHelpers";
import { authService } from "./auth.service";

const register = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await authService.registerUserIntoDB(req.body);

    res.status(201).json({
      success: true,
      message: "User Register Successful",
      data: result,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error?.message,
      error: error,
    });
  }
};

const login = async (req: Request, res: Response, next: NextFunction) => {
  try {


    const {email ,password} = req.body 

    const {user,token} = await authService.loginUserIntoDB(email,password)


    console.log(token);
    







    res.status(201).json({
            success : true,
            message : "User Logged In Successful",
            data : {user,token}
        })
  } catch (error:any) {
     res.status(500).json({
      success: false,
      message: error?.message,
      error: error,
    });


  }
};

export const authController = {
  register,login
};
