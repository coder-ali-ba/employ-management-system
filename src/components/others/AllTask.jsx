import axios from "axios";
import React, { useEffect, useState } from "react";
import { allApis, baseURL } from "../../utils/utility.js";
import Cookies from "js-cookie";

function AllTask() {
  const [allTasks, setAllTasks] = useState([]);

  const getTasks = async () => {
    const response = await axios.get(`${baseURL}/${allApis.getallTaskApi}`, {
      headers: {
        Authorization: `Bearer ${Cookies.get("token")}`,
      },
    });
    setAllTasks(response.data.data);
  };

  useEffect(() => {
    getTasks();
  }, []);

  const handleDelete = async(id) => {
    try {
      const response = await axios.delete(`${baseURL}/${allApis.deleteTaskApi}/${id}`,{
        headers :{
          Authorization : `Bearer ${Cookies.get("token")}`
        }
      });
      alert(response.data.message)
    } catch (error) {
      alert(error.message)
    }
  }

  return (
    <div
      id="tasks"
      className="bg-[#1c1c1c] p-5 mt-10 rounded-md h-48 overflow-auto "
    >
      <div className="w-full flex flex-col gap-3">
  {/* Header */}
  <div className="flex justify-between bg-red-400 p-3 rounded-t font-bold">
    <span className="w-1/4">Assigned To</span>
    <span className="w-1/4">Category</span>
    <span className="w-1/4">Deadline</span>
    <span className="w-1/4">Status</span>
    <span className="w-1/4">Actions</span>
  </div>

  {/* Rows */}
  {allTasks.map((task) => (
    <div
      key={task._id}
      className="flex justify-between bg-emerald-400 p-3 rounded shadow"
    >
      <span className="w-1/4">{task.assignTo}</span>
      <span className="w-1/4">{task.category}</span>
      <span className="w-1/4">{new Date(task.date).toLocaleDateString()}</span>
      <span className="w-1/4 font-semibold">{task.status}</span>
      <span className="w-1/4 font-semibold ">
        <button className="p-2 w-fit bg-red-400 cursor-pointer hover:bg-red-500 rounded-md border" onClick={()=>handleDelete(task.id)}>        
          Delete Task
        </button>
      </span>
    </div>
  ))}
</div>

      
    </div>
  );
}

export default AllTask;
