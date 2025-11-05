'use client';
import { useState } from 'react';
import axios from 'axios';

export default function Register(){
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const [role,setRole]=useState('youth');
  const [msg,setMsg]=useState('');

  const submit=async()=>{
    try{
      const r = await axios.post(process.env.NEXT_PUBLIC_API+'/auth/register', {email,password,role});
      setMsg('Registered: '+r.data.email);
    }catch(e){ setMsg('Registration failed'); }
  }

  return (<div>
    <h2>Register</h2>
    <input placeholder="email" onChange={e=>setEmail(e.target.value)} />
    <input placeholder="password" type="password" onChange={e=>setPassword(e.target.value)} />
    <input placeholder="role (youth/officer/admin/investor)" onChange={e=>setRole(e.target.value)} />
    <button onClick={submit}>Register</button>
    <p>{msg}</p>
  </div>);
}
