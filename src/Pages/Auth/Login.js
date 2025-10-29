import { useState } from "react";
import axios from "axios";
import Loading from "../../Components/Loading";
import Cookies from "universal-cookie";
import { Navigate, Outlet, replace, useNavigate } from "react-router-dom";
import Google from "./Google";
import { Link } from "react-router-dom";

export default function Login() {
  const [form, setform] = useState({
    email: "",
    password: "",
  });
  const [err,seterr]=useState("");
  const [load,setload]=useState(false);
  const cookie=new Cookies();
  const navigate=useNavigate();

  function handleform(e) {
    setform({ ...form, [e.target.name]: e.target.value });
  }
  async function submit(e) {
    e.preventDefault();
    setload(true);
    try {
      const res=await axios.post("http://127.0.0.1:8000/api/login", form);
      setload(false);
      const token=res.data.token;
      cookie.set("Bearer",token);  
      localStorage.setItem("user",JSON.stringify(res.data.user))    
      const role=res.data.user.status;
      role==="user"?window.location.pathname="/":navigate("/dashboard");
    } catch (err) {
      console.log(err);
      setload(false);
      seterr(err.response.data.message);
    }
  }
  return (
    <div className="container">
      <div>
        <form className="reg-log" onSubmit={submit}>
          <div className="half">
            <h1>Login</h1>
            <div>
              <input
                name="email"
                type="email"
                required
                placeholder="Email"
                onChange={handleform}
                ></input>
                <label>Email</label>
            </div>
            <div>
              <input
                name="password"
                type="password"
                required
                placeholder="Password"
                onChange={handleform}
                minLength="8"
                ></input>
                <label>Password</label>
            </div>
            {load?<Loading border={"6px solid blue"}/>:<button>Login</button>}
            <span style={{display:"block" ,fontSize: "20px" ,color: "gray",textAlign: "center",marginTop: "15px"}}>or</span>
            <hr style={{margin:"15px auto",width:"250px"}}></hr>
            <div className="d-flex align-items-center" style={{justifyContent:"space-between",textAlign:"center"}}>
            <a href="http://127.0.0.1:8000/api/login-google" style={{textDecoration:"none"}}>
              <div className="google" >
              <i className="fa-brands fa-google"></i>
              <span>Sign in with Google</span>
            </div>
            </a>
            <Link to={"/register"} className="go-reg-log" style={{margin:"0"}}>Sign Up</Link>
            </div>
            {err!==""&&<span className="error">{err}</span>}
          </div>
        </form>
      </div>
    </div>
  );
}
