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

export default FormAction;
