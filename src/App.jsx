import { useEffect, useState } from "react";

export default function App() {
  // 1. Yahan [] lagana zaroori tha
  const [usersData, setUserData] = useState([]); 

  useEffect(() => {
    getUserData();
  }, []);

  async function getUserData() {
    const url = "https://dummyjson.com/users";
    let response = await fetch(url);
    response = await response.json();
    console.log(response);
    
    // 2. Yahan .users lagana zaroori tha
    setUserData(response.users); 
  }

  return (
    <div>
      <h1>fetch data from API</h1>
      <h3>hello sir</h3>
      
      {/* 3. Ye map wala part add karna tha screen par dikhane ke liye */}
      {usersData.map((user) => (
        <div key={user.id} style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>
          <h4>{user.firstName} {user.lastName}</h4>
          <p>{user.age}</p>
        </div>
      ))}
      
    </div>
  )
}