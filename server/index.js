import express from 'express';
import http from 'http';
import cors from 'cors';
import { Server } from 'socket.io';
import { Socket } from 'dgram';

const  PORT = process.env.PORT||4000;

const app = express();


const onlineUsers = {};
const server = http.createServer(app);
const io = new Server(server,{
    cors:{
        origin:"*",
        methods:["GET","POST",]
    }
});
app.use(cors());

app.get("/",(req,res)=>{
    res.send("hello from server");
});

io.on("connection",(socket)=>{
    console.log(`User Connected of the id :${socket.id}`);
    socket.on("login-event",(data)=> handleLoginEvent(socket,data));
    socket.on("disconnect",()=>{
       hanldeDisConnect(socket.id);
       broadCastUserDisconnection(socket.id);
    });
    
})
server.listen(PORT, ()=>{
    console.log(`server is listening on ${PORT}`);
});


const hanldeDisConnect=(id)=>{
    console.log(`User diconnected of the id :${id}`);
    
    removeOnlineUser(id);
}

const handleLoginEvent=(socket,data)=>{
    socket.join("logged-users");
    onlineUsers[socket.id]={
        userName :data.userName,
        coords : data.coords
    }
    //console.log(onlineUsers);
    io.to("logged-users").emit("online-users",convertOnlineUsersToArray())
}
const convertOnlineUsersToArray=()=>{
    const users = [];
    
    Object.entries(onlineUsers).forEach(([key,value])=>{
        users.push({socketId:key, userName: value.userName, coords:value.coords});
    })   
    return users;
}
const broadCastUserDisconnection=(id)=>{
        io.to('logged-users').emit('user-disconnected',id);
}
const removeOnlineUser=(id)=>{
    if (onlineUsers[id]){
        delete onlineUsers[id];
    }
}