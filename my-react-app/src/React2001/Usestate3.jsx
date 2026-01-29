import React, { useState } from "react";

export default function UseState3() {
  const [arr1, SetArr1] = useState([10, 20, 30, 40, 50]);
  const [val1, Setval1] = useState(0);
  const [val2, Setval2] = useState(0);

  const addElement = (v1) => {
    SetArr1([...arr1, v1]);
  };

  const removeElement = (v1) => {
    SetArr1(arr1.filter((x) => x !== v1));
  };

  const updateElement = (k2, v1) => {
    SetArr1(arr1.map((x) => (x === val1 ? val2 : x)));
  };

  // The return must be inside the function component
  return (
    <>
      <h1>Array elements are: {arr1}</h1>

      <br />
      <input
        type="number"
        onChange={(e) => Setval1(parseInt(e.target.value))}
        placeholder="Enter value to add"
      />
      <br />

      <input
        type="number"
        onChange={(e) => Setval2(parseInt(e.target.value))}
        placeholder="Enter the value to remove"
      />
      <br />

      <button onClick={() => addElement(val1)}>Add</button>
      <button onClick={() => removeElement(val2)}>Remove</button>
      <button onClick={() => updateElement(val1, val2)}>Update</button>
    </>
  );
}