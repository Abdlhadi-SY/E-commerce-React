import { useRef, useState } from "react";
import axios from "axios";
import Loading from "../../Components/Loading";
import {useNavigate} from "react-router-dom";
import Cookies from "universal-cookie";
export default function FormCategory({category={name:"",image:""},header="AddCategory",end="addCategory",id=""}){
    const cookie=new Cookies();
    const [name, setname] = useState(category.name);
    const [image, setimage] = useState(category.image);
    const [err,seterr]=useState("");
    const [load,setload]=useState(false);
    const openImage=useRef(null);
    const form=new FormData();
    form.append("id",id);
    form.append("name",name);
    form.append("image",image);
    const navigate=useNavigate();
    console.log(form.get("image")?form.get("image"):"adoo");
    
    function handleDeleteImage(){
        setimage("");
    }
    async function submit(e) {
        e.preventDefault();
        setload(true);
        try {
            await axios.post(`http://127.0.0.1:8000/api/${end}`, form,{
                headers:{
                        Authorization:"Bearer " + cookie.get("Bearer")
                    },
        })
        .then((data)=>console.log(data.data))
        setload(false);
        navigate("/dashboard/categories");
        } catch (err) {
        console.log(err);
        setload(false);
        if(err.response.status===422)
            seterr("The Category is already exist");
        else
            seterr("Internal Server Error");
        }
    }    
    return (
        <div className="container">
            <form className="addItem" onSubmit={submit}>
            <div className="half">
                <h1 style={{color:"#0d6efd"}}>{header}</h1>
                <div>
                <input
                    type="text"
                    required
                    value={name}
                    placeholder="Name"
                    onChange={(e)=>setname(e.target.value)}
                ></input>
                <label>Name</label>
                </div>
                <div>
                <input
                    type="file"
                    placeholder="Image"
                    hidden
                    ref={openImage}
                    onChange={(e)=>setimage(e.target.files.item(0))}
                    style={{border:"1px solid black",boxShadow:"none"}}
                    >
                </input>
                </div>
                <div onClick={()=>openImage.current.click()} className="d-flex justify-content-center" style={{flexWrap:"wrap",cursor:"pointer"}}>
                    <img src={"/cloud-2044823_1280.png"} alt="" width="150px"></img>
                    <p style={{width:"100%",textAlign:"center",margin:"10px", color:"#0d6efd",fontWeight:"bold"}}>Upload Image</p>
                </div>
                {
                    (typeof(image)==="object")?
                        <div style={{position:"relative",width:"fit-content"}}>
                            <button onClick={handleDeleteImage} style={{top:"-17px",right:"-7px",position:"absolute",background:"red", width:"25px",height:"25px",borderRadius:"50%", display:"flex",alignItems:"center",justifyContent:"center"}}>X</button>
                            <img src={URL.createObjectURL(image)} width="100%" style={{borderRadius:"6px"}} alt=""></img>
                            <div>
                                <p>Name : {image.name}</p>
                                <p>Size : {(image.size/1024)<900?(image.size/1024).toFixed(2)+"KB":(image.size/1024/1024).toFixed(2)+"MB"}</p>
                            </div>
                        </div>
                    :(typeof(image)==="string")&&image!==""?
                        <div style={{position:"relative",width:"fit-content"}}>
                            <button onClick={handleDeleteImage} style={{top:"-17px",right:"-7px",position:"absolute",background:"red", width:"25px",height:"25px",borderRadius:"50%", display:"flex",alignItems:"center",justifyContent:"center"}}>X</button>
                            <img src={`http://127.0.0.1:8000/${image}`} width="200px" style={{borderRadius:"6px"}} alt=""></img>
                        </div>
                    :
                        ""
                }
                {load?<Loading border={"6px solid rgb(13, 110, 253)"}/>:<button>Save</button>}
                {err!==""&&<span className="error">{err}</span>}
            </div>
            </form>
        </div>
    );
}