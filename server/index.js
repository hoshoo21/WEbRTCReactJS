import express from 'express';
import http from 'http';
import cors from 'cors';


const  PORT = process.env.PORT||6000;

const app = express();

const server = http.createServer(app);

app.use(cors());

app.get("/",(req,res)=>{
    res.send("hello from server");
});

server.listen(PORT, ()=>{
    console.log(`server is listening on ${PORT}`);
});





