import axios from "axios";
import { useEffect, useState } from "react";
import { Navigate, Outlet, replace, useNavigate } from "react-router-dom";
import Cookies from "universal-cookie";
import Loading from "../../Components/Loading";
import Err403 from "./Err403";

export default function RequireAuth({allowedrole="user"}){
    const [user,setuser]=useState({});
    const [fet,setfet]=useState(false);
    const cookie=new Cookies();
    const token=cookie.get("Bearer");
    const Navigate=useNavigate();
    useEffect(()=>{
        axios.get("http://127.0.0.1:8000/api/getLogUser",{
            headers:{
                Authorization:"Bearer "+  token
            },
        })
        .then((data)=>setuser(data))
        .then(()=>setfet((prev)=>!prev))
        .catch(()=>Navigate("/login",{replace:true}))
    },[])
        return (
            token?
            (allowedrole.includes(user.data?.status)?<Outlet/>:(fet&&<Err403/>)):
            Navigate("/login",{replace:true})
        );
}