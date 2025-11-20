import React from "react";
import "./Button.css";

const Button=(props)=>{
    return <button type={props.value} className="button">{props.children}</button>
}

export default Button;