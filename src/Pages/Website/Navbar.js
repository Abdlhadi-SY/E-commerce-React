import { faShopify } from "@fortawesome/free-brands-svg-icons";
import { faHeadSideVirus, faPerson, faPersonRifle, faShop, faShopLock, faShoppingBasket, faShoppingCart, faShopSlash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {faHeart, faStar as regularStar} from "@fortawesome/free-regular-svg-icons"
import {faStar as solid} from "@fortawesome/free-solid-svg-icons"
import axios from "axios";
import { useContext, useEffect, useRef, useState } from "react";
import { Container, DropdownButton, DropdownItem } from "react-bootstrap";
import { data, Link, useNavigate } from "react-router-dom";
import Cookies from "universal-cookie";
import {searchProducts} from "../../Contexts/SearchContext";
import Register from "../Auth/Register";
import Login from "../Auth/Login";
import { faPersonDotsFromLine } from "@fortawesome/free-solid-svg-icons/faPersonDotsFromLine";
import { faPersonCirclePlus } from "@fortawesome/free-solid-svg-icons/faPersonCirclePlus";

export default function Navbar({name}){
    const cookie=new Cookies();
    const token=cookie.get("Bearer");
    const [items,setItems]=useState([]);
    const [search,setSearch]=useState("");
    const [fullHeight,setFullHeight]=useState(764);
    const [show,setShow]=useState({
        register:false,
        login:false
    });
    const user=JSON.parse(localStorage.getItem("user"))
    function handleShow(key){
        for (let auth in show) {     
            if(auth===key){
                setShow((pre)=>({...pre,[auth]:show[auth]?false:true}));
            }
            else
                setShow((pre)=>({...pre,[auth]:false}));
        }
    }
    const showDev=useRef(null);
    const {setProducts}=useContext(searchProducts);
    const nav=useNavigate();
    useEffect(()=>{
        setItems(JSON.parse(localStorage.getItem("products"))||[])
    },[]);

    function handleItems(){
        if(showDev.current.style.display==="none")
            showDev.current.style.display="block";
        else
            showDev.current.style.display="none";
        setItems(JSON.parse(localStorage.getItem("products")))
    }
    useEffect(()=>{
        setTimeout(() => {
            axios.get(`http://127.0.0.1:8000/api/searchProducts`,{
                params:{
                    name:search
                }
            })
        .then((data)=>setProducts(data.data))
        },5);
    },[search])
    
    function handleDelete(id){
        const products=items.filter((item)=>item.id!==id)
        localStorage.setItem("products",JSON.stringify(products))
        setItems(JSON.parse(localStorage.getItem("products")))
    }
    
    const showItems=items.map((item,index)=><div className="d-flex align-items-center justify-content-between" style={{border:"2px solid",background:"white",padding:"20px",borderRadius:"12px",marginBlock:"20px"}} key={index}>
        <img src={`http://127.0.0.1:8000/${item.image}`} width="100px" alt=""></img>
        <div>
            <p>{item.name}</p>
            <p>{item.description}</p>
        </div>
        <div>
            <span style={{color:"gold"}}>{item.price}$</span>
            <div className="d-flex" style={{gap:"3px"}}>
                {Array.from({length:item.rate}).map((_,index)=><FontAwesomeIcon key={index} icon={solid} style={{color:"gold"}}></FontAwesomeIcon>)}
                {Array.from({length:5-item.rate}).map((_,index)=><FontAwesomeIcon key={index} icon={regularStar}></FontAwesomeIcon>)}
            </div>
            <span>{item.quantity}</span>
        </div>
        <button className="butt-item" style={{background:"red"}} onClick={()=>handleDelete(item.id)}>X</button>
    </div>
    )    

    async function handlelog(){
        try{
            await axios.post(`http://127.0.0.1:8000/api/logout`,null,{
                headers:{
                    Authorization:"Bearer " + cookie.get("Bearer")
                },
                
            })
            .then(()=> cookie.remove("Bearer", { path: '/' }))
            .then(()=>localStorage.removeItem("user"))
            nav("/");
        }catch(err){
            console.log(err);
        }
    }
    window.addEventListener("scroll",()=>{
        setFullHeight(window.scrollY);
    })
    return(
        <Container >
            <div className="d-flex justify-content-between align-items-center" >
                <img width="100px" src="/Red Black Online Shopping Logo.png" alt=""></img>
                <div>
                    <input onChange={(e)=>setSearch(e.target.value)} value={search} type="search" placeholder="Search" style={{outline:"none",borderRadius:"6px",padding:"5px",border:"1px solid blue"}}></input>
                </div>
                <div style={{position:"relative"}}>
                    <FontAwesomeIcon onClick={handleItems} style={{fontSize:"25px",cursor:"pointer",color:"blue"}} icon={faShoppingCart}></FontAwesomeIcon>
                    <div ref={showDev} style={{display:"none",position:"absolute",left:"-300px",width:"500px", zIndex:"3",padding:"20px",borderRadius:"12px",background:"#cbd7cd",overflowY:"auto",height:"500px"}}>
                        <h1 style={{color:"blue"}}>Cart</h1>
                        {showItems}
                    </div>
                    <Link to={`favorites`}><FontAwesomeIcon icon={faHeart} style={{color:"blue",fontSize:"25px",cursor:"pointer",marginInline:"20px"}}></FontAwesomeIcon></Link>
                    <Link><FontAwesomeIcon icon={faHeadSideVirus}></FontAwesomeIcon></Link>
                    
                </div>
                {
                    token?
                        <DropdownButton title={user?.name}>
                            <DropdownItem onClick={handlelog}>Logout</DropdownItem>
                        </DropdownButton>
                    :
                        <div>
                            <button onClick={()=>handleShow("register")} className="butt-item" style={{background:"blue",color:"white",margin:"20px"}}>Sign Up</button>
                            <button onClick={()=>handleShow("login")} className="butt-item" style={{background:"blue",color:"white"}}>Login</button>
                        </div>
                }
            </div>
            {show.register&&
            !show.login&&
            <>
            <div style={{overflow:"hidden",position:"absolute",left:"0",top:"100px",width:"100%",height:764+fullHeight,background:"rgba( 0 ,0 ,0,0.5)",zIndex:"4"}}></div>
            <div style={{position:"absolute",zIndex:"5",width:"500px",background:"white",left:"50%",transition:"0.5s"}}><Register></Register></div>
            </>
            }
            {show.login&&
            !show.register&&
            <>
            <div style={{overflow:"hidden",position:"absolute",left:"0",top:"100px",width:"100%",height:764+fullHeight,background:"rgba( 0,0,0,0.5)",zIndex:"4"}}></div>
            <div style={{position:"absolute",zIndex:"5",width:"500px",background:"white",left:"50%",transition:"0.5s"}}><Login></Login></div>
            </>
            }
        </Container>
    );
}