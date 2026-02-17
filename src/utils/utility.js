const baseURL = "http://localhost:8070/api"
const allApis ={
    signupApi : "auth/signup",
    loginApi : "auth/login",

    //Admin Apis
    createTaskApi : "admin/addtask",
    getallTaskApi : 'admin/getalltasks',
    getUsers : 'admin/getusers',
    deleteTaskApi : 'admin/deletetask',

    //Employee Apis
    getMyTasks : "employee/getmytasks",
    updateStatus : "employee/updatestatus",
    updateStatusFailed : "employee/updatestatusfailed",
    getMyAccount : 'employee/getmyaccount',
    getUpcomminTasks : 'employee/getupcomming',
    getPendingTasks : 'employee/getpendingtask',
    getCompletedTasks : 'employee/getcompletedtask',
    getfailTasks : 'employee/getfailedtask'
}

export {
    baseURL,
    allApis
}