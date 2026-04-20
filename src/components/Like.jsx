import React, { useState } from "react";

const Like = () => {
  // const [like, setLike] = useState(0);
  const [isVisible, setisVisible] = useState(true);
  return (
    // <div
    //   style={{
    //     maxWidth: 500,
    //     margin: "auto",
    //   }}
    // >
    //   <h3>{like}</h3>
    //   <button onClick={() => setLike(like + 1)}>Like👍</button>
    //   <button onClick={() => setLike(like - 1)}>Dislike👎</button>
    //   <button onClick={() => setLike(0)}>Reset</button>
    // </div>
    <div>
      <button onClick={() => setisVisible(!isVisible)}>Visibe</button>
      <h1>{isVisible ? "If you like no visible" : ""}</h1>
    </div>
  );
};

export default Like;
