"use client";
import {useState} from "react";
export default function Admin(){
  const [name,setName]=useState(""),[cat,setCat]=useState(""),[price,setPrice]=useState("");
  const [items,setItems]=useState(()=>{try{return JSON.parse(localStorage.getItem("foods")||"[]")}catch{return[]}});
  const add=()=>{const n={name,category:cat,price:Number(price)};const next=[...items,n];setItems(next);localStorage.setItem("foods",JSON.stringify(next));setName("");setCat("");setPrice("")};
  return <main style={{padding:24}}><h1>Admin Dashboard</h1><div style={{display:"grid",gap:8,maxWidth:400}}><input placeholder="Name" value={name} onChange={e=>setName(e.target.value)}/><input placeholder="Category" value={cat} onChange={e=>setCat(e.target.value)}/><input placeholder="Price" value={price} onChange={e=>setPrice(e.target.value)}/><button onClick={add}>Add Food</button></div><ul>{items.map((x:{name:string;category:string;price:number},i:number)=><li key={i}>{x.name} - {x.category} - Rs. {x.price}</li>)}</ul></main>;
}
