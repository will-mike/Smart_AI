import React from "react";
import "./profile.css";

const Profile = ({ name, age, image, gender }) => {
  return (
    <div>
      <img src={image} className="img" />
      <h1 className="header">{name}</h1>
      <p>{gender}</p>
      <p>{age}</p>
    </div>
  );
};

export default Profile;