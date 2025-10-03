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
