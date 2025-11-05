'use client';
import { useState } from 'react';
import axios from 'axios';
import Link from 'next/link';

export default function Login(){
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const [msg,setMsg]=useState('');

  const submit=async()=>{
    try{
      const r = await axios.post(process.env.NEXT_PUBLIC_API+'/auth/login', {email,password});
      localStorage.setItem('token', r.data.access_token);
      setMsg('Logged in. You can now access protected features.');
    }catch(e){ setMsg('Login failed'); }
  }

  return (<div>
    <h2>Login</h2>
    <input placeholder="email" onChange={e=>setEmail(e.target.value)} />
    <input placeholder="password" type="password" onChange={e=>setPassword(e.target.value)} />
    <button onClick={submit}>Login</button>
    <p>{msg}</p>
    <p>New user? <Link href="/register">Register</Link></p>
  </div>);
}
