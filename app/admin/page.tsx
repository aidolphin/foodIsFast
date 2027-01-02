"use client";
import {useEffect,useState} from "react";
import type {FormEvent} from "react";
import {defaultFoods} from "../../lib/foods";
type Item={id:number;name:string;category:string;price:number;note?:string;image?:string;description?:string;ingredients?:string};
export default function Admin(){
  const [items,setItems]=useState<Item[]>(defaultFoods);
  const [editing,setEditing]=useState<Item|null>(null);
  const [form,setForm]=useState({name:"",category:"",price:"",note:"",image:"",description:"",ingredients:""});
  const [auth,setAuth]=useState(false);
  const [token,setToken]=useState("");
  const [user,setUser]=useState("");
  const [pass,setPass]=useState("");
  const [error,setError]=useState("");
  const [busy,setBusy]=useState(false);

  const headers=()=>({Authorization:`Bearer ${token}`,"Content-Type":"application/json"});

  const load=async()=>{try{const r=await fetch("/api/foods",{headers:headers()});if(r.status===401){setToken("");setAuth(false);setError("Session expired, please login again");return}const d=await r.json();if(d.foods?.length)setItems(d.foods)}catch{setItems(defaultFoods)}};

  useEffect(()=>{
    if(token){fetch("/api/admin/me",{headers:headers()}).then(r=>r.json()).then(d=>{if(d.auth){setAuth(true);load()}else{setToken("");setAuth(false)}}).catch(()=>{})}
  },[token]);

  const login=async(e:FormEvent)=>{
    e.preventDefault();
    setBusy(true);setError("");
    try{
      const r=await fetch("/api/admin/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({username:user,password:pass})});
      if(!r.ok){setError("Invalid username or password");return}
      const d=await r.json();
      if(d.token){setToken(d.token);setAuth(true);await load();}
      else setError("Login failed");
    }catch{setError("Something went wrong")}
    finally{setBusy(false)}
  };
  const logout=async()=>{try{await fetch("/api/admin/logout",{method:"POST",headers:headers()})}catch{};setToken("");setAuth(false);setItems(defaultFoods);setUser("");setPass("")};
  const backToSite=()=>{window.location.href="/"};
  const editItem=(x:Item)=>{setEditing(x);setForm({name:x.name,category:x.category,price:String(x.price),note:x.note||"",image:x.image||"",description:x.description||"",ingredients:x.ingredients||""})};
  const deleteItem=async(id:number)=>{try{const r=await fetch("/api/foods",{method:"DELETE",headers:headers(),body:JSON.stringify({id})});if(!r.ok){setError("Delete failed");return}await load()}catch{setError("Delete failed")}};

  if(!auth) return <main style={{padding:24,fontFamily:"Arial,Helvetica,sans-serif",display:"grid",placeItems:"center",minHeight:"100vh"}}>
    <form onSubmit={login} className="adminLogin">
      <h1 style={{fontSize:1.6,margin:0}}>ORICO ONE</h1>
      <p style={{margin:0,color:"#666"}}>Admin Login</p>
      <input name="username" placeholder="Username" value={user} onChange={e=>setUser(e.target.value)} required autoComplete="username" />
      <input name="password" type="password" placeholder="Password" value={pass} onChange={e=>setPass(e.target.value)} required autoComplete="current-password" />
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
      <form onSubmit={async e=>{e.preventDefault();setBusy(true);const payload={name:form.name,category:form.category,price:Number(form.price),note:form.note||undefined,image:form.image||undefined,description:form.description||undefined,ingredients:form.ingredients||undefined};try{let r;if(editing){r=await fetch("/api/foods",{method:"PATCH",headers:headers(),body:JSON.stringify({id:editing.id,...payload})})}else{r=await fetch("/api/foods",{method:"POST",headers:headers(),body:JSON.stringify(payload)})};if(!r.ok){const err=await r.json().catch(()=>({}));setError(err.error||"Save failed");return};setForm({name:"",category:"",price:"",note:"",image:"",description:"",ingredients:""});setEditing(null);await load()}catch{setError("Save failed")}finally{setBusy(false)}}} className="adminForm">
        <input name="foodName" placeholder="Food name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required />
        <select name="category" value={form.category} onChange={e=>setForm({...form,category:e.target.value})} required><option value="">Category</option><option>Mo:Mo</option><option>Burger</option><option>Roll</option><option>Snacks</option><option>Noodles</option><option>Thukpa</option><option>Chicken</option><option>Street food</option><option>Hot Beverages</option><option>Cold Drinks & Lassi</option><option>Drinks</option><option>Meet & Chicken Snacks</option></select>
        <input name="price" placeholder="Price (Rs.)" type="number" min="0" value={form.price} onChange={e=>setForm({...form,price:e.target.value})} required />
        <input name="imageUrl" placeholder="Image URL" value={form.image} onChange={e=>setForm({...form,image:e.target.value})} />
        <textarea name="description" placeholder="Description" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} />
        <textarea name="ingredients" placeholder="Ingredients" value={form.ingredients} onChange={e=>setForm({...form,ingredients:e.target.value})} />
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
