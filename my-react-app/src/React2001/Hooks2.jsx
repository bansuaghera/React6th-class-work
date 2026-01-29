import React, { useState } from "react";

export default function Hooks2example() {
  const [user, setUser] = useState({
    Name: "Banshi",
    Age: 21,
    Profession: "Developer",
    ce: true,
    city: "Rajkot",
  });

  return (
    <>
      <input
        type="text"
        placeholder="Name"
        value={user.Name}
        onChange={(e) => setUser({ ...user, Name: e.target.value })}
      />
      <br/>

      <input
        type="text"
        placeholder="Age"
        value={user.Age}
        onChange={(e) => setUser({ ...user, Age: e.target.value })}
      />
      <br/>

      <input
        type="text"
        placeholder="Profession"
        value={user.Profession}
        onChange={(e) => setUser({ ...user, Profession: e.target.value })}
      />
      <br/>


      <input
        type="text"
        placeholder="City"
        value={user.city}
        onChange={(e) => setUser({ ...user, city: e.target.value })}
      />
      <br/>

      <input
        type="checkbox"
        checked={user.ce}
        onChange={(e) => setUser({ ...user, ce: e.target.checked })}
    
      />
      <br/>

      <h1>Diaplay Details: </h1>

      <h2> Name:{user.Name} </h2>
      <h2> Age: {user.Age} </h2>
      <h2 > Profesion: {user.Profession} </h2>
      <h2> City: {user.city} </h2>
      
    </>
  );
}
