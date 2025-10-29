import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Cookies from "universal-cookie";
import FormUser from "../../../Components/Dashboard/FormUser";

export default function User(){
    const {id}=useParams();
    const cookie=new Cookies();
    const[user,setuser]=useState({});
    const[flag,setflag]=useState(false);
    const token=cookie.get("Bearer");
    useEffect(()=>{
        axios.get("http://127.0.0.1:8000/api/getUser",{
            params:{id},
            headers:{
                Authorization:"Bearer "+  token
            },
        })
        .then((data)=>setuser(data.data))
        .then(()=>setflag(true))
        .catch((err)=>console.log(err))
    },[])
    return flag&&<FormUser header="Update" end="updateUser" user={user} hidden={true} ></FormUser>
}