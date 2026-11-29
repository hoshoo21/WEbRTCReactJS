import React, {useState} from 'react'
import { useNavigate } from 'react-router-dom'

import Logo from '../components/Logo'
import LoginInput from '../components/LoginInput'
import LoginButton from '../components/LoginButton'
import './LoginPage.css'



const isValieUserName =(userName)=>{
    return userName.length>0 && userName.length < 10 && !userName.includes(" ");
}
function LoginPage() {
  const [userName, setUserName]= useState("");
  const navigate = useNavigate();
  const hanldeLogin=()=>{
    navigate("/map");
  }
  return (
    <div className='l_page_main_container'>
        <div className='l_page_box'>
            <Logo />
            <LoginInput userName={userName} setUserName={setUserName}/>
            <LoginButton disabled = {!isValieUserName(userName)} onClick={hanldeLogin}/>
        </div>
    </div>

    )
}

export default LoginPage