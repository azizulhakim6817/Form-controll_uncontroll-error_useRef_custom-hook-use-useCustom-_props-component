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
      <MoneyContext value={[money, setMoney]}>
        <AssestContext.Provider value={newAssect}>
          <GrandFathter assect={assect}></GrandFathter>
        </AssestContext.Provider>
      </MoneyContext>
    </div>
  );
};

export default FamilyTree;
