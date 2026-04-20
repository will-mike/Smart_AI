import React, { useEffect, useState } from "react";
import Like from "./../components/Like";

const Contact = () => {
  const [like, setLike] = useState(0);
  const [dislike, setDislike] = useState(0);

  const fetchData = () => {
    console.log("data is being fetched");
  };

  useEffect(() => {
    fetchData();
  }, [like]);
  return (
    <div className="bg-linear-to-br text-white pt-20 from-black to-green-900 min-h-screen">
      <button
        className="mr-10 bg-blue-500 p-2 rounded-md"
        onClick={() => setLike((prevstate) => prevstate + 1)}
      >
        like
      </button>
      <button
        className="mr-10 bg-blue-500 p-2 rounded-md"
        onClick={() => setDislike((prevstate) => prevstate - 1)}
      >
        dislike
      </button>
      <button
        className="mr-10 bg-blue-500 p-2 rounded-md"
        onClick={() => {
          (setDislike(0), setLike(0));
        }}
      >
        reset
      </button>

      <p className="mt-10 text-2xl">
        Like:{like} dislike:{dislike}
      </p>
    </div>
  );
};

export default Contact;