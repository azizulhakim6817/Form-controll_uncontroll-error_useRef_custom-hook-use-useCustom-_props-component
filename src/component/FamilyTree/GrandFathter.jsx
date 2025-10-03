import Aunt from "./Aunt";
import Dad from "./Dad";
import Uncle from "./Uncle";

const GrandFathter = ({assect}) => {
  return (
    <div>
      <h2>GrandFather</h2>
      <div className="flex">
        <Dad assect={assect}></Dad>
        <Uncle ></Uncle>
        <Aunt assect={assect}></Aunt>
      </div>
    </div>
  );
};

export default GrandFathter;
