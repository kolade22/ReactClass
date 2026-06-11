import React from "react";

const Button = (props) => {
  return (
    <div>
      <button className="btn btn-danger" onClick={props.onClick}>
        {props.text}
      </button>
      <br />
    </div>
  );
};

export default Button;
