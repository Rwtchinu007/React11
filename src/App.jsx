import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react'
// useEffect use hota h kisi bhi kaam ko side stack pe chlane k liye..

const App = () => {
  const [counter, setCounter] = useState(0);
  const [title, settitle] = useState("");
  useEffect(()=>{
    console.log("useEffect running");
  },[])
  return (
    <div className="container">
      <h1>{counter}</h1>
      <button onClick={() => {
        setCounter(counter+1)
      }}>Increase</button>
      <input type="text" value={title} onChange={(e)=>{
        settitle(e.target.value);
      }}/>
    </div>
  )
}

export default App