import { useState } from "react";
import axios from "axios";
import Loading from "../../Components/Loading";
import { useNavigate } from "react-router-dom";
import Cookies from "universal-cookie";
export default function FormUser({header="AddUser",end="addUser",user={id:"",name:"",email:"",password:"",status:""},hidden=false}){
  const cookie=new Cookies();
  const [form, setform] = useState({
    id:user.id,
    name: user.name,
    email: user.email,
    password: user.password,
    status: user.status,
  });
  const [err,seterr]=useState("");
  const [load,setload]=useState(false);
  const navigate=useNavigate();

  


  function handleform(e) {
    setform({ ...form, [e.target.name]: e.target.value });
  }
  async function submit(e) {
    e.preventDefault();
    setload(true);
    try {
      const res=await axios.post(`http://127.0.0.1:8000/api/${end}`, form,{
          headers:{
                    Authorization:"Bearer " + cookie.get("Bearer")
                },
      });
      setload(false);
      navigate("/dashboard/users");
    } catch (err) {
      console.log(err)
      setload(false);
      if(err.response.status===422)
        seterr("Email is already been taken");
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
                value={form.email}
                name="email"
                type="email"
                required
                placeholder="Email"
                onChange={handleform}
                ></input>
                <label>Email</label>
            </div>
            {
              hidden?
              "":
              <div>
                <input
                  value={form.password}
                  name="password"
                  type="password"
                  required
                  placeholder="Password"
                  onChange={handleform}
                  minLength="8"
                  ></input>
                  <label>Password</label>
              </div>
          }
            <select required value={form.status} onChange={handleform} className="role" name="status">
              <option value="" disabled style={{background:"white"}}>Select Role</option>
              <option value="admin">Admin</option>
              <option value="user">User</option>
            </select>
            {load?<Loading border={"6px solid rgb(13, 110, 253)"}/>:<button>Save</button>}
            {err!==""&&<span className="error">{err}</span>}
          </div>
        </form>
      </div>
  );
}