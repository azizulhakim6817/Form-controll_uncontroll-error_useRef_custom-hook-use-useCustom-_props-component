import { useState } from "react";

const useInputField = (initialValue) => {
  const [value, setValue] = useState(initialValue);

  const handleOnChange = (e) => {
    setValue(e.target.value);
  };
  return [value, handleOnChange];
};
export default useInputField;
