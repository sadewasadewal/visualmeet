"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client"; //import the auth client


export default function Home() {

      const { data: session } = authClient.useSession() 

  const [name , setName] = useState("");
  const [email , setEmail] = useState("");
  const [password , setPassword] = useState("");
  
  const onSubmit = () => {
    authClient.signUp.email({
      name,
      email,
      password,
    },{
      onError: () => {
        window.alert("Error signing up");
    },
      onSuccess: () => {
        window.alert("Signed up successfully");
      }
    });
  }
    const onLogin = () => {
    authClient.signIn.email({
      email,
      password,
    },{
      onError: () => {
        window.alert("Error signing up");
    },
      onSuccess: () => {
        window.alert("Signed up successfully");
      }
    });
  }

  if (session) {
    return (
      <div className="flex flex-col p-4 gap-y-4 font-sans">
        <p>Logged in as {session.user.name}</p>
        <button onClick={() => authClient.signOut()} className="bg-red-500 text-white p-4 rounded-md">
          Sign out
        </button>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-y-10">
      <div className="p-4 flex flex-col gap-4 font-sans">  //sign up form
        <input className="border-3 p-4 rounded-md" 
        placeholder="Name" 
        value={name} 
        onChange={(e) => setName(e.target.value)} 
        />

        <input className="border-3 p-4 rounded-md " 
        placeholder="Email" 
        value={email} 
        onChange={(e) => setEmail(e.target.value)} 
        />

        <input className="border-3 p-4 rounded-md " 
        placeholder="Password"
        type="password" 
        value={password} 
        onChange={(e) => setPassword(e.target.value)} 
        />

        <Button className="p-6" onClick={onSubmit}>
          Sign Up
        </Button>
      </div>


      
      <div className="p-4 flex flex-col gap-4 font-sans">   //login form

        <input className="border-3 p-4 rounded-md " 
        placeholder="Email" 
        value={email} 
        onChange={(e) => setEmail(e.target.value)} 
        />

        <input className="border-3 p-4 rounded-md " 
        placeholder="Password"
        type="password" 
        value={password} 
        onChange={(e) => setPassword(e.target.value)} 
        />

        <Button className="p-6" onClick={onLogin}>
          Log in
        </Button>
      </div>
  </div>
  )
}