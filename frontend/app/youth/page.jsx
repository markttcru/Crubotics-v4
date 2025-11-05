'use client'; import {useState,useEffect} from 'react'; import axios from 'axios';
const api = axios.create({headers:{Authorization:`Bearer ${typeof window!=='undefined'?localStorage.getItem('token'):''}`}});
export default function Youth(){
  const [items,setItems]=useState([]);
  const [form,setForm]=useState({name:'',owner_name:'',district:'',crop:'',hectare:0});
  useEffect(()=>{ api.get(process.env.NEXT_PUBLIC_API+'/gov/youth/projects').then(r=>setItems(r.data)).catch(()=>{}); },[]);
  const submit=async()=>{
    await api.post(process.env.NEXT_PUBLIC_API+'/gov/youth/projects', {...form, hectare: Number(form.hectare)});
    const r=await api.get(process.env.NEXT_PUBLIC_API+'/gov/youth/projects'); setItems(r.data);
  }
  return(<div><h2>Youth Projects</h2>
    <div style={{display:'grid',gap:8,maxWidth:500}}>
      {Object.keys(form).map(k=>(<input key={k} placeholder={k} onChange={e=>setForm({...form,[k]:e.target.value})}/>))}
      <button onClick={submit}>Create Project</button>
    </div>
    <pre>{JSON.stringify(items,null,2)}</pre></div>);
}