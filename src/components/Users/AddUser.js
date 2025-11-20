import React,{useState} from "react";
import "./AddUser.css";
import Card from "../UI/Card";
import Button from "../UI/Button";
const AddUser = (props) => {

  const [userNameValue,setUserNameValue]=useState("");
  const [ageValue,setAgeValue]=useState("");

  const addUserNameValues=(event)=>{
    setUserNameValue(event.target.value);
  }

  const addAgeValue=(event)=>{
    setAgeValue(event.target.value);
  }

  const addUserHandler = (event) => {
    event.preventDefault();
    if(userNameValue.trim().length===0 || +ageValue<1){
      return;
    }
    props.onAddUser(userNameValue,ageValue);
    setAgeValue("");
    setUserNameValue("");
  };

  return (
    <Card className="input">
    <form onSubmit={addUserHandler} >
      <label htmlFor="username">Username</label>
      <input id="username" type="text" value={userNameValue} onChange={addUserNameValues}/>
      <label htmlFor="age">Age</label>
      <input id="age" type="number"  value={ageValue} onChange={addAgeValue}/>
      <Button type="submit">Add User</Button>
      </form>
    </Card>
  );
};

export default AddUser;
