import React from "react";

const LoginButton=({onClick, disabled})=>{
    console.log(disabled);
    return <button disabled={disabled} className='l_page_login_button' onClick={onClick}>Login</button>
}

export default LoginButton;