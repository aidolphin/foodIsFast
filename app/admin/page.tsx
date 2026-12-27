"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {defaultFoods} from "../page";
type Item={id:number;name:string;category:string;price:number;note?:string;image?:string;description?:string;ingredients?:string};
export default function Admin(){
  const [items,setItems]=useState<Item[]>([]);
  const [editing,setEditing]=useState<Item|null>(null);
  const [form,setForm]=useState({name:"",category:"",price:"",note:"",image:"",description:"",ingredients:""});
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(()=>{try{const saved=JSON.parse(localStorage.getItem("foods")||"[]");setItems(saved.length?saved:defaultFoods)}catch{setItems(defaultFoods)}},[]);
  const save=()=>{const id=editing?.id||Date.now();const next={id,...form,price:Number(form.price),note:form.note||undefined,image:form.image||undefined,description:form.description||undefined,ingredients:form.ingredients||undefined};const list=editing?items.map(x=>x.id===editing.id?next:x):[...items,next];setItems(list);localStorage.setItem("foods",JSON.stringify(list));setForm({name:"",category:"",price:"",note:"",image:"",description:"",ingredients:""});setEditing(null)};
  const remove=(id:number)=>{const next=items.filter(x=>x.id!==id);setItems(next);localStorage.setItem("foods",JSON.stringify(next))};
  const start=(x:Item)=>{setEditing(x);setForm({name:x.name,category:x.category,price:String(x.price),note:x.note||""})};
  return <main style={{padding:24,fontFamily:"Arial,Helvetica,sans-serif"}}>
    <nav style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 24px",background:"#171510",color:"#fff",position:"sticky",top:0,zIndex:10}}><span style={{lineHeight:1.2}}><strong style={{letterSpacing:".1em",display:"block",fontSize:1.1}}>ORICO ONE</strong><small style={{color:"#ff5c1a",fontSize:".65rem",letterSpacing:".13em",textTransform:"uppercase"}}>by Foodisfast</small></span><div style={{display:"flex",gap:16,alignItems:"center"}}><Link href="/" style={{color:"#fff"}}>Menu</Link><a href="#admin" style={{color:"#fff"}}>Dashboard</a><a href="#foods" style={{color:"#fff"}}>Foods</a><button onClick={()=>{localStorage.removeItem("foods");window.location.href="/"}} style={{background:"#ff5c1a",color:"#fff",border:0,borderRadius:8,padding:"8px 12px",cursor:"pointer"}}>Logout</button></div></nav>
    <div id="admin" style={{padding:24,fontFamily:"Arial,Helvetica,sans-serif"}}>
    <h1 style={{fontSize:1.8}}>Food Admin Dashboard</h1>
    <p style={{color:"#555"}}>Add, edit or remove menu items. Changes appear on the frontend after reload.</p>
    <form onSubmit={e=>{e.preventDefault();save()}} style={{display:"grid",gap:8,maxWidth:420,margin:"18px 0",padding:16,border:"1px solid #ddd",borderRadius:12}}>
      <input placeholder="Food name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required />
      <select value={form.category} onChange={e=>setForm({...form,category:e.target.value})} required><option value="">Category</option><option>Mo:Mo</option><option>Burger</option><option>Roll</option><option>Snacks</option><option>Noodles</option><option>Thukpa</option><option>Chicken</option><option>Street food</option><option>Hot Beverages</option><option>Cold Drinks & Lassi</option><option>Drinks</option><option>Meet & Chicken Snacks</option></select>
      <input placeholder="Price (Rs.)" type="number" min="0" value={form.price} onChange={e=>setForm({...form,price:e.target.value})} required />
      <input placeholder="Note (optional)" value={form.note} onChange={e=>setForm({...form,note:e.target.value})} />
      <input placeholder="Image URL" value={form.image} onChange={e=>setForm({...form,image:e.target.value})} />
      <textarea placeholder="Description" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} />
      <textarea placeholder="Ingredients" value={form.ingredients} onChange={e=>setForm({...form,ingredients:e.target.value})} />
      <button type="submit" style={{padding:10}}>{editing?"Update Food":"Add Food"}</button>
      {editing&&<button type="button" onClick={()=>{setEditing(null);setForm({name:"",category:"",price:"",note:"",image:"",description:"",ingredients:""})}}>Cancel</button>}
    </form>
    <h2>Menu ({items.length})</h2>
    <table style={{width:"100%",borderCollapse:"collapse"}}>
      <thead><tr style={{textAlign:"left",borderBottom:"2px solid #ddd"}}><th>Name</th><th>Category</th><th>Price</th><th>Actions</th></tr></thead>
      <tbody>{items.map(x=><tr key={x.id} style={{borderBottom:"1px solid #eee"}}><td>{x.name}</td><td>{x.category}</td><td>Rs. {x.price}</td><td><button onClick={()=>start(x)}>Edit</button> <button onClick={()=>remove(x.id)} style={{color:"#c00"}}>Delete</button></td></tr>)}</tbody>
    </table>
    </div>
  </main>;
}
