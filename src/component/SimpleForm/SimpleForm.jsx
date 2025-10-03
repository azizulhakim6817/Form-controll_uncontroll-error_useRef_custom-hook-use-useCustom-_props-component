const SimpleForm = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(e.target.name.value);
    console.log(e.target.email.value);
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Name..." />
        <br />
        <input type="email" name="email" placeholder="email..." />
        <br />
        <input type="submit" />
      </form>
    </div>
  );
};

export default SimpleForm;
