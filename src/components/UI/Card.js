import React from "react";
import "./Card.css";

const Card = (props) => {
  const dynamicClass = "card " + props.className;
  return <div className={dynamicClass}>{props.children}
  

  </div>
}
export default Card;