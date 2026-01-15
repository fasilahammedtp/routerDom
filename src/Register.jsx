import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    navigate("/login");
  };

  return (
    <div>
      <h2>Register Page</h2>
      <form onSubmit={handleRegister}>
        <input placeholder="Username" type="text" />
        <br />
        <input placeholder="Password" type="password" />
        <br />
        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default Register;
