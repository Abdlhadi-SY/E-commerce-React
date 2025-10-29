import axios from "axios";
import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";

export default function WebsiteCategories(){
    const [categories,setCategories]=useState([]);
    useEffect(()=>{
        axios.get("http://127.0.0.1:8000/api/getCategories")
            .then((data)=>setCategories(data.data))
    },[]);
    const showCategories=categories.map((category,index)=><NavLink  to={`products/${category.id}`} key={index}><div className="d-flex align-items-center" style={{cursor:"pointer",gap:"5px",border:"3px solid rgb(13, 110, 253)",borderRadius:"35px",padding:"5px 25px"}}>
        <img style={{height:"70px",borderRadius:"50%"}} width="70px" src={`http://127.0.0.1:8000/${category.image}`} alt=""></img>
        <p style={{fontWeight:"bold"}}>{category.name}</p>
    </div>
    </NavLink>);
    return(
        <div className="d-flex justify-content-between align-items-center" style={{marginBlock:"10px"}}>
            {showCategories}
        </div>
    );
}