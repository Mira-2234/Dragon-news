"use client"
import Link from 'next/link';
import React from 'react';
import { useForm } from 'react-hook-form';

const RegisterPage = () => {
    
     const { register, handleSubmit, formState: {errors} } = useForm();

    const handleRegisterFunc = (data) =>{
        // e.preventDefault();
        // const email = e.target.email.value;
        // const password = e.target.password.value;
        // console.log(email, password)
    console.log(data, "data");
    const{ email, name, photo, password } = data;
    console.log(email, name);
    }

    console.log(errors, "errors")
    return (
        <div className='container mx-auto min-h-[80vh] flex justify-center items-center bg-slate-100 mt-5'>
            <div className='p-4 rounded-xl bg-white'>

            <h2 className='font-bold text-3xl text-center mb-5'>Register your account</h2>

            <form className='space-y-4' onSubmit={handleSubmit(handleRegisterFunc)}>
                <fieldset className="fieldset">
                <legend className="fieldset-legend">Name</legend>
                <input type="text" className="input"
               
                 placeholder="Type here name" 
                 {...register("name",  {required: "Name filed is required"})}/>
                  {errors.name && <p className='text-red-500'>{errors.name.message}</p>}
              </fieldset>
                <fieldset className="fieldset">
                <legend className="fieldset-legend">Photo URL</legend>
                <input type="text" className="input"
               
                 placeholder="Type here email" 
                 {...register("photo",  {required: "photo URL filed is required"})}/>
                  {errors.photo && <p className='text-red-500'>{errors.photo.message}</p>}
              </fieldset>
                <fieldset className="fieldset">
                <legend className="fieldset-legend">Email</legend>
                <input type="email" className="input"
               
                 placeholder="Type here email" 
                 {...register("email",  {required: "email filed is required"})}/>
                  {errors.email && <p className='text-red-500'>{errors.email.message}</p>}
              </fieldset>
                <fieldset className="fieldset">
                <legend className="fieldset-legend">Password</legend>
                <input type="password" className="input"
                 placeholder="Type here password" 
                 {...register("password", {required: "password filed is required"})} />
                 {errors.password && <p className='text-red-500'>{errors.password.message}</p>}
              </fieldset>

              <button className='btn w-full bg-gray-800 text-white'>
               <Link href={'/login'}>Register</Link>
              </button>
            </form>

            
            </div>
        </div>
    );
};

export default RegisterPage;