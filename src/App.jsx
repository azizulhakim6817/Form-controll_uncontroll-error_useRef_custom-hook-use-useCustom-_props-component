import "./App.css";
import ControllField from "./component/ControllField/ControllField";
import FamilyTree from "./component/FamilyTree/FamilyTree";
import FormAction from "./component/FormAction/FormAction";
import HookForm from "./component/HookForm/HookForm";
import ProductManagement from "./component/ProductManagement/ProductManagement";
import SimpleForm from "./component/SimpleForm/SimpleForm";
import UncontrolledField from "./component/UncontrolledField/UncontrolledField";

function App() {
  return (
    <>
      <h1>Explore React Form</h1>
      {/* <SimpleForm></SimpleForm> */}
      {/*    <FormAction></FormAction> */}
      {/*  <ControllField></ControllField> */}
      {/*  <UncontrolledField></UncontrolledField> */}
      {/*  <HookForm></HookForm> */}
      {/*   <ProductManagement></ProductManagement> */}
      <FamilyTree></FamilyTree>
    </>
  );
}

export default App;
