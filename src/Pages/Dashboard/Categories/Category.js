import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Cookies from "universal-cookie";
import FormCategory from "../../../Components/Dashboard/FormCategory";

export default function Category(){
    const {id}=useParams();
    const cookie=new Cookies();
    const[category,setcategory]=useState("");
    const[flag,setflag]=useState(false);
    const token=cookie.get("Bearer");
    useEffect(()=>{
        axios.get("http://127.0.0.1:8000/api/getCategory",{
            params:{id},
            headers:{
                Authorization:"Bearer "+  token
            },
        })
        .then((data)=>setcategory(data.data))
        .then(()=>setflag(true))
        .catch((err)=>console.log(err))
    },[])
    return flag&&<FormCategory category={category} header="Update" end="updateCategory" id={id}></FormCategory>
}