"use client";
/* eslint-disable react-hooks/set-state-in-effect */
import {useEffect,useState} from "react";
import type {FormEvent} from "react";
import {defaultFoods} from "../page";
type Item={id:number;name:string;category:string;price:number;note?:string;image?:string;description?:string;ingredients?:string};
const USER="admin",PASS="admin123";
export default function Admin(){
  const [items,setItems]=useState<Item[]>([]);
  const [editing,setEditing]=useState<Item|null>(null);
  const [form,setForm]=useState({name:"",category:"",price:"",note:"",image:"",description:"",ingredients:""});
  const [auth,setAuth]=useState(false);
  const [user,setUser]=useState("");
  const [pass,setPass]=useState("");
  const [error,setError]=useState("");

  useEffect(()=>{
    try{
      const saved=JSON.parse(localStorage.getItem("foods")||"[]");
      setItems(saved.length?saved:defaultFoods);
      setAuth(localStorage.getItem("adminAuth")==="yes");
    }catch{setItems(defaultFoods)}
  },[]);

  const login=(e:FormEvent)=>{
    e.preventDefault();
    if(user===USER&&pass===PASS){localStorage.setItem("adminAuth","yes");setAuth(true);setError("")}
    else setError("Invalid username or password")
  };
  const logout=()=>{localStorage.removeItem("adminAuth");setAuth(false);setItems([]);setUser("");setPass("")};
  const backToSite=()=>{localStorage.removeItem("adminAuth");window.location.href="/"};
  const editItem=(x:Item)=>{setEditing(x);setForm({name:x.name,category:x.category,price:String(x.price),note:x.note||"",image:x.image||"",description:x.description||"",ingredients:x.ingredients||""})};
  const deleteItem=(id:number)=>{const next=items.filter(y=>y.id!==id);setItems(next);localStorage.setItem("foods",JSON.stringify(next))};

  if(!auth) return <main style={{padding:24,fontFamily:"Arial,Helvetica,sans-serif",display:"grid",placeItems:"center",minHeight:"100vh"}}>
    <form onSubmit={login} className="adminLogin">
      <h1 style={{fontSize:1.6,margin:0}}>ORICO ONE</h1>
      <p style={{margin:0,color:"#666"}}>Admin Login</p>
      <input placeholder="Username" value={user} onChange={e=>setUser(e.target.value)} required />
      <input type="password" placeholder="Password" value={pass} onChange={e=>setPass(e.target.value)} required />
      {error&&<p style={{color:"#c00",margin:0}}>{error}</p>}
      <button type="submit">Login</button>
      <button type="button" className="backBtn" onClick={backToSite}>← Back to website</button>
    </form>
  </main>;

  return <main style={{padding:24,fontFamily:"Arial,Helvetica,sans-serif",lineHeight:1.5}}>
    <nav className="adminNav"><span style={{lineHeight:1.2}}><strong style={{letterSpacing:".1em",display:"block",fontSize:"1.5rem"}}>ORICO ONE</strong><small style={{color:"#ff5c1a",fontSize:".65rem",letterSpacing:".13em",textTransform:"uppercase"}}>by foodisfast</small></span><button onClick={logout} style={{background:"#ff5c1a",color:"#fff",border:0,borderRadius:8,padding:"8px 12px",cursor:"pointer"}}>Logout</button></nav>
    <div id="admin" style={{padding:24,fontFamily:"Arial,Helvetica,sans-serif"}}>
      <h1 style={{fontSize:1.8}}>Food Admin Dashboard</h1>
      <p style={{color:"#555"}}>Add, edit or remove menu items. Changes appear on the frontend after reload.</p>
      <form onSubmit={e=>{e.preventDefault();const id=editing?.id||Date.now();const next={id,...form,price:Number(form.price),note:form.note||undefined,image:form.image||undefined,description:form.description||undefined,ingredients:form.ingredients||undefined};const list=editing?items.map(x=>x.id===editing.id?next:x):[...items,next];setItems(list);localStorage.setItem("foods",JSON.stringify(list));setForm({name:"",category:"",price:"",note:"",image:"",description:"",ingredients:""});setEditing(null)}} style={{display:"grid",gap:12,maxWidth:420,margin:"24px 0",padding:20,border:"1px solid #ddd",borderRadius:12}}>
        <input placeholder="Food name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required />
        <select value={form.category} onChange={e=>setForm({...form,category:e.target.value})} required><option value="">Category</option><option>Mo:Mo</option><option>Burger</option><option>Roll</option><option>Snacks</option><option>Noodles</option><option>Thukpa</option><option>Chicken</option><option>Street food</option><option>Hot Beverages</option><option>Cold Drinks & Lassi</option><option>Drinks</option><option>Meet & Chicken Snacks</option></select>
        <input placeholder="Price (Rs.)" type="number" min="0" value={form.price} onChange={e=>setForm({...form,price:e.target.value})} required />
        <input placeholder="Image URL" value={form.image} onChange={e=>setForm({...form,image:e.target.value})} />
        <textarea placeholder="Description" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} />
        <textarea placeholder="Ingredients" value={form.ingredients} onChange={e=>setForm({...form,ingredients:e.target.value})} />
        <button type="submit" style={{padding:10}}>{editing?"Update Food":"Add Food"}</button>
        {editing&&<button type="button" onClick={()=>{setEditing(null);setForm({name:"",category:"",price:"",note:"",image:"",description:"",ingredients:""})}}>Cancel</button>}
      </form>
      <h2>Menu ({items.length})</h2>
      <table style={{width:"100%",borderCollapse:"collapse",margin:"18px 0"}}>
        <thead><tr style={{textAlign:"left",borderBottom:"2px solid #ddd",padding:12}}><th>Name</th><th>Category</th><th>Price</th><th>Actions</th></tr></thead>
        <tbody>{items.map(x=>(
          <tr key={x.id} style={{borderBottom:"1px solid #eee",padding:12}}>
            <td>{x.name}</td><td>{x.category}</td><td>Rs. {x.price}</td>
            <td><button onClick={()=>editItem(x)}>Edit</button> <button onClick={()=>deleteItem(x.id)} style={{color:"#c00"}}>Delete</button></td>
          </tr>
        ))}</tbody>
      </table>
    </div>
  </main>;
}
