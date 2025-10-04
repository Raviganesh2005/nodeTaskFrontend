import { useState } from "react";

import "./Register.css"

function Register() {
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [result, setResult] = useState(null);
  const [errors, setErrors] = useState([]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault(); // fixed typo

    try {
      const res = await fetch("http://localhost:3000/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data), // removed extra semicolon
      });

      const response = await res.json();

      if (res.ok) {
        setResult(response);
        setErrors([]); // clear previous errors
      } else if (res.status === 400 || res.status === 500) {
        setErrors(response.errors || [{ msg: response.error }]);
      }
    } catch (error) {
      console.log(error);
      setErrors([{ msg: "Network error" }]);
    }
  };

  return (
    <div className="register">
      <h1>Register</h1>

      {result && <p style={{ color: "green" }}>{result.message}</p>}

      {errors.length > 0 &&
        errors.map((err, index) => (
          <p key={index} style={{ color: "red" }}>
            {err.msg}
          </p>
        ))}

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={data.name}
          onChange={handleChange}
        />
        <br />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={data.email}
          onChange={handleChange}
        />
        <br />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={data.password}
          onChange={handleChange}
        />
        <br />
        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default Register;
