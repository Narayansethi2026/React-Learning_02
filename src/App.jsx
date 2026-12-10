import { use, useEffect, useState } from "react";

function App() {

 const [counter,setCounter]=useState(0);

 useEffect(()=>{
  callOnce();
 }, [])
  function callOnce() {
    console.log("callOnce function called");
  }

 
  return (
    <div>
      <h2> learning useEffect hooks</h2>
      <button onClick={()=> setCounter(counter+1)}>counter {counter}</button>
    </div>
  )

}
export default App;
