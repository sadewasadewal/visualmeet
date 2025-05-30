"use client";

import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Input } from "@/components/ui/input";


export default function Home() {

  const [name , setName] = useState("");
  const [email , setEmail] = useState("");
  const [password , setPassword] = useState("");
  
  return (
  <div>
    <input 
    placeholder="Name" 
    value={name} 
    onChange={(e) => setName(e.target.value)} 
    />

    <input 
    placeholder="Email" 
    value={email} 
    onChange={(e) => setEmail(e.target.value)} 
    />

    <input 
    placeholder="Password"
    type="password" 
    value={password} 
    onChange={(e) => setPassword(e.target.value)} 
    />

     <Button>
      Sign Up
     </Button>
  </div>
  )
}