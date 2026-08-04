import React, { useState } from "react";
import style from "./Register.module.css";
import { Button, Input, Select, SelectItem } from "@heroui/react";
import { useForm } from "react-hook-form";
import {z} from "zod"
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { FaEye,FaEyeSlash } from "react-icons/fa";
export default function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showRePassword, setShowRePassword] = useState(false);
  let navigate=useNavigate()
  let [userstate , setUserState]=useState("")
  let [isLoadingFlag,setisLoadingFlag]=useState(false)
 let schema=z.object({
  name:z.string().min(1,"name is required"),
  email:z.email("invalid email format"),
  password:z.string().regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#^()_\-+=])[A-Za-z\d@$!%*?&#^()_\-+=]{8,}$/ ,"password must contain capiltal letter, small letter,number and special character"),
  rePassword:z.string(),
  dateOfBirth:z.string().refine((dateValue)=>{
    let userDate=new Date(dateValue)
    let now=new Date()
    now.setHours(0,0,0)
    return userDate < now
  }," date can`t be in the future"),
  gender:z.enum(["male","female"]," gender should be male or female"),

 }).refine((object)=>{
return object.password == object.rePassword
 },{
  error:"password & rePassword not match ",
  path:["rePassword"]
 })

  const gender = [
    { key: "male", label: "Male" },
    { key: "female", label: "Female" },
  ];
   
 let form= useForm({
    defaultValues:{
      name:"",
      email:"",
      password:"",
      rePassword:"",
      dateOfBirth:"",
      gender:""
    },
    resolver:zodResolver(schema)
  })
  let {register,handleSubmit,formState}=form
  function handelRegister( values){
    setisLoadingFlag(true)
    axios.post("https://route-posts.routemisr.com/users/signup",values).then((res)=>{
         if(res.data.message){
          //programatical routing
          navigate("/login")
          setisLoadingFlag(false)
         }
    }).catch((err)=>{
       console.log(err.response.data.message)
       setUserState(err.response.data.message)
       setisLoadingFlag(false)
    })

  }
  return (
    <div className="w-full max-w-4xl">
      <h1 className="text-3xl py-2 text-center font-bold">Welcome To Social App.👋 </h1>
      <p className="text-lg text-center font-medium">SignUp To Join our community!</p>
      {userstate && <h2 className="text-2xl text-red-500 text-center py-1.5">{userstate}</h2>} 
      {/* conditional rendering */}
      <div className="container">
        <div className="row ">
          <div className=" w-full  mx-auto ">
            <form className="flex flex-col gap-4" onSubmit={handleSubmit( handelRegister)}>
              <Input {...register("name")}  label="Name" labelPlacement="outside" type="text" />
              {formState.errors.name && formState.touchedFields.name ? <p className="text-red-500 text-center">{formState.errors.name.message}</p> : ""}
              <Input {...register("email")} label="Email" labelPlacement="outside" type="email" />
                {formState.errors.email && formState.touchedFields.email ? <p className="text-red-500 text-center">{formState.errors.email.message}</p> : ""}
              <Input {...register("password")}
                label="Password"
                labelPlacement="outside"
                type={showPassword ? "text" : "password"}
                endContent={ showPassword ? <FaEyeSlash className="cursor-pointer text-4" onClick={() => setShowPassword(false)} /> : <FaEye className="cursor-pointer text-4" onClick={() => setShowPassword(true)} /> } />
              {formState.errors.password && formState.touchedFields.password ? <p className="text-red-500 text-center">{formState.errors.password.message}</p> : ""}
              <Input {...register("rePassword")}
                label="Re-Password"
                labelPlacement="outside"
                type={showRePassword ? "text" : "password"}
                endContent={ showRePassword ? <FaEyeSlash className="cursor-pointer text-4" onClick={() => setShowRePassword(false)} /> : <FaEye className="cursor-pointer text-4" onClick={() => setShowRePassword(true)} /> }
              />
               {formState.errors.rePassword && formState.touchedFields.rePassword ? <p className="text-red-500 text-center">{formState.errors.rePassword.message}</p> : ""}
            <div className="flex space-x-4">
                <Input {...register("dateOfBirth")} label="Date of Birth" type="date" className="my-4" /> 
              {formState.errors.dateOfBirth && formState.touchedFields.dateOfBirth ? <p className="text-red-500 text-center">{formState.errors.dateOfBirth.message}</p> : ""}
              <Select {...register("gender")} label="Select Gender" className="my-4">
                {gender.map((gen) => (
                  <SelectItem key={gen.key}>{gen.label}</SelectItem>
                ))}
              </Select>
            </div>
               {formState.errors.gender && formState.touchedFields.gender ? <p className="text-red-500 text-center">{formState.errors.gender.message}</p> : ""}
         <div className="flex justify-between items-center">
               <Button isLoading={isLoadingFlag} type="submit" color="primary"  className="">Register</Button>
              <p>Do you have an account? <Link to="/login" className=" font-bold ms-1 text-blue-500 hover:underline">Login</Link></p>
         </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
