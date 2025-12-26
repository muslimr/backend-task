import express from "express";
import basicRoute from "./route/basicRoutes.js";
const PORT = 5000
const app = express();
app.use(express.json());

app.get("/",(req,res)=>{
    res.send("Hello World , welcome this is my server!s")
})

app.use("/api",basicRoute)

app.listen(PORT,()=>{
    console.log(`server is running on : http://localhost:${PORT}`)
})