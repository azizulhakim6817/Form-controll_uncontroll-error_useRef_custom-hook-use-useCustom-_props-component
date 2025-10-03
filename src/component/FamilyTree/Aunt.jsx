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
