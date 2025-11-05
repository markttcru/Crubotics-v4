'use client'; import {useState} from 'react'; import axios from 'axios';
const api = axios.create({headers:{Authorization:`Bearer ${typeof window!=='undefined'?localStorage.getItem('token'):''}`}});
export default function Fleet(){
  const [telemetry,setTelemetry]=useState('{}'); const [command,setCommand]=useState('{}'); const [out,setOut]=useState('');
  return(<div><h2>Fleet Ops</h2>
    <h3>Send Telemetry</h3>
    <textarea rows={6} value={telemetry} onChange={e=>setTelemetry(e.target.value)} />
    <button onClick={async()=>{const r=await api.post(process.env.NEXT_PUBLIC_API+'/iot/fleet/telemetry', JSON.parse(telemetry)); setOut(JSON.stringify(r.data));}}>Send</button>
    <h3>Send Command</h3>
    <textarea rows={6} value={command} onChange={e=>setCommand(e.target.value)} />
    <button onClick={async()=>{const r=await api.post(process.env.NEXT_PUBLIC_API+'/iot/fleet/command', JSON.parse(command)); setOut(JSON.stringify(r.data));}}>Queue</button>
    <pre>{out}</pre></div>);
}