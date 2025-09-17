import React from "react";
import { useParams } from "react-router-dom";
import cardData from "../Data/CardData";
import './cardDetail.css'
import ai from '../../../public/ai.png'

const CardDetails = () => {
  const { id } = useParams();
  const card = cardData[id];

  if (!card) return <h2>Service not found</h2>;

  return (<>
  <div className="card-hero">
        <img src="https://images.pexels.com/photos/1181243/pexels-photo-1181243.jpeg?cs=srgb&dl=pexels-divinetechygirl-1181243.jpg&fm=jpg" alt="" />
        <h1>{card.head}</h1>
      </div>
      
    
    <div className="card-details">
      <div className="card-container">
        <div className="card-paragraph">
            <h1>{card.title}</h1>
            <p>{card.description}</p></div>
      <div className="card-img"><img src={card.image} alt={card.title} /></div>
      </div>
    </div>

    </>
  );
};

export default CardDetails;
