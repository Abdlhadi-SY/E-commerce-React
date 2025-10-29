import { useEffect, useState } from "react";
import Cookies from "universal-cookie";
import axios from "axios";
import { Link } from "react-router-dom";

export default function Products(){
    const [products,setproducts]=useState([]);
    const [noproduct,setproduct]=useState(false);
    const [item,setItem]=useState(false);
    const cookie=new Cookies();
    const token=cookie.get("Bearer");
    function changeItem(){
        setItem((prev)=>!prev);
    }
    useEffect(()=>{
        axios.get("http://127.0.0.1:8000/api/getProducts",{
            headers:{
                Authorization:"Bearer "+  token
            },
        })
        .then((data)=>setproducts(data.data))
        .then(()=>setproduct(true))
        .catch((err)=>console.log(err))
    },[item])
    function handledelete(id){
        axios.post("http://127.0.0.1:8000/api/deleteProduct",{id},{
            headers:{
                Authorization:"Bearer "+  token
            },
        })
        .then(()=>changeItem())
        .catch((err)=>console.log(err))
    }
    const showProducts=products.map((product,index)=><div key={index} style={{zIndex:"2",margin:"20px",position: "relative"}}>
        <div className="meal" style={{borderRadius:"6px",margin:"20px auto",backgroundImage: `url(http://127.0.0.1:8000/${product.image})`,height:"200px",backgroundSize:"cover",backgroundPosition:"center"}}>
            <div style={{position:"relative"}}>
                <span style={{color:"white",fontSize:"20px"}}>{product.name}</span>
            </div>
        </div>
        <div className="d-flex justify-content-around align-items-center">
            <Link to={`${product.id}`}><button className="butt-item" style={{background:"#35C3BC"}}>Update</button></Link>
            <button onClick={()=>handledelete(product.id)} className="butt-item" style={{background:"red"}}>Delete</button>
        </div>
    </div>
    );
    return(
        <div className="w-100" style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(400px,1fr))"}}>
            {products.length===0&&noproduct?
            <h1 className="notexist">There are no Products</h1>:
            products.length===0?
            <h1 className="notexist">Loading...</h1>:
            showProducts
            }
        </div>
    );
}