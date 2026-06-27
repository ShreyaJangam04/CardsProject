import React from "react";
import { Bookmark } from "lucide-react";
import amazon from "../assets/amazon.jpeg";
const Card = (props) => {
  return (
    <div className="card">
      <div className="top">
        <img src={props.BrandLogo} alt="comapny.png" />
        <button>
          Save <Bookmark size={15} />
        </button>
      </div>
      <div className="center">
        <h3>
          {props.company} <span>{props.posted}</span>
        </h3>

        <h2>{props.post}</h2>

        <h4 id="left">{props.tag1}</h4>
        <h4 id="right">{props.tag2}</h4>
      </div>
      <div className="footer">
        <hr />
        <div className="bottom">
          <div id="left">
            <h3>{props.payment}</h3>
            <p>{props.location}</p>
          </div>
          <div id="right">
            <button>Apply Now</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;
