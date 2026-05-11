import { useFormik } from 'formik'
import React, { useState } from 'react'
import { FaEye, FaEyeSlash, FaUser } from 'react-icons/fa'
import { Link, useNavigate } from 'react-router-dom'
import * as Yup from 'yup';
import {registerAPI} from '../services/allAPI'
import { ToastContainer, toast } from 'react-toastify';
import {loginAPI} from '../services/allAPI'
import {googleLoginAPI} from '../services/allAPI'
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from "jwt-decode";



function Auth({insideRegister}) {
  const [togglePassword,setTogglePassword] = useState(false)
  const navigate = useNavigate()

  const getErrorMessage = (result, fallbackMessage) => {
    const errorData = result?.response?.data

    if (typeof errorData === "string") {
      return errorData
    }

    if (errorData?.message) {
      return errorData.message
    }

    return fallbackMessage
  }

  const formik=useFormik({
    initialValues:{
      username:"Demo",
      email:"",
      password:""
    },
    validationSchema:Yup.object({
      username:Yup.string().min(3,"Must be atleast three characters").required("Required"),
      email:Yup.string().email("Invalid email").required("Required"),
      password:Yup.string().required("Required")

    }),
    onSubmit:(values,{resetForm})=>{
      console.log(values);
      if(insideRegister){
        console.log("register api call")
handleRegister(values)
      }else{
console.log("Login api call")
handleLogin(values)
      }
      resetForm()
    }
  })


  const handleLogin = async (userData)=>{
const result =await loginAPI(userData)
console.log(result);
if(result.status==200){
toast.success("Login successfull!!!")
sessionStorage.setItem("token",result.data.token)
sessionStorage.setItem("user",JSON.stringify(result.data.user))
setTimeout(()=>{
  if(result.data.user.role=="admin"){
    navigate('/admin')
  }else{
    navigate('/')
  }
},2500)
}else{
  toast.error(getErrorMessage(result,"Invalid email/password"))
}
  }

  const handleRegister = async (userData)=>{
const result = await registerAPI(userData)
console.log(result);
if(result.status==201){
  toast.success("Successfully registered.....Please login")
  setTimeout(()=>{
    navigate('/login')
  },1500)
}else{
  toast.error(getErrorMessage(result,"User already exists...Please login"))
}
  }

  const handleGoogleLogin=async(credentialResponse)=>{
    console.log("Inside handlelogin");
    console.log(credentialResponse);
    const {name,email,picture} = jwtDecode(credentialResponse.credential)
    console.log(name,email,picture);
    // api call
    const result = await googleLoginAPI({username:name,email,password:"googlePassword",picture})
    if(result.status==200){
      toast.success("Login successfully")
      sessionStorage.setItem("token",result.data.token)
sessionStorage.setItem("user",JSON.stringify(result.data.user))
setTimeout(()=>{
  if(result.data.user.role=="admin"){
    navigate('/admin')
  }else{
    navigate('/')
  }
},2500)

    }

  }
  return (
    <div className='w-full min-h-screen flex justify-center items-center bg-[url(/landing.png)] bg-cover bg-center text-white'>
      <div className='p-10'>
        <h1 className='text-center font-bold text-3xl'>BOOK STORE</h1>
        <div style={{width:'400px'}} className='bg-black text-white p-5 flex justify-center items-center flex-col my-5'>
          <div style={{width:'80px', height:'80px',borderRadius:'50%'}} className="border mb-5 flex justify-center items-center">
    <FaUser className='text-3xl'/>
          </div>
          <h1 className='text-2xl'>{insideRegister?"Register":"Login"}</h1>
          <form className='w-full my-5' onSubmit={formik.handleSubmit}>
            {/* uername */}
            {
              insideRegister &&
              <>
              <input name='username' value={formik.values.username} onChange={formik.handleChange}  type="text" className='bg-white p-2 w-full rounded my-5 text-black' placeholder='Username' />
             <div className=' text-yellow-400'>{formik.errors.username}</div>
              </>
            }
            {/* email */}
              <input name='email' value={formik.values.email} onChange={formik.handleChange}    type="text" className='bg-white p-2 w-full rounded my-5 text-black' placeholder='Email' />

            <div className=' text-yellow-400'>{formik.errors.email}</div>
            {/* password */}
            
              <div className='flex items-center'>
              <input name='password' value={formik.values.password} onChange={formik.handleChange}      type={togglePassword?"text":"password"} className='bg-white p-2 w-full rounded my-5 text-black' placeholder='Password'/>
              {
                togglePassword ?
                <FaEyeSlash onClick={()=>setTogglePassword(!togglePassword)} className='text-gray-500 cursor-pointer' style={{marginLeft:'-30px'}}/>:
                <FaEye onClick={()=>setTogglePassword(!togglePassword)} className='text-gray-500 cursor-pointer' style={{marginLeft:'-30px'}}/>

              }
              </div>
              
<div className=' text-yellow-400'>{formik.errors.password}</div>
            {/* forgot password */}
            <div className='flex justify-between mb-5'>
              <p className='text-xs text-orange-300'>*Never share your password with others</p>

              {
                insideRegister &&
                <button className='text-xs underline'>Forgot Password</button>
              }
            </div>
            {/* login and register btn */}
            <div className='text-center'>
              {
                insideRegister?
                <button type='submit' className='bg-green-700 p-2 w-full rounded'>Register</button>
                :
                <button type='submit' className='bg-green-700 p-2 w-full rounded'>Login</button>
              }
            </div>
            {/* google authentication */}
            {!insideRegister &&
            <div className='my-5 text-center'>
            <p>---------------or---------------</p>
             <div className='mt-2 flex justify-center items-center'>
              <GoogleLogin
  onSuccess={credentialResponse => {
    handleGoogleLogin(credentialResponse)
  }}
  onError={() => {
    console.log('Login Failed');
  }}
/>
             </div>
            </div>
            }
            {/* new/already exist user */}
            <div className='my-5 text-center'>
              {insideRegister ?
              <p className='text-blue-500'>Existing User ? <Link to={'/login'} className='underline ms-5'>Login</Link></p> :
              <p className='text-blue-500'>New User ? <Link to={'/register'} className='underline ms-5'>Register</Link></p>
            }
            </div>
           
          </form>
        </div>
      </div>
      <ToastContainer position='top-center' theme='colored' autoClose={3000}/>
    </div>
  )
}

export default Auth