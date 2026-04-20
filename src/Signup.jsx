import React from "react";
function ProfileCard ({ name, age, job}){
    return (
        <div style = {{
            border : 1px solid,
            padding: "15px",
            margin: "10px",
            borderRadius: "8px",
            width: "200px"
        }}>
            <h3>{name}</h3>
            <p>Age: {age}</p>
            <p>Job: {job}</p>
        </div>
    );
}