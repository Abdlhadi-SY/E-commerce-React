import { faPenToSquare, faTrash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import axios from "axios";
import { Pagination, Table } from "react-bootstrap";
import Cookies from "universal-cookie";
import { Link } from "react-router-dom";
import { useState } from "react";

export default function TableShow({target,limit=0,page=0,handlepage,handleLimit,header,data=[],title,deleteItem,changeItem,noItem,total}){
    let role=false;
    const cookie=new Cookies();
    const [search,setSearch]=useState("");
    const token=cookie.get("Bearer");
    function handledelete(id){
        axios.post(`http://127.0.0.1:8000/api/${deleteItem}`,{id},{
            headers:{
                Authorization:"Bearer "+  token
            },
        })
        .then(()=>changeItem())
        .catch((err)=>console.log(err))
    }
    
    const filterData=data.filter((obj)=>obj[target]?.toLowerCase().includes(search.toLowerCase()));
    
    const top=header.map((item1,index)=><th key={index}>{item1.name}</th>);
    const bot=filterData.map((item1,index)=><tr key={index}>
        {header.map((item2,index)=>{
            item1[item2.key]==="admin"?role=false:role=true;
            return(<td key={index}>{item1[item2.key]}</td>)
        })}
        <td>
            {
            role?
            <>
            <div>
                <Link to={`${item1.id}`}>
                <FontAwesomeIcon
                icon={faPenToSquare}
                color="rgb(13, 110, 253)"
                cursor="pointer"
                title="Update"
                style={{marginInline:"10px"}}
                />
                </Link>
                <FontAwesomeIcon
                icon={faTrash}
                color="red"
                cursor="pointer"
                title="Logout"
                onClick={()=>handledelete(item1.id)}
                />
            </div>
            </>:
            ""}
        </td>
    </tr>);
    const totalPages= Math.ceil(total / limit);    
    let paginationItems= [];
    for (let number = 1; number <= totalPages; number++) {
    paginationItems.push(
        <Pagination.Item   key={number} active={number === page} onClick={() => handlepage(number)}>
            {number}
        </Pagination.Item>
    );
    } 
    return(
        <>
        <input
            type="search"
            style={{margin:"20px 0",border:"1px solid white",boxShadow:"black 0 0 10px 0 ",outline:"none",borderRadius:"6px",padding:"5px"}}
            placeholder="Search"
            onChange={(e)=>setSearch(e.target.value)}
            
        ></input>
        <Table striped bordered hover>
            <thead>
                <tr>
                    {top}
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                {bot.length===0&&noItem?
                <tr><td colSpan={12} className="text-center">No {title} Found</td></tr>:
                bot.length===0?
                <tr><td colSpan={12} className="text-center">Loading...</td></tr>:
                bot
                }
            </tbody>
        </Table>
        <Pagination className="justify-content-center">{paginationItems}</Pagination>
        <select className="role" value={limit} onChange={handleLimit}>
            <option style={{color:"black",background:"white"}} disabled value={"0"}>Select Limit</option>
            <option value="3">3</option>
            <option value="5">5</option>
            <option value="8">8</option>
            <option value="10">10</option>
        </select>
        </>
    );
}