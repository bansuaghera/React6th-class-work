import React, { useState } from "react";

export function Form() {
  const [name, setname] = useState("");
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
  const [confirmpassword, setconfirmpassword] = useState("");
  const [gender, setgender] = useState("");
  const [country, setcountry] = useState("");
  const [color, setcolor] = useState("");
  const [dob, setdob] = useState("");

  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    let newErrors = {};

    if (!name) newErrors.name = "Name is required";

    if (!email) newErrors.email = "Email is required";

    const passwordRegex = /^(?=.*[A-Z])(?=.*\d).{6,}$/;
    if (!password) {
      newErrors.password = "Password is required";
    } else if (!passwordRegex.test(password)) {
      newErrors.password =
        "Must contain 1 uppercase, 1 number, min 6 chars";

    
    }

    if (!confirmpassword) {
      newErrors.confirmpassword = "Confirm password required";
    } else if (password !== confirmpassword) {
      newErrors.confirmpassword = "Passwords do not match";
    }

    if (!gender) newErrors.gender = "Select gender";
    if (!country) newErrors.country = "Select country";
    if (!dob) newErrors.dob = "Select date of birth";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      alert("Form submitted successfully!");
    }
  };
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setname(e.target.value)}
        />
        <div style={{ color: "red" }}>{errors.name}</div>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setemail(e.target.value)}
        />
        <div style={{ color: "red" }}>{errors.email}</div>

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setpassword(e.target.value)}
        />
        <div style={{ color: "red" }}>{errors.password}</div>

        <input
          type="password"
          placeholder="Confirm Password"
          value={confirmpassword}
          onChange={(e) => setconfirmpassword(e.target.value)}
        />
        <div style={{ color: "red" }}>{errors.confirmpassword}</div>

        Gender:
        <input
          type="radio"
          name="gender"
          value="Male"
          onChange={(e) => setgender(e.target.value)}
        /> Male
        <input
          type="radio"
          name="gender"
          value="Female"
          onChange={(e) => setgender(e.target.value)}
        /> Female
        <div style={{ color: "red" }}>{errors.gender}</div>

        <select value={country} onChange={(e) => setcountry(e.target.value)}>
          <option value="">Select Country</option>
          <option value="India">India</option>
          <option value="USA">USA</option>
        </select>
        <div style={{ color: "red" }}>{errors.country}</div>

        <input
          type="color"
          value={color}
          onChange={(e) => setcolor(e.target.value)}
        />
        <br/>

        <input
          type="date"
          value={dob}
          onChange={(e) => setdob(e.target.value)}
        />
        <div style={{ color: "red" }}>{errors.dob}</div>

        <input type="submit" value="Submit" />
      </form>
    </div>
  );
}

export default Form;
