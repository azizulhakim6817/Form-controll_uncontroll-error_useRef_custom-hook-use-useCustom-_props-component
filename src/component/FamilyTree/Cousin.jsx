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
