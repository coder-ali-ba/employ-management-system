const baseURL = "http://localhost:8070/api"
const allApis ={
    signupApi : "auth/signup",
    loginApi : "auth/login",

    //Admin Apis
    createTaskApi : "admin/addtask",
    getallTaskApi : 'admin/getalltasks',
    getUsers : 'admin/getusers',
    deleteTaskApi : 'admin/deletetask'
}

export {
    baseURL,
    allApis
}