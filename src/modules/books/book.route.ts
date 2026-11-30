import { Router } from "express";
import { bookController } from "./book.controller";
import { authMiddleWare } from "../../middlewares/auth.middleware";

const bookRouter = Router()


bookRouter.post("/create" , bookController.createBook)

bookRouter.get("/" ,authMiddleWare.verifyToken ,authMiddleWare.authorizedRoles( "member"),bookController.getAllBooks)
bookRouter.patch("/:id" , bookController.updateBook)
bookRouter.delete("/:id" , bookController.deleteBook)

export default bookRouter