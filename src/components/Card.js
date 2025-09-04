import React from "react";
import '../css/Card.css';


function Card(props)
{
    return(
        <div className="card-wrapper">
            <div className="card-container">
                <h1>{props.title}</h1>
                <p>{props.description}{}</p>
            </div>
        </div>
    )
}

export default Card;