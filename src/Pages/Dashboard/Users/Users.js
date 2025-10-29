import { faTrash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import axios from "axios";
import { useEffect, useState } from "react";
import { Table } from "react-bootstrap";
import { data, useNavigate } from "react-router-dom";
import Cookies from "universal-cookie";
import TableShow from "../../../Components/Dashboard/TableShow";
export default function Users(){
    const [users,setusers]=useState([]);
    const [limit,setlimit]=useState(8);
    const [page,setpage]=useState(1);
    const [flag,setflag]=useState(false);
    const [nousers,setnouser]=useState(false);
    const [item,setItem]=useState(false);
    const cookie=new Cookies();
    const token=cookie.get("Bearer");
    function changeItem(){
        setItem((prev)=>!prev);
    }
    useEffect(()=>{
        axios.get("http://127.0.0.1:8000/api/getUsers",{
            headers:{
                Authorization:"Bearer "+  token
            },
            params:{
                limit:limit,
                page:page
            }
        })
        .then((data)=>setusers(data.data))
        .then(()=>setnouser(true))
        .then(()=>setflag(true))
        .catch((err)=>console.log(err))
    },[item,page,limit]);
    function handlepage(number) {
        setpage(number);
    }
    if(users.length>0)
        if(users.data.length===0&&nousers&&page>1){
            setpage((prev)=>prev-1);
        }
    function handleLimit(e){
        setlimit(e.target.value);
    }
    const header=[
        {
            key:"id",
            name:"id"
        },
        {
            key:"name",
            name:"name"
        },
        {
            key:"email",
            name:"email"
        },
        {
            key:"status",
            name:"status"
        }
    ]
    
    return (
    <div className="w-100">
        {flag&&<TableShow target="email" limit={limit} page={page} handlepage={handlepage} handleLimit={handleLimit} header={header} total={users.total} data={users.data} title={"Users"} deleteItem={"deleteUser"} changeItem={changeItem} noItem={nousers}></TableShow>}
    </div>
    );
}