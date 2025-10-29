import "./bars.css";
import {NavLink} from"react-router-dom";
import {FontAwesomeIcon} from"@fortawesome/react-fontawesome";
import {faPlus, faUsers} from"@fortawesome/free-solid-svg-icons";
import { useContext, useState } from "react";
import { Menu } from "../../Contexts/MenuContext";
import { Nav } from "./Navlink";

export default function Sidebar(){
    const [winres,setwinres]=useState(window.innerWidth);
    window.addEventListener("resize",()=>{
        setwinres(window.innerWidth);
    });
    const menu=useContext(Menu);
    const Navs=Nav.map((n,index)=>
        <NavLink key={index} to={n.to} className={n.className}>
        <FontAwesomeIcon icon={n.icon}></FontAwesomeIcon>
        <p className="m-0-10" style={{opacity:menu.isopen?"1":"0"}}>{n.title}</p>
        </NavLink>
    );
    return (
        <>
        <div style={{
            width:"100%",
            height:"100vh",
            position:"fixed",
            left:"0",
            top:"101px",
            background:"rgba(0,0,0,0.2)",
            display:winres<"768"&&menu.isopen?"block":"none"
        }}>
        </div>
        <div className="side-bar" style={{
        width:menu.isopen?"270px":"60px",
        left:winres<"768"?(!menu.isopen?"-100%":"0"):"0",
        position:winres<"768"?"fixed":"sticky"
        }}>
        {Navs}
    </div>
    </>
    )
}