import React from "react";

const Event = () => {
  const handleClick = () => {
    console.log("You clicked me");
  };
  return (
    <div>
      <button onClick={handleClick}>Click Me</button>
    </div>
  );
};

export default Event;
