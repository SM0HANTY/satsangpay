import { BrowserRouter, Routes, Route, Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import logo from "./assets/logo.png";

const satsangList = ["Bhubaneswar", "Khar", "Bandra", "Andheri"];
const admins = satsangList.map((area) => ({ area, password: "1234" }));

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg,#0b0b0b,#1c1c1c)",
    color: "#f3d8a5",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
    fontFamily: "Arial",
  },
  card: {
    background: "rgba(255,255,255,0.04)",
    padding: "30px",
    borderRadius: "18px",
    width: "100%",
    maxWidth: "750px",
    textAlign: "center",
  },
  input: {
    width: "100%",
    padding: "10px",
    marginTop: "10px",
    borderRadius: "8px",
    border: "none",
  },
  btn: {
    padding: "10px 20px",
    marginTop: "10px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    fontWeight: "bold",
  },
};

function Home() {
  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <img src={logo} alt="logo" style={{ width: "100px" }} />
        <h1>SatsangPay</h1>
        <Link to="/login"><button style={styles.btn}>User Login</button></Link><br />
        <Link to="/register"><button style={styles.btn}>New User</button></Link><br />
        <Link to="/admin-login"><button style={styles.btn}>Admin Login</button></Link>
      </div>
    </div>
  );
}

function Register() {
  const [name,setName]=useState("");
  const [phone,setPhone]=useState("");
  const [satsang,setSatsang]=useState("");
  const navigate=useNavigate();

  const save=()=>{
    const users=JSON.parse(localStorage.getItem("users"))||[];
    users.push({name,phone,satsang,verified:false,contribution:0});
    localStorage.setItem("users",JSON.stringify(users));
    alert("Registered");
    navigate("/login");
  };

  return (
    <div style={styles.page}><div style={styles.card}>
      <h2>Register</h2>
      <input style={styles.input} placeholder="Name" onChange={e=>setName(e.target.value)} />
      <input style={styles.input} placeholder="Phone" onChange={e=>setPhone(e.target.value)} />
      <input list="areas" style={styles.input} placeholder="Area" onChange={e=>setSatsang(e.target.value)} />
      <datalist id="areas">{satsangList.map((a,i)=><option key={i} value={a}/>)}</datalist>
      <button style={styles.btn} onClick={save}>Register</button>
    </div></div>
  );
}

function Login() {
  const [phone,setPhone]=useState("");
  const navigate=useNavigate();

  const login=()=>{
    const users=JSON.parse(localStorage.getItem("users"))||[];
    const user=users.find(u=>u.phone===phone);
    if(user){
      localStorage.setItem("currentUser",JSON.stringify(user));
      navigate("/dashboard");
    } else alert("User not found");
  };

  return (
    <div style={styles.page}><div style={styles.card}>
      <h2>User Login</h2>
      <input style={styles.input} placeholder="Phone" onChange={e=>setPhone(e.target.value)} />
      <button style={styles.btn} onClick={login}>Login</button>
    </div></div>
  );
}

function Dashboard() {
  const user=JSON.parse(localStorage.getItem("currentUser"));

  return (
    <div style={styles.page}><div style={styles.card}>
      <h2>Welcome {user?.name}</h2>
      <p>🏛️ {user?.satsang}</p>
      <p>{user?.verified ? "✅ Verified":"⏳ Pending"}</p>
      <p>💰 My Contribution: ₹{user?.contribution}</p>
      <Link to="/"><button style={styles.btn}>Logout</button></Link>
    </div></div>
  );
}

function AdminLogin() {
  const [area,setArea]=useState("");
  const [password,setPassword]=useState("");
  const navigate=useNavigate();

  const login=()=>{
    const ok=admins.find(a=>a.area===area && a.password===password);
    if(ok){
      localStorage.setItem("adminArea",area);
      navigate("/admin");
    } else alert("Wrong details");
  };

  return (
    <div style={styles.page}><div style={styles.card}>
      <h2>Admin Login</h2>
      <input list="areas" style={styles.input} placeholder="Area" onChange={e=>setArea(e.target.value)} />
      <datalist id="areas">{satsangList.map((a,i)=><option key={i} value={a}/>)}</datalist>
      <input type="password" style={styles.input} placeholder="Password" onChange={e=>setPassword(e.target.value)} />
      <button style={styles.btn} onClick={login}>Login</button>
    </div></div>
  );
}

function Admin() {
  const area=localStorage.getItem("adminArea");
  const navigate=useNavigate();
  const users=JSON.parse(localStorage.getItem("users"))||[];
  const areaUsers=users.filter(u=>u.satsang===area);

  const verify=(phone)=>{
    const updated=users.map(u=>u.phone===phone?{...u,verified:true}:u);
    localStorage.setItem("users",JSON.stringify(updated));
    navigate(0);
  };

  const addMoney=(phone)=>{
    const amount=prompt("Enter contribution amount:");
    if(!amount) return;

    const updated=users.map(u=>
      u.phone===phone
        ? {...u, contribution:Number(u.contribution)+Number(amount)}
        : u
    );

    localStorage.setItem("users",JSON.stringify(updated));
    navigate(0);
  };

  const total = areaUsers.reduce((sum,u)=>sum+Number(u.contribution),0);

  return (
    <div style={styles.page}><div style={styles.card}>
      <h2>{area} Admin Panel</h2>
      <p>💰 Total Collection: ₹{total}</p>

      {areaUsers.map((u,i)=>(
        <div key={i} style={{background:"#222",padding:"12px",marginTop:"10px",borderRadius:"10px"}}>
          <p>{u.name} | {u.phone}</p>
          <p>{u.verified ? "✅ Verified":"⏳ Pending"}</p>
          <p>💰 ₹{u.contribution}</p>

          {!u.verified && <button style={styles.btn} onClick={()=>verify(u.phone)}>Verify</button>}
          <button style={styles.btn} onClick={()=>addMoney(u.phone)}>Add Contribution</button>
        </div>
      ))}

      <Link to="/"><button style={styles.btn}>Logout</button></Link>
    </div></div>
  );
}

function App(){
  return(
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/register" element={<Register/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/dashboard" element={<Dashboard/>}/>
        <Route path="/admin-login" element={<AdminLogin/>}/>
        <Route path="/admin" element={<Admin/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;