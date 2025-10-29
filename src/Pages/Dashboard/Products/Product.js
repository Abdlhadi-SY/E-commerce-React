import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Cookies from "universal-cookie";
import FormProduct from "../../../Components/Dashboard/FormProduct";
export default function Product(){
    const {id}=useParams();
    const cookie=new Cookies();
    const[product,setProduct]=useState("");
    const[flag,setflag]=useState(false);
    const token=cookie.get("Bearer");
    useEffect(()=>{
        axios.get("http://127.0.0.1:8000/api/getProduct",{
            params:{id},
            headers:{
                Authorization:"Bearer "+  token
            },
        })
        .then((data)=>setProduct(data.data))
        .then(()=>setflag(true))
        .catch((err)=>console.log(err))
    },[])
    return flag&&<FormProduct product={product} header="Update" end="updateProduct" id={id}></FormProduct>
}