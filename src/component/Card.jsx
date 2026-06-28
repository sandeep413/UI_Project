import React from 'react'
import {Bookmark } from 'lucide-react';
const Card = (props) => {
  return (
    <div className="card">
        <div className="top">
          <img src= {props.logo} alt="" />
          <button>Save<Bookmark size={12}/></button>
        </div>
        <div className="center">
            <h3>{props.name} <span>{props.post}</span></h3>
            <h2><span>{props.role}</span></h2>
          <div>
            <h3>{props.tag1}</h3>
            <h3>{props.tag2}</h3>
          </div>

        </div>
        <div className="bottom">
            <div>
              <h3>{props.pay}</h3>
              <p>{props.location}</p>
            </div>
            <button>Apply</button>
        </div>
      </div>
  )
}
export default Card;
