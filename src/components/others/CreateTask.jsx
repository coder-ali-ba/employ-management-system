import React from 'react'

const CreateTask = () => {
  return (
      <div className="mt-10">
        <form className="flex w-full bg-[#1c1c1c] p-5 flex-wrap items-start justify-between">
          <div className="w-1/2  ">
            <div>
              <h3>Task Title</h3>
              <input type="text" className="w-[90%] outline-0 border pl-1 rounded-sm" placeholder="Make A UI DEsign" />
            </div>
            <div className="mt-2">
              <h3>Date</h3>
              <input type="date" className="w-[90%] outline-0 border pl-1 rounded-sm pr-2"/>
            </div>
            <div className="mt-2">
              <h3>Assign To</h3>
              <input type="text" placeholder="Employ Name" className="w-[90%] outline-0 border pl-1 rounded-sm pr-2" />
            </div>

            <div className="mt-2">
              <h3>Category</h3>
              <input type="text" placeholder="des, dev etc" className="w-[90%] outline-0 border pl-1 rounded-sm pr-2" />
            </div>
          </div>

          <div className="w-1/2 ">
            <h3>Description</h3>
            <textarea placeholder="Description"  className="w-[90%] mt-2 outline-0 border pl-1 rounded-sm pr-2
             h-[145px]" ></textarea>
            <button className="bg-emerald-400 w-[90%] mt-1 py-2 font-semibold">Create Task</button>
          </div>

        </form>
      </div>
  )
}

export default CreateTask
