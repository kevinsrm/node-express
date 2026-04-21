import dotenv from "dotenv";
dotenv.config();
import express from "express";
const app = express();
const port = process.env.PORT || 3000;


app.get("/", ()=>{
res.status(200).send("página em construção");
})

app.listen(port, ()=>{
console.log(`SERVIDOR RODANDO NA PORTA ${port}`);
})
