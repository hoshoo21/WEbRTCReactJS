import React, {useEffect, useState} from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch } from  'react-redux'
import { setMyLocation } from './mapSlice'
import Logo from '../components/Logo'
import LoginInput from '../components/LoginInput'
import LoginButton from '../components/LoginButton'
import './LoginPage.css'
import { generateGlobalFakeLocations } from '../utils/FakeLocations'



const isValieUserName =(userName)=>{
    return userName.length>0 && userName.length < 10 && !userName.includes(" ");
}

const locationOptions={
    enableHighAccuracy: true,
    maximumAge: 30000,
    timeout: 27000,
}


function LoginPage() {
  const [userName, setUserName]= useState("");
  const [locationErrorOccured, setLocationErrorOccured] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const hanldeLogin=()=>{
    navigate("/map");
  }
  
  const onSuccess=(position)=>{
    console.log(position);
    setLocationErrorOccured(true);
    // const latitude = position.coords.latitude;
    // const longitude = position.coords.longitude;
     const latitude = position.latitude;
    const longitude = position.longitude;
    
    dispatch(setMyLocation({
        lat:latitude, 
        lng:longitude}));

  }
  const onError=(err)=>{
    console.log(err);
  }
  
  useEffect(()=>{
    // navigator.geolocation.getCurrentPosition(onSuccess, onError, locationOptions);
    const results = generateGlobalFakeLocations();
    const position =results[ Math.floor(Math.random()*results.length)];
    console.log(position);
    onSuccess({latitude:position.lat,longitude:position.lng});
    //onSuccess({position.lat, position.lng}) ;
    },[]);
  return (
    <div className='l_page_main_container'>
        <div className='l_page_box'>
            <Logo />
            <LoginInput userName={userName} setUserName={setUserName}/>
            <LoginButton disabled = {!isValieUserName(userName) || locationErrorOccured} onClick={hanldeLogin}/>
        </div>
    </div>

    )
}

export default LoginPage