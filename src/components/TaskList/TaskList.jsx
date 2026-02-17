import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { allApis, baseURL } from '../../utils/utility.js'
import Cookies from "js-cookie";


function TaskList() {
  const [tasks , setTasks] =useState([])
  const getTasks = async() => {
        const response = await axios.get(`${baseURL}/${allApis.getMyTasks}` , {
          headers : {
            Authorization : `Bearer ${Cookies.get("token")}`
          }
        });
        
        setTasks(response.data.data)       
    }

    useEffect(()=>{
      getTasks()
    }, [])

    const updateStatus = async (id) => {
      const response = await axios.put(`${baseURL}/${allApis.updateStatus}/${id}`,{} , {
        headers : {
          Authorization : `Bearer ${Cookies.get("token")}`
        }
      })
      alert(response.data.message)
      getTasks()
    }

    const updateFailed = async (id) => {
      const response = await axios.put(`${baseURL}/${allApis.updateStatusFailed}/${id}`, {} , {
        headers : {
          Authorization : `Bearer ${Cookies.get("token")}`
        }
      })
      alert(response.data.message)   
      getTasks()  
    }
  return (
    <div id='taskList' className='overflow-x-auto h-[350px] w-full  mt-10 flex justify-start items-center gap-5 flex-nowrap'>
      {
        tasks.map((task)=>(
         <div key={task._id} className='shrink-0 h-full  w-[250px] p-5 bg-red-400 rounded-xl overflow-hidden'>
            <div className='flex justify-between items-center'> 
             <h3 className='bg-red-600 text-sm px-3 py-2 rounded'>{task.category}</h3>
             <h4 className=''>{task.date}</h4>
            </div>
            <h2 className='mt-5 text-2xl font-semibold'>{task.title}</h2>
            <p className='text-sm mt-2'>{task.description}</p>
            Status
            <button className={`p-2 rounded-md mt-2 mx-4 font-bold ${task.status == "Pending"
                ? "text-blue-500"
                : task.status == "Completed"
                ? "text-green-500"
                : "text-red-900"}`}>{task.status}
            </button>
            <div className='mt-2'>
              <p>ACTIONS</p>
              <button className='p-2 bg-green-500 rounded-md mt-1 cursor-pointer hover:bg-green-400' disabled={
                task.status === "Completed"
              } onClick={()=>{updateStatus(task._id)}}>Completed</button>
              <button className='p-2 bg-red-500 rounded-md mx-2 cursor-pointer hover:bg-red-600' disabled={
                task.status == "Failed"
              } onClick={()=>{updateFailed(task._id)}}>Failed</button>
              
            </div>
         </div>
        ))
      }
      
     
    </div>
  )
}

export default TaskList
