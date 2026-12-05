import io from 'socket.io-client';
import { handleOnlineUsers } from './store/UserActions';


let socket = null;

export const connectWithIOServer=()=>{
    socket = io("http://localhost:4000");

    socket.on("connect",()=>{
        console.log("Socket connected");
    });
    socket.on("online-users",(userdata)=>{
        console.log(userdata);
        handleOnlineUsers(socket.id,userdata);
    });
    socket.on('user-disconnected', (id)=>{
            ;
    });
}

export const login=(data)=>{
    socket.emit("login-event",data);
}