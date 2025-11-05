'use client'; import {useState} from 'react'; import axios from 'axios';
const api = axios.create({headers:{Authorization:`Bearer ${typeof window!=='undefined'?localStorage.getItem('token'):''}`}});
export default function Payments(){
  const [msg,setMsg]=useState('');
  const [form,setForm]=useState({project_id:'',method:'WIPAY',amount:0,currency:'TTD'});
  const submit=async()=>{ const r=await api.post(process.env.NEXT_PUBLIC_API+'/gov/payments/stipend', {...form, amount:Number(form.amount)}); setMsg(JSON.stringify(r.data)); }
  return(<div><h2>Stipend / Incentive</h2>
    <div style={{display:'grid',gap:8,maxWidth:400}}>
      {Object.keys(form).map(k=>(<input key={k} placeholder={k} onChange={e=>setForm({...form,[k]:e.target.value})}/>))}
      <button onClick={submit}>Queue Payment</button>
    </div><pre>{msg}</pre></div>);
}