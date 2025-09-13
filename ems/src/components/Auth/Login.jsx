import React from 'react'
import { useForm } from "react-hook-form";

const Login = ({handleLogin}) => {
const{register,handleSubmit , formState:{errors}} = useForm();

const onSubmit = (data)=>{
  handleLogin(data.Email,data.Password);
}

  return (
    <div className='flex h-screen w-screen justify-center items-center'>
        <div className='border-2 border-[#1F7D53] py-10 px-5 rounded-xl flex md:p-20 '>
            <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col justify-center items-center'>

             {/* Email id input field */}
                <input {...register('Email',{
                    required :{value : true, message : "Email is required"},
                    minLength :{value : 7, message :"atleast 7 character" }
                })} className='text-white bg-transparent outline-none border-2 border-[#1F7D53] text-xl py-3 px-4 rounded-full placeholder:text-gray-400' type="text" placeholder='Enter the emal'
                autoComplete='current-user'
                />
                {errors.Email && <p className='text-red-400'>{errors.Email.message}</p>}

               {/* Password input field */}
                <input {...register("Password",{
                     required :{value : true, message : "Password is required"},
                     minLength : {value : 8,message : "atleast 8 character"}
                    })} className='text-white bg-transparent outline-none border-2 border-[#1F7D53] text-xl py-3 px-4 rounded-full mt-3 placeholder:text-gray-400' type="password" placeholder='enter the password'
                    autoComplete="current-password" 
                      />
                       {errors.Password && <p role="alert" className='text-red-400'>{errors.Password.message}</p>}
                       
                {/* submit button      */}
                <input type="submit" className='bg-[#1F7D53] hover:bg-emerald-700 text-white border-none outline-none text-xl py-3 px-4 rounded-full mt-5 w-full' />
            </form>
        </div>
    </div>
  )
}

export default Login
