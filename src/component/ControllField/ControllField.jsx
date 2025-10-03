import { useState } from "react";

const ControllField = () => {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");

  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(email, password, name);
    if (password.length < 6) {
      setError("Password must be 6 characters or longer");
    } else {
      setError("");
    }
  };

  const handlNameChange = (e) => {
    console.log(e.target.value);
    setName(e.target.value);
  };
  const handlEmailChange = (e) => {
    console.log(e.target.value);
    setEmail(e.target.value);
  };

  const handlePasswordChange = (e) => {
    console.log(e.target.value);
    setPassword(e.target.value);
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="name"
          placeholder="Name"
          name="name"
          required
          defaultValue={name}
          onChange={handlNameChange}
        />
        <br />
        <input
          type="email"
          placeholder="Email"
          name="email"
          required
          defaultValue={email}
          onChange={handlEmailChange}
        />
        <br />
        <input
          type="password"
          name="password"
          placeholder="Password"
          required
          defaultValue={password}
          onChange={handlePasswordChange}
        />
        <br />
        <input type="submit" value="Submit" />
      </form>
      <p>{error}</p>
    </div>
  );
};

export default ControllField;
