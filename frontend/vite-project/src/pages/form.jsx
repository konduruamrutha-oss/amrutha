import { useState } from "react"
function Form(){
    const {name,setName}=useState("");
    return(
        <>
        <input 
        type="text"
        placeholder="Enter name"
        onChange={(e)=>setName(e.target.value)}
        />
        <chr />
        <input type="password" placeholder="enter numbers"/>
        <hr/>
        <input type="email" placeholder="Email Id"/>
        <p>Your name:(name)</p>
        </>
    )
}