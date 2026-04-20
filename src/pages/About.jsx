import React from "react";
import { student } from "../components/constants";
import { Link } from "react-router-dom";

function About() {
  return (
    <div className="bg-linear-to-br pt-20 text-white px-4 from-black to-green-900 min-h-screen">
      <h1 className="text-2xl">Our Products</h1>

      <div className="grid grid-cols-2 gap-4 mt-10">
        {student.map((student, index) => (
          <div key={index} className="border border-white/20 rounded-lg my-4">
            {/*}product image*/}
            <img
              src={student.image}
              alt={student.name}
              className="w-full h-60 object-cover rounded-md"
            />
            {/*product description*/}
            <div className="p-4">
              <Link to={`/student/${student.id}`}>
                <p className="hover:underline text-2xl font-semibold cursor-pointer">
                  {student.name}
                </p>
              </Link>
              <p>{student.gender}</p>
              <p className="font-bold">{student.class}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default About;
