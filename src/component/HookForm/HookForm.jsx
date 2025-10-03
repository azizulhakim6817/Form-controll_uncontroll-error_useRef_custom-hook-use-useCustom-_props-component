import useInputField from "../hooks/useInputField";

const HookForm = () => {
  const [name, nameOnchange] = useInputField("");
  const [email, emailOnchange] = useInputField("");
  const [password, passwordOnchange] = useInputField("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = {
      name,
      email,
      password,
    };
    // এখানে console.log ডিলিট করা হয়েছে
    // ফর্ম ডেটা সার্ভারে পাঠাতে চাইলে এখানেই API কল করবেন
    console.log("Form Data:", formData);
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={nameOnchange}
        />
        <br />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={emailOnchange}
        />
        <br />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={passwordOnchange}
        />
        <br />
        <input type="submit" value="Submit" />
      </form>
    </div>
  );
};

export default HookForm;
