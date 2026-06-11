import React from "react";

const DisplayTodo = ({ array }) => {
  return <div>{array && array.map((item) => <p>{item}</p>)}</div>;
};

export default DisplayTodo;
