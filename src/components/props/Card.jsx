import React from "react";

const Card = ({ title, text, button }) => {
    return (
        <>
            <div className="container">
                <div className="card-parent">
                    <div className="card">
                        <h3 className="card-tittle">{title}</h3>
                        <p className="textt">{text}</p>
                        <button className="card-btn">{button}</button>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Card;