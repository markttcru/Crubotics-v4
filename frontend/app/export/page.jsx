'use client'; import {useState,useEffect} from 'react'; import axios from 'axios';
const api = axios.create({headers:{Authorization:`Bearer ${typeof window!=='undefined'?localStorage.getItem('token'):''}`}});
export default function Export(){
  const [items,setItems]=useState([]);
  const [form,setForm]=useState({batch_id:'',product:'',quantity_kg:0,destination_country:'',certifications:'',permit_ids:''});
  const fetchItems=()=>api.get(process.env.NEXT_PUBLIC_API+'/gov/export/batches').then(r=>setItems(r.data));
  useEffect(()=>{ fetchItems(); },[]);
  const submit=async()=>{
    const payload={...form, quantity_kg:Number(form.quantity_kg),
      certifications:form.certifications?form.certifications.split(',').map(s=>s.trim()):[],
      permit_ids:form.permit_ids?form.permit_ids.split(',').map(s=>s.trim()):[]};
    await api.post(process.env.NEXT_PUBLIC_API+'/gov/export/batches', payload); fetchItems();
  }
  return(<div><h2>Export Compliance</h2>
    <div style={{display:'grid',gap:8,maxWidth:600}}>
      {['batch_id','product','quantity_kg','destination_country','certifications','permit_ids'].map(k=>(<input key={k} placeholder={k} onChange={e=>setForm({...form,[k]:e.target.value})}/>))}
      <button onClick={submit}>Create Batch</button>
    </div><pre>{JSON.stringify(items,null,2)}</pre></div>);
}