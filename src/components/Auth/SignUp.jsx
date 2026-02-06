import React, { useState } from "react";
import PermIdentityIcon from '@mui/icons-material/PermIdentity';
import axios from "axios";
import { allApis, baseURL } from "../../utils/utility";
import { Link, useNavigate } from "react-router-dom";
function SignUp() {
  const navigate = useNavigate()
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [file , setFile] = useState(null)

  const handleImage = (e) =>{
    const selectedFile = e.target.files[0];
    setFile(selectedFile)
    console.log(selectedFile);   
  }

  const submitHandler = async(e) => {
    e.preventDefault();
    if(!file){
        alert("please select an image")
        return
    }

   const formData = new FormData();
   formData.append("name" , name);
   formData.append("email" , email);
   formData.append("password" , password);
   formData.append("image" , file)


    const response = await axios.post(`${baseURL}/${allApis.signupApi}`,formData , {
        headers :{
            "Content-Type" : "multipart/form-data"
        }
    })


    alert(response.data.message)
    
    setEmail("");
    setPassword("");
    setName("");
    setFile(null)

    navigate("/")
  };
  return (
    <div className="h-screen w-screen flex items-center justify-center">
      <div className="border-2 border-emerald-600 p-20 rounded-xl">
        <form
          className="flex flex-col items-center justify-center"
          onSubmit={(e) => {
            submitHandler(e);
          }}
        >  
          <label className="mb-4 flex items-center gap-2 border-2 p-3 border-emerald-400 rounded-full w-fit cursor-pointer">
            <PermIdentityIcon />
            <span>Select Image</span>
            <input type="file" className="hidden" onChange={handleImage}/>
          </label>
          
          
          <input
            required
            className="mb-4 placeholder:text-gray-400 bg-transparent outline-none border-2 border-emerald-600 rounded-full py-3 px-5 text-xl"
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
            }}
          />
          <input
            required
            className="placeholder:text-gray-400 bg-transparent outline-none border-2 border-emerald-600 rounded-full py-3 px-5 text-xl"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
            }}
          />
          <input
            required
            className="placeholder:text-gray-400 bg-transparent outline-none border-2 border-emerald-600 rounded-full py-3 px-5 text-xl mt-4"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
            }}
          />
    

          <button
            className="outline-none bg-emerald-600 rounded-full py-3 px-5 text-xl mt-4"
            type="password"
            placeholder="Enter your password"
          >
            SignUp
          </button>
          <Link to="/" className="mt-4">Login</Link>
        </form>
      </div>
    </div>
  );
}

export default SignUp;
