import io from 'socket.io-client';


let socket = null;

export const connectWithIOServer=()=>{
    socket = io("http://localhost:4000");

    socket.on("connect",()=>{
        console.log("Socket connected");
    });
}

export const login=(data)=>{
    socket.emit("login-event",data);
}