import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login({ setToken }) {
  const [data, setData] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState([]);
  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
    };
    
    const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors([]);
    setResult(null);

    try {
      const res = await fetch("http://localhost:3000/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const response = await res.json();

        if (res.ok) {
          localStorage.setItem("token",response.token)
        setToken(response.token);
          setResult("Login successful!");
          navigate("/home")
      } else {
        // Handle errors array from backend
        setErrors(response.errors || [{ msg: response.error }]);
      }
    } catch (err) {
      setErrors([{ msg: "Something went wrong" }]);
    }
  };

  return (
    <div className="register">
      <h1>Login</h1>

      {result && <p style={{ color: "green" }}>{result}</p>}

      {errors.length > 0 &&
        errors.map((err, idx) => (
          <p key={idx} style={{ color: "red" }}>
            {err.msg}
          </p>
        ))}

      <form onSubmit={handleSubmit}>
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
        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;
