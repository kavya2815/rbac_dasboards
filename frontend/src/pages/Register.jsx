import { useState } from "react";

const Register = () => {

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role_id: 4
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Register Page</h2>

      <input name="name" placeholder="Name" onChange={handleChange} /><br/><br/>
      <input name="email" placeholder="Email" onChange={handleChange} /><br/><br/>
      <input name="password" type="password" placeholder="Password" onChange={handleChange} /><br/><br/>

      <button>Register</button>
    </div>
  );
};

export default Register;