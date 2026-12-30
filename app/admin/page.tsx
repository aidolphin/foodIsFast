"use client";
import {useEffect,useState} from "react";
import type {FormEvent} from "react";
import {defaultFoods} from "../../lib/foods";
type Item={id:number;name:string;category:string;price:number;note?:string;image?:string;description?:string;ingredients?:string};
export default function Admin(){
  if(typeof navigator!=="undefined"&&"serviceWorker"in navigator){navigator.serviceWorker.getRegistrations().then(r=>r.forEach(reg=>reg.unregister()));if("caches"in window)caches.keys().then(k=>k.forEach(x=>caches.delete(x)))}
  const [items,setItems]=useState<Item[]>(defaultFoods);
  const [editing,setEditing]=useState<Item|null>(null);
  const [form,setForm]=useState({name:"",category:"",price:"",note:"",image:"",description:"",ingredients:""});
  const [auth,setAuth]=useState(false);
  const [user,setUser]=useState("");
  const [pass,setPass]=useState("");
  const [error,setError]=useState("");
  const [busy,setBusy]=useState(false);

  const load=async()=>{try{const r=await fetch("/api/foods",{credentials:"include"});if(r.status===401){localStorage.removeItem("admin_token");setAuth(false);setError("Session expired, please login again");return}const d=await r.json();if(d.foods?.length)setItems(d.foods)}catch{setItems(defaultFoods)}};

  useEffect(()=>{
    fetch("/api/admin/me",{credentials:"include"}).then(r=>r.json()).then(d=>{if(d.auth){setAuth(true);load()}}).catch(()=>{});
  },[]);

  const login=async(e:FormEvent)=>{
    e.preventDefault();
    setBusy(true);setError("");
    try{
      const r=await fetch("/api/admin/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({username:user,password:pass}),credentials:"include"});
      if(!r.ok){setError("Invalid username or password");return}
      setAuth(true);await load();
    }catch{setError("Something went wrong")}
    finally{setBusy(false)}
  };
  const logout=async()=>{try{await fetch("/api/admin/logout",{method:"POST",credentials:"include"})}catch{};setAuth(false);setItems(defaultFoods);setUser("");setPass("")};
  const backToSite=()=>{window.location.href="/"};
  const editItem=(x:Item)=>{setEditing(x);setForm({name:x.name,category:x.category,price:String(x.price),note:x.note||"",image:x.image||"",description:x.description||"",ingredients:x.ingredients||""})};
  const deleteItem=async(id:number)=>{try{const r=await fetch("/api/foods",{method:"DELETE",headers:{"Content-Type":"application/json"},body:JSON.stringify({id}),credentials:"include"});if(!r.ok){setError("Delete failed");return}await load()}catch{setError("Delete failed")}};

  if(!auth) return <main style={{padding:24,fontFamily:"Arial,Helvetica,sans-serif",display:"grid",placeItems:"center",minHeight:"100vh"}}>
    <form onSubmit={login} className="adminLogin">
      <h1 style={{fontSize:1.6,margin:0}}>ORICO ONE</h1>
      <p style={{margin:0,color:"#666"}}>Admin Login</p>
      <input placeholder="Username" value={user} onChange={e=>setUser(e.target.value)} required />
      <input type="password" placeholder="Password" value={pass} onChange={e=>setPass(e.target.value)} required />
      {error&&<p style={{color:"#c00",margin:0}}>{error}</p>}
      <button type="submit" disabled={busy}>{busy?"Logging in…":"Login"}</button>
      <button type="button" className="backBtn" onClick={backToSite}>← Back to website</button>
    </form>
  </main>;

  return <main style={{padding:24,fontFamily:"Arial,Helvetica,sans-serif",lineHeight:1.5}}>
    <nav className="adminNav"><span className="adminBrand"><strong>ORICO ONE</strong><small>by foodisfast</small></span><button onClick={logout} className="adminLogout">Logout</button></nav>
    <div id="admin" style={{padding:24,fontFamily:"Arial,Helvetica,sans-serif"}}>
      <h1 style={{fontSize:1.8}}>Food Admin Dashboard</h1>
      <p style={{color:"#555"}}>Edit the menu</p>
      <form onSubmit={async e=>{e.preventDefault();setBusy(true);const payload={name:form.name,category:form.category,price:Number(form.price),note:form.note||undefined,image:form.image||undefined,description:form.description||undefined,ingredients:form.ingredients||undefined};try{let r;if(editing){r=await fetch("/api/foods",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:editing.id,...payload}),credentials:"include"})}else{r=await fetch("/api/foods",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload),credentials:"include"})};if(!r.ok){const err=await r.json().catch(()=>({}));setError(err.error||"Save failed");return};setForm({name:"",category:"",price:"",note:"",image:"",description:"",ingredients:""});setEditing(null);await load()}catch{setError("Save failed")}finally{setBusy(false)}}} className="adminForm">
        <input placeholder="Food name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required />
        <select value={form.category} onChange={e=>setForm({...form,category:e.target.value})} required><option value="">Category</option><option>Mo:Mo</option><option>Burger</option><option>Roll</option><option>Snacks</option><option>Noodles</option><option>Thukpa</option><option>Chicken</option><option>Street food</option><option>Hot Beverages</option><option>Cold Drinks & Lassi</option><option>Drinks</option><option>Meet & Chicken Snacks</option></select>
        <input placeholder="Price (Rs.)" type="number" min="0" value={form.price} onChange={e=>setForm({...form,price:e.target.value})} required />
        <input placeholder="Image URL" value={form.image} onChange={e=>setForm({...form,image:e.target.value})} />
        <textarea placeholder="Description" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} />
        <textarea placeholder="Ingredients" value={form.ingredients} onChange={e=>setForm({...form,ingredients:e.target.value})} />
        <button type="submit" disabled={busy}>{busy?"Saving…":editing?"Update Food":"Add Food"}</button>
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
