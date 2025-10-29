import { useEffect, useRef, useState } from "react";
import axios from "axios";
import Loading from "../../Components/Loading";
import { useNavigate } from "react-router-dom";
import Cookies from "universal-cookie";
export default function FormProduct({header="AddProduct",end="addProduct",product={id:"",category_id:"",name:"",description:"",price:"",amount:"",discount:"",rate:"",image:""}}){
    const cookie=new Cookies();
    const [form, setform] = useState({
        id:product.id,
        category_id: product.category_id,
        name: product.name,
        description: product.description,
        price: product.price,
        amount: product.amount,
        discount: product.discount,
        rate: product.rate,
        image: product.image
    });
    const openImage=useRef(null);
    const [err,seterr]=useState("");
    const [load,setload]=useState(false);
    const [categories,setcategories]=useState([]);
    const data=new FormData();
    data.append("id",form.id);
    data.append("name",form.name);
    data.append("category_id",form.category_id);
    data.append("description",form.description);
    data.append("discount",form.discount);
    data.append("price",form.price);
    data.append("amount",form.amount);
    data.append("rate",form.rate);
    data.append("image",form.image);
    const navigate=useNavigate();
    useEffect(()=>{
        axios.get("http://127.0.0.1:8000/api/getCategories",{
            headers:{
                Authorization:"Bearer "+  cookie.get("Bearer")
            },
        })
        .then((data)=>setcategories(data.data))
        .catch((err)=>console.log(err))
    },[])
    const optcat=categories.map((category,index)=><option key={index} value={category.id}>{category.name}</option>)    
    function handleform(e) {
    setform({ ...form, [e.target.name]: e.target.value });
    }
     function handleDeleteImage(){
        setform({...form,image:""});
    }
    async function submit(e) {
        e.preventDefault();
        setload(true);
        try {
        const res=await axios.post(`http://127.0.0.1:8000/api/${end}`, data,{
            headers:{
                        Authorization:"Bearer " + cookie.get("Bearer")
                  },
        });        
        setload(false);
        navigate("/dashboard/products");
        } catch (err) {
          console.log(err)
          setload(false);
        }
    }    
  return (
    <div className="container">
        <form className="addItem" onSubmit={submit}>
          <div className="half">
            <h1 style={{color:"#0d6efd"}}>{header}</h1>
            <div>
              <select required value={form.category_id} onChange={handleform} className="role" name="category_id">
                <option value="" disabled style={{background:"white"}}>Select Category</option>
                {optcat}
              </select>
              <input
                name="name"
                value={form.name}
                type="text"
                required
                placeholder="Name"
                onChange={handleform}
                ></input>
                <label>Name</label>
            </div>
            <div>
              <input
                value={form.description}
                name="description"
                type="text"
                required
                placeholder="Description"
                onChange={handleform}
                ></input>
                <label>Description</label>
            </div>
            <div>
                <input
                  value={form.price}
                  name="price"
                  type="number"
                  required
                  placeholder="Price"
                  onChange={handleform}
                  ></input>
                  <label>Price</label>
            </div>
            <div>
                <input
                  value={form.amount}
                  name="amount"
                  type="number"
                  required
                  placeholder="Amount"
                  onChange={handleform}
                  ></input>
                  <label>Amount</label>
            </div>
            <div>
              <input
                value={form.discount}
                name="discount"
                type="number"
                placeholder="Discount"
                onChange={handleform}
                ></input>
                <label>Discount</label>
            </div>
            <div>
              <input
                value={form.rate}
                name="rate"
                type="number"
                required
                placeholder="Rate"
                max={5}
                onChange={handleform}
                ></input>
                <label>Rate</label>
            </div>
            <div>
              <input
                name="image"
                type="file"
                ref={openImage}
                hidden
                placeholder="Image"
                onChange={(e)=>setform({...form,[e.target.name]:e.target.files[0]})}
                multiple
                ></input>
            </div>
            <div onClick={()=>openImage.current.click()} className="d-flex justify-content-center" style={{flexWrap:"wrap",cursor:"pointer"}}>
              <img src={"/cloud-2044823_1280.png"} alt="" width="150px"></img>
              <p style={{width:"100%",textAlign:"center",margin:"10px", color:"#0d6efd",fontWeight:"bold"}}>Upload Image</p>
            </div>
            {
              (typeof(form.image)==="object")?
                        <div style={{position:"relative",width:"fit-content"}}>
                            <button onClick={handleDeleteImage} style={{top:"-17px",right:"-7px",position:"absolute",background:"red", width:"25px",height:"25px",borderRadius:"50%", display:"flex",alignItems:"center",justifyContent:"center"}}>X</button>
                            <img src={URL.createObjectURL(form.image)} width="100%" style={{borderRadius:"6px"}} alt=""></img>
                            <div>
                                <p>Name : {form.image.name}</p>
                                <p>Size : {(form.image.size/1024)<900?(form.image.size/1024).toFixed(2)+"KB":(form.image.size/1024/1024).toFixed(2)+"MB"}</p>
                            </div>
                        </div>
              :(typeof(form.image)==="string")&&form.image!==""?
                        <div style={{position:"relative",width:"fit-content"}}>
                            <button onClick={handleDeleteImage} style={{top:"-17px",right:"-7px",position:"absolute",background:"red", width:"25px",height:"25px",borderRadius:"50%", display:"flex",alignItems:"center",justifyContent:"center"}}>X</button>
                            <img src={`http://127.0.0.1:8000/${form.image}`} width="200px" style={{borderRadius:"6px"}} alt=""></img>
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