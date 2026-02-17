import axios from "axios";
import React, { useEffect, useState } from "react";
import { allApis, baseURL } from "../../utils/utility.js";
import Cookies from "js-cookie";

const CreateTask = () => {
  const [taskTitle, setTaskTitle] = useState("");
  const [date, setDate] = useState("");
  const [assignTo, setassignTo] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [userName , setUserName] = useState([])


  const getUsersName = async()=>{
    try {
      const response = await axios.get(`${baseURL}/${allApis.getUsers}` , {
        headers : {
          Authorization : `Bearer ${Cookies.get("token")}`
        }
      })
      const allUserNames = response.data.data
      setUserName(allUserNames)
      setassignTo(allUserNames[0].name)
      
    } catch (error) {
      alert(error.message)
    }
  }

  useEffect(()=>{
    getUsersName()
  }, [])

  const handleSubmit = async(e) =>{
     e.preventDefault ()

     try {
      const obj = {
      taskTitle,
      date, 
      assignTo ,
      category,
      description
     }

     
     const response =await axios.post(`${baseURL}/${allApis.createTaskApi}` , obj , {
      headers :{
        Authorization : `Bearer ${Cookies.get("token")}`
      }
     })    
     alert(response.data.message)

     setTaskTitle("")
     setDate("")
     setassignTo("")
     setCategory("")
     setDescription("")   
     } catch (error) {
      alert(error.message)
     }
  }

  return (
    <div className="sm:mt-10 mt-4">
      <form
        className="pb-3 md:flex   w-full bg-[#1c1c1c] p-5 flex-wrap items-start justify-between"
        onSubmit={handleSubmit}
      >
        <div className="md:w-1/2 ">
          <div>
            <h3>Task Title</h3>
            <input
              type="text"
              className="w-[100%] md:w-[90%] outline-0 border pl-1 rounded-sm"
              placeholder="Make A UI DEsign"
              value={taskTitle}
              onChange={(e) => {
                setTaskTitle(e.target.value);
              }}
            />
          </div>
          <div className="mt-2">
            <h3>Date</h3>
            <input
              type="date"
              className="w-[100%] md:w-[90%] outline-0 border pl-1 rounded-sm pr-1"
              value={date}
              onChange={(e)=>{
                setDate(e.target.value)
              }}
            />
          </div>
          <div className="mt-4 flex justify-between w-[100%] md:w-[90%] border pl-1 rounded-sm ">
            <h3>Assign To</h3>
            <select
             value={assignTo}
             onChange={(e)=>{
              setassignTo(e.target.value)
             }}
             className="w-[60%] outline-none"
            >
              {
                userName.map((name)=>(
                  <option key={name.id} className=" bg-black text-center" value={name.name}>{name.name}</option>
                ))
              }
            </select>
            
          </div>

          <div className="mt-2">
            <h3>Category</h3>
            <input
              type="text"
              placeholder="des, dev etc"
              className="w-[100%] md:w-[90%] outline-0 border pl-1 rounded-sm pr-2"
              value={category}
              onChange={(e)=>{
                setCategory(e.target.value)
              }}
            />
          </div>
        </div>

        <div className="md:w-1/2 ">
          <h3>Description</h3>
          <textarea
            placeholder="Description"
            className="w-[100%]  outline-0 border pl-1 rounded-sm pr-2
             h-[145px]"
             value={description}
             onChange={(e)=>{
              setDescription(e.target.value)
             }}
          ></textarea>
          <button
            type="submit"
            className="bg-emerald-400 w-[100%] mt-1 py-2 font-semibold cursor-pointer hover:bg-emerald-600"
          >
            Create Task
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateTask;
