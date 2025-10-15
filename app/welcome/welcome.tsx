import React from "react";


function Welcome() {
  function eventHandler() {
    alert("Welcome Abhishek!");
  }


return (
  <div className="hello">
    <h1>Welcome back Abhishek!!</h1>
    <button onClick={eventHandler} className="btn">Click Me</button>
  </div>
);
}

export { Welcome };