import Brother from "./Brother";
import MySelf from "./MySelf";
import Sister from "./Sister";
import "./FamilyTree.css";

const Dad = ({ assect }) => {
  return (
    <div>
      <p>Dad</p>
      <section className="flex">
        <MySelf assect={assect}></MySelf>
        <Brother></Brother>
        <Sister assect={assect}></Sister>
      </section>
    </div>
  );
};

export default Dad;
