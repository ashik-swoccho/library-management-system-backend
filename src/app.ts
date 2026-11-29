import express, { urlencoded } from "express"
import cors from "cors"
import authRouter from "./modules/auth/auth.route";

const app = express()

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended : true}))


app.get("/" ,(req,res) => {
    res.send("hello world")
})


app.use("/api/auth" , authRouter)
export default app