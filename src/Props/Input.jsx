import React from "react";

const Input = (props) => {
  return (
    <div>
      <input
        type="text"
        className={props.className}
        placeholder={props.placeholder}
        onChange={props.onChange}
      />
    </div>
  );
};

export default Input;
