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
