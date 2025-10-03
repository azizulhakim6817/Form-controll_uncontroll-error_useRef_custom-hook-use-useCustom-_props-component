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
