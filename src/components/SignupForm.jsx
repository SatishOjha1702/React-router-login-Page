import React from "react";
import { useState } from "react";
import {AiOutlineEye , AiOutlineEyeInvisible} from "react-icons/ai";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const SignupForm =({setIsLoggedIn})=>{

    const navigate = useNavigate();

    const [formData , setFormData] = useState({
        firstName:"",
        lastname:"",
        email:"",
        password:"",
        confirmPassword:""
    })

    const [showPassword , setShowPassword]=useState(false);

    function changeHandler(event){
        setFormData( (prevData) =>(
            {
                ...prevData ,
                [event.target.name]:event.target.value
            }
        )
        )
    }

    function submitHandler(event){
        event.preventDefault();
        if(formData.password != formData.confirmPassword){
            toast.error("Passwords do not match");
            return;
        }

        setIsLoggedIn(true);
        toast.success("Account Successfully Created");
        navigate("/dashboard");
    }


    return(
        <div>
          <div>
            <button>
                Student
            </button>
            <button>
                Instructor
            </button>
          </div>

          <form onSubmit={submitHandler}>
            <div className="flex justify-between">
            <label >
                <p
                className="text-[0.875rem] text-gray-100 w-full mb-1 leading-[1.375rem] "
                >First Name<sup className="text-pink-200">*</sup></p>
                <input 
                required
                type="text" 
                name="firstname"
                onChange={changeHandler}
                placeholder="Enter First Name"
                value={FormData.firstName}
                className="bg-gray-800 rounded-[0.5rem] text-gray-100 w-full p-[12px]"
                />
            </label>

            <label>
                <p
                className="text-[0.875rem] text-gray-100 w-full mb-1 leading-[1.375rem] "
                >Last Name<sup className="text-pink-200">*</sup></p>
                <input 
                required
                type="text" 
                name="lastname"
                onChange={changeHandler}
                placeholder="Enter Last Name"
                value={FormData.lastname}
                className="bg-gray-800 rounded-[0.5rem] text-gray-100 w-full p-[12px]"
                />
            </label>
            </div>

            <label>
                <p
                className="text-[0.875rem] text-gray-100 w-full mb-1 leading-[1.375rem] "
                >Email Address<sup className="text-pink-200">*</sup></p>
                <input 
                required
                type="email" 
                name="email"
                onChange={changeHandler}
                placeholder="Enter Your Email"
                value={FormData.email}
                className="bg-gray-800 rounded-[0.5rem] text-gray-100 w-full p-[12px]"
                />
            </label>

            <div className="flex justify-between">
                <label className="relative">
                <p
                className="text-[0.875rem] text-gray-100 w-full mb-1 leading-[1.375rem] "
                >Create Password<sup className="text-pink-200">*</sup></p>
                <input 
                required
                type={showPassword ? ("text") : ("password")} 
                name="password"
                onChange={changeHandler}
                placeholder="Enter Your Password"
                value={FormData.password}
                className="bg-gray-800 rounded-[0.5rem] text-gray-100 w-full p-[12px]"
                />
                <span 
                className="absolute right-3 top-[38px] cursor-pointer"
                onClick={()=>setShowPassword((prev) => !prev)}>
                 {showPassword ? 
                 (<AiOutlineEyeInvisible fontSize={24} fill="#AFB2BF"/>) : 
                 (<AiOutlineEye fontSize={24} fill="#AFB2BF"/>)}
                </span>

            </label >

            <label className="relative">
                <p
                className="text-[0.875rem] text-gray-100 w-full mb-1 leading-[1.375rem] "
                >Confirm Password<sup className="text-pink-200">*</sup></p>
                <input 
                required
                type={showPassword ? ("text") : ("password")} 
                name="confirmPassword"
                onChange={changeHandler}
                placeholder="Confirm Password"
                value={FormData.confirmPassword}
                className="bg-gray-800 rounded-[0.5rem] text-gray-100 w-full p-[12px]"
                />
                <span 
                className="absolute right-3 top-[38px] cursor-pointer"
                onClick={()=>setShowPassword((prev) => !prev)}>
                 {showPassword ? 
                 (<AiOutlineEyeInvisible fontSize={24} fill="#AFB2BF"/>) 
                 : (<AiOutlineEye fontSize={24} fill="#AFB2BF"/>)}
                </span>

            </label>
            </div>

              <button
              className= "bg-yellow-300 w-full mt-6 rounded-[8px] font-medium text-gray-950 px-[12px] py-[8px]" 
              >
                Create Account
              </button>

          </form>
        </div>
    )
}

export default SignupForm