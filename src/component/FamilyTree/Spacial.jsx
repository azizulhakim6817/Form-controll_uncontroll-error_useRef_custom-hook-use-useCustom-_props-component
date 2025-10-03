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
