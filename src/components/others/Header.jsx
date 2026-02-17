import axios from "axios";
import React, { useEffect, useState } from "react";
import { allApis, baseURL } from "../../utils/utility";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";

function Header() {
  const [name, setName] = useState("");
  const [imgURL, setimgURL] = useState("");

  const navigate = useNavigate()

  const getMyAccount = async () => {
    const response = await axios.get(`${baseURL}/${allApis.getMyAccount}`, {
      headers: {
        Authorization: `Bearer ${Cookies.get("token")}`,
      },
    });
    
    setName(response.data.data.name);
    setimgURL(response.data.data.imgURL);
  };
  useEffect(() => {
    getMyAccount();
  }, []);

  const logout = () =>{
    Cookies.remove("token");
    navigate("/")
  }

  return (
    <div className="flex items-end justify-between mt-1 sm:mt-2">
      <div className="flex items-center gap-2">
        <img className="w-[30px] h-[30px] sm:w-[50px] sm:h-[50px] rounded-full" src={imgURL} />
        <span className="sm:text-3xl font-semibold capitalize"> {name} 🖐️</span>
      </div>
      <button className="bg-red-600 sm:text-lg font-medium cursor-pointer px-2 py-1  sm:px-5 sm:py-2 rounded-sm " 
       onClick={logout}
      >
        Logout
      </button>
    </div>
  );
}

export default Header;
