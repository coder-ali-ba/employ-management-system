import axios from "axios";
import React, { useEffect, useState } from "react";
import { allApis, baseURL } from "../../utils/utility";
import Cookies from "js-cookie";

function TaskListNumber() {
  const [upComming, setUpcomming] = useState([]);
  const [pendingTasks, setPendingTasks] = useState([]);
  const [completedTask, setCompletedTask] = useState([]);
  const [failedTask, setFailedTask] = useState([]);

  const getUpcommingTasks = async () => {
    const response = await axios.get(`${baseURL}/${allApis.getUpcomminTasks}`, {
      headers: {
        Authorization: `Bearer ${Cookies.get("token")}`,
      },
    });
    setUpcomming(response.data.data);
  };

  const getPendingTask = async () => {
    const response = await axios.get(`${baseURL}/${allApis.getPendingTasks}`, {
      headers: {
        Authorization: `Bearer ${Cookies.get("token")}`,
      },
    });
    setPendingTasks(response.data.data);
  };

  const getCompletedTask = async () => {
    const response = await axios.get(
      `${baseURL}/${allApis.getCompletedTasks}`,
      {
        headers: {
          Authorization: `Bearer ${Cookies.get("token")}`,
        },
      },
    );
    setCompletedTask(response.data.data);
  };

  const getFailedTask = async () => {
    const response = await axios.get(`${baseURL}/${allApis.getfailTasks}`, {
      headers: {
        Authorization: `Bearer ${Cookies.get("token")}`,
      },
    });
    setFailedTask(response.data.data);
  };
  useEffect(() => {
    (getUpcommingTasks(),
      getPendingTask(),
      getCompletedTask(),
      getFailedTask());
  }, []);

  return (
    <div id="top" className="flex mt-4 md:mt-10 justify-between gap-5 overflow-auto">
      <div className=" rounded-xl py-2 max-md:h-[100px] px-2 lg:py-6 lg:px-9 w-[600px] bg-red-400">
        <h1 className="lg:text-3xl font-semibold bg-red-500 w-fit px-2 rounded-sm">
          {upComming.length}
        </h1>
        <h2 className="lg:text-xl font-medium mt-1">Deadline </h2>
      </div>

      <div className=" rounded-xl py-2 max-md:h-[100px] px-2 lg:py-6 lg:px-9 w-[600px] bg-red-400">
        <h1 className="lg:text-3xl font-semibold  bg-red-500 w-fit px-2 rounded-sm">
          {pendingTasks.length}
        </h1>
        <h2 className="lg:text-xl font-medium mt-1">Task Pending</h2>
      </div>

      <div className="rounded-xl py-2 max-md:h-[100px] px-2 lg:py-6 lg:px-9 w-[600px] bg-red-400 ">
        <h1 className="lg:text-3xl font-semibold  bg-green-500 w-fit px-2 rounded-sm">
          {completedTask.length}
        </h1>
        <h2 className="lg:text-xl font-medium mt-1">Task Completed</h2>
      </div>

      <div className="rounded-xl py-2 max-md:h-[100px] px-2 lg:py-6 lg:px-9 w-[600px] bg-red-400">
        <h1 className="lg:text-3xl font-semibold bg-yellow-500 w-fit px-2 rounded-sm ">
          {failedTask.length}
        </h1>
        <h2 className="lg:text-xl font-medium mt-1">Failed Task</h2>
      </div>
    </div>
  );
}

export default TaskListNumber;
