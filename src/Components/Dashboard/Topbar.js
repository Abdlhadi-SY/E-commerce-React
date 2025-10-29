import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "./bars.css";
import { faBars } from "@fortawesome/free-solid-svg-icons";
import MenuContext from "../../Contexts/MenuContext";
import { Menu } from "../../Contexts/MenuContext";
import { useContext, useEffect, useState } from "react";
import { DropdownButton, DropdownItem } from "react-bootstrap";
import axios from "axios";
import Logout from "../../Pages/Auth/Logout";
import Cookies from "universal-cookie";
import { useNavigate } from "react-router-dom";
export default function Topbar(){
    const [name,setname]=useState("");
    const menu=useContext(Menu);
    const cookie=new Cookies();
    const nav=new useNavigate();
    const token=cookie.get("Bearer");
    useEffect(()=>{
            axios.get("http://127.0.0.1:8000/api/getLogUser",{
                headers:{
                    Authorization:"Bearer "+  token
                },
            })
            .then((data)=>setname(data.data.name))
            .catch((err)=>console.log(err))
        },[])
        async function handlelog(){
                try{
                    await axios.post(`http://127.0.0.1:8000/api/logout`,null,{
                        headers:{
                            Authorization:"Bearer " + token
                        },
                        
                    })
                    .then(()=> cookie.remove("Bearer", { path: '/' }))
                    nav("/login");
                }catch(err){
                    console.log(err);
                }
            }
    return (
    <div className="top-bar">
        <div className="top-l">
        <p>Topbar</p>
        <FontAwesomeIcon onClick={()=>menu.setopen((prev)=>!prev)} cursor={"pointer"} icon={faBars}></FontAwesomeIcon>
        </div>
        <div>
        <DropdownButton title={name}>
            <DropdownItem onClick={handlelog}>Logout</DropdownItem>
        </DropdownButton>
        </div>
    </div>
)
}