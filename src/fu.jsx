import React,{useState} from 'react'

function Function() {
    const inc=()=>{
        setCount(count+1);
    };
    const reset=()=>{
        setCount(0);
    };
    const dec=()=>{
        if(count>0)
        setCount(count-1);
    };
    
  return (
    <div>
      <h1>Function:{count}</h1>
      <button onClick={inc}>Increment</button>
      <button onClick={dec}>decrement</button>
      <button onClick={reset}>reset</button>
    </div>
  )
}
export default Function