import { login } from "../SocketConnection"


export const proceedWithLogin =(data)=>{
    login(data);
}