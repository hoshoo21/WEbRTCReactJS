import store from "./store";
import { setOnlineUsers,removeDisconnectedUser } from "../Page/mapSlice"
export const handleOnlineUsers=(socketId,data)=>{
    console.log(data);
    store.dispatch(setOnlineUsers(data.map((entry)=>{
        if (entry.socketId === socketId){
            entry.myself = true;
        }
        return entry;
    })))
}

export const removeUser=(id)=>{
    store.dispatch(removeDisconnectedUser(id))
}