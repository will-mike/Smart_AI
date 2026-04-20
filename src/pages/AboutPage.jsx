import React from "react";
import { useParams } from "react-router-dom";
import { Students } from "../components/constants";

const Aboutpage = () => {
  const { id } = useParams();

  const CurrentStudent = Students.find(
    (product) => product.id === parseInt(id),
  );
  return (
    <div className="bg-linear-to-br from-black to-green-900 h-screen">
      <div className="max-w-5xl mx-auto py-20 text-white">
        <h1 className="text-3xl font-bold mb-4">{CurrentStudent.name}</h1>
        <img
          src={CurrentStudent.image}
          alt={CurrentStudent.name}
          className="w-full h-96 object-cover rounded-md mb-4"
        />

        {/* <div className="font-semibold">
          <p>{CurrentStudent.gender}</p>
          <p>{CurrentStudent.course}</p>
          <p>{CurrentStudent.class}</p>
        </div> */}

        <p className="my-2">{CurrentStudent.description}</p>
      </div>
    </div>
  );
};

export default Aboutpage;