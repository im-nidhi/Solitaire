import React from "react";

const JobCard = ({ title, description, type, location }) => {
  return (
    <div className="job-card">
      <div className="job-info">
        <h3>{title}</h3>
        <p>{description}</p>
        <div className="tags">
          <span>{location}</span>
          <span>{type}</span>
        </div>
      </div>
      <a href="#" className="apply-link">Apply →</a>
    </div>
  );
};

export default JobCard;
