import React from "react";
import "../CSS/Button.css";
const Button = (props) => {
  return (
    <button onClick={props.onClick} className={props.className}>
      {props.buttonContex}
    </button>
  );
};

export default Button;
