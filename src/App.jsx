
import { useEffect, useState } from "react";

export default function Example() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("ye screen par render hone ke baad chala");

    return () => {
      console.log("ye tab chala jab componet screen par aata hai");

    };
  }, []);

  return (
    <div>
      <h1> count: {count}</h1>
      <button onclick={() => setCount(count + 1)}>increase</button>
    </div>
  );
}