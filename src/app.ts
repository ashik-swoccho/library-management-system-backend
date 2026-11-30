import express, { urlencoded } from "express"
import cors from "cors"
import authRouter from "./modules/auth/auth.route";
import bookRouter from "./modules/books/book.route";
import globalErrorHandler from "./middlewares/globalErrorHandler";

const app = express()

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended : true}))


app.get("/" ,(req,res) => {
    res.send("hello world")
})


app.use("/api/auth" , authRouter)
app.use("/api/book" , bookRouter)


app.use((req,res,next) => {

    const error = new Error(`Not Found - ${req.originalUrl}`)
    req.statusCode = 404

    next(error)
})

app.use(globalErrorHandler)
export default app