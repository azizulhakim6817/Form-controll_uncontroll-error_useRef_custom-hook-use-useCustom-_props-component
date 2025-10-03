### 1. RSC মানে কী?

RSC = React Server Components

### 🔹 React Data Flow (Unidirectional)

React এ ডাটা সবসময় parent → child → grandchild → ... এইভাবে একদিকেই (uni-directional) যায়।
-> prop drilling

### Hook Form --------------------------------->

### 2. Server side Action to use ---> <form action=""></form>

```js
const FormAction = () => {
const handleActon = (formData) => {
console.log(formData.get("name"));
console.log(formData.get("email"));
};
return (

<div>
<form action={handleActon}>
<input type="text" name="name" placeholder="Name..." />
<br />
<input type="emial" name="email" placeholder="Email" />
<br />
<input type="submit" />
</form>
</div>
);
};

# 1. const handleSubmit = (e) => {

e.preventDefault();
console.log(e.target); <!-- Answer : target: form, type: submit
console.log(e.target); <!-- Answer : form,
console.log(e.target.name); <!-- Answer : <input type="text" name="name" placeholder="Name..." />
console.log(e.target.name.value); <!-- Answer : Aziuzl hakim
};
```

### 3. Controll-Field Form-data -------------------------

```js
import { useState } from "react";

export default function LoginForm() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value, // dynamic update
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Password validation
    if (formData.password.length < 6) {
      setError("Password must be 6 characters or longer");
      return;
    }

    setError("");
    console.log("Form submitted:", formData);
    // এখান থেকে API call বা অন্য কাজ করতে পারেন
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        name="email"
        placeholder="Enter email"
        value={formData.email}
        onChange={handleChange}
      />
      <br />
      <input
        type="password"
        name="password"
        placeholder="Enter password"
        value={formData.password}
        onChange={handleChange}
      />
      <br />
      {error && <p style={{ color: "red" }}>{error}</p>}
      <button type="submit">Submit</button>
    </form>
  );
}
```

### 5. uncontroll form-data ------------------------------------>

✅ আপনার কোডে কী হচ্ছে?
useRef("") → React একটা reference তৈরি করছে।
<input ref={emailRef} /> → React ওই DOM element এর সাথে ref connect করছে।
emailRef.current.value → form submit এর সময় ওই input এর আসল value তুলে আনা যাচ্ছে।
একইভাবে passwordRef দিয়েও password field access করা হচ্ছে।

🚀 Flow
User form এ কিছু টাইপ করলো।
React state update হচ্ছে না (কারণ এখানে useState ব্যবহার করা হয়নি)।
Submit এ ref.current.value দিয়ে সরাসরি DOM থেকে data পড়া হলো।

📌 Controlled vs Uncontrolled
Controlled → value + onChange + React state (useState) দিয়ে manage হয়।
Uncontrolled → ref ব্যবহার করে সরাসরি DOM থেকে data নেওয়া হয়।

```js
import { useRef } from "react";

const UncontrolledField = () => {
  const emailRef = useRef("");
  const passwordRef = useRef("");

  const handleSubmit = (e) => {
    e.preventDefault();
    //console.log(emailRef.current.value);
    const email = emailRef.current.value;
    const password = passwordRef.current.value;
    console.log(email, password);
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          ref={emailRef}
          type="email"
          name="email"
          placeholder="Email..."
        />
        <br />
        <input
          ref={passwordRef}
          type="password"
          name="password"
          placeholder="password..."
        />
        <br />
        <input type="submit" value="Submit" />
      </form>
    </div>
  );
};

export default UncontrolledField;
```

### 6. Final controlled Form and function declareded ---------

```js
import { useState } from "react";
const useInputField = (initialValue) => {
const [value, setValue] = useState(initialValue);

const handleOnChange = (e) => {
setValue(e.target.value);
};
return [value, handleOnChange];
};
export default useInputField;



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

    console.log("Form Data:", formData);

};

2nd methods--------------------------------------------------------
/* const handleSubmit = async (e) => {
  e.preventDefault();
  const formData = { name, email, password };

  const res = await fetch("https://your-api.com/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(formData),
  });

  const data = await res.json();
  console.log(data);
}; */

3th-methods ------------------------------------------------------
/* import axios from "axios";

const handleSubmit = async (e) => {
  e.preventDefault();
  await axios.post("https://your-api.com/register", { name, email, password });
};
 */

return (
<div>
<form onSubmit={handleSubmit}>
<input
type="text"
placeholder="Name"
value={name} // ✅ ঠিক করা হয়েছে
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
```

### 7. Custom Hook ----------------------------------------

```js
import GrandFathter from "./GrandFathter";
import "./FamilyTree.css";
import { createContext, useState } from "react";

export const AssestContext = createContext("");
export const MoneyContext = createContext(0);

const FamilyTree = () => {
  const [money, setMoney] = useState(0);
  const assect = "Diamond";
  const newAssect = "Gold";

  return (
    <div className="FamilyTree">
      <h3>Family Tree</h3>
      <h4>Total Family monney: {money}</h4>
      <MoneyContext value={[money, setMoney]}> /*  value={money, setMoney} */
        <AssestContext.Provider value={newAssect}>
          <GrandFathter assect={assect}></GrandFathter>
        </AssestContext.Provider>
      </MoneyContext>
    </div>
  );
};

export default FamilyTree;


export default FamilyTree;

***1st ***\*\*******useContext()************\*\*************
import { useContext } from "react";
import { AssestContext } from "./FamilyTree";

const Spacial = ({ name, assect }) => {
const newAssect = useContext(AssestContext);
console.log(newAssect);

return (
<div>
<p>Spcial: {name}</p>
<p>Asset: {assect}</p>
<p>New Asset: {newAssect}</p>
</div>
);
};

export default Spacial;
```

**_2st _**\*\***\*\***use()\***\*\*\*\*\*\*\***\*\*\***\*\*\*\*\*\*\***

```js
import { use } from "react";
import { MoneyContext } from "./FamilyTree";

const Brother = () => {
  const [money, setMoney] = use(MoneyContext);
  //console.log(money);
  return (
    <div>
      <p>Brothers</p>
      <button onClick={() => setMoney(money + 1000)}>Add 1000 Tk</button>
    </div>
  );
};

export default Brother;
```

**_3st _**\*\***\*\***use()\***\*\*\*\*\*\*\***\*\*\***\*\*\*\*\*\*\***

```js
import { use } from "react";
import { MoneyContext } from "./FamilyTree";

const Frinen = () => {
  const [money, setMoney] = use(MoneyContext);
  return (
    <div>
      <p>Friend</p>
      <p>Family got: {money}</p>
      <button>Add 1000 Tk</button>
    </div>
  );
};

export default Frinen;
```

**_4st _**\*\***\*\***use()\***\*\*\*\*\*\*\***\*\*\***\*\*\*\*\*\*\***

```js
import { use } from "react";
import Cousin from "./Cousin";
import "./FamilyTree.css";
import { MoneyContext } from "./FamilyTree";

const Aunt = ({ assect }) => {
  const [money, setMoney] = use(MoneyContext);

  const handleClick = () => {
    setMoney(money + 5000);
  };

  return (
    <div className="FamilyTree">
      <p>Anunt</p>
      <button onClick={handleClick}>Add 5000 Tk</button>
      <section className="flex">
        <Cousin assect={assect} name="Ramzan"></Cousin>
        <Cousin name="Ali"></Cousin>
      </section>
    </div>
  );
};

export default Aunt;
```

### 8. props component create-----

```js
import Frinen from "./Frinen";
import Spacial from "./Spacial";

const Cousin = ({ name, assect }) => {
  return (
    <div>
      <p>{name}</p>
      {name === "Ramzan" && <Spacial assect={assect}></Spacial>}
      {name === "Japsha" && <Frinen></Frinen>}
    </div>
  );
};

export default Cousin;


*************use**********************
import Cousin from "./Cousin";

const Uncle = () => {
  return (
    <div>
      <p>Uncle</p>
      <section className="flex">
        <Cousin name="Rafsan"></Cousin>
        <Cousin name="Japsha"></Cousin>
      </section>
    </div>
  );
};

export default Uncle;
```
