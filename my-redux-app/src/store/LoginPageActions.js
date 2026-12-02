import { login } from "../SocketConnection"


export const proceedWithLogin =(data)=>{
    console.log(data);
    login(data);
}