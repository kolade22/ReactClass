import React, { useState } from "react";
import Input from "../Props/Input";
import Button from "../Props/Button";
import DisplayTodo from "./DisplayTodo";

const AddTodo = () => {
  const [inputVal, setinputVal] = useState("");
  const [arrVal, setarrVal] = useState([]);
  const Addinfo = () => {
    setarrVal([...arrVal, inputVal]);
    console.log(arrVal);
  };
  return (
    <div>
      <Input
        onChange={(e) => setinputVal(e.target.value)}
        type="text"
        placeholder="Enter message..."
      />
      <Button onClick={Addinfo} text="Add Todo" />
      <DisplayTodo array={arrVal} />
    </div>
  );
};

export default AddTodo;
