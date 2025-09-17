import React from "react";
import JobCard from "../Components/JobCard";
import "../styles/Careers.css";

const jobs = [
  {
    title: "Product Designer",
    description: "We’re looking for a mid-level product designer to join our team.",
    type: "Full-time",
    location: "100% remote",
  },
  {
    title: "Engineering Manager",
    description: "We’re looking for an experienced engineering manager to join our team.",
    type: "Full-time",
    location: "100% remote",
  },
  {
    title: "Customer Success Manager",
    description: "We’re looking for a customer success manager to join our team.",
    type: "Full-time",
    location: "100% remote",
  },
  {
    title: "Account Executive",
    description: "We’re looking for an account executive to join our team.",
    type: "Full-time",
    location: "100% remote",
  },
  {
    title: "SEO Marketing Manager",
    description: "We’re looking for an experienced SEO marketing manager to join our team.",
    type: "Full-time",
    location: "100% remote",
  },
];

const Career = () => {
  return (
    <div className="careers-container">
      {/* Header */}
      <section className="careers-header">
        <h4 className="tag">We’re hiring!</h4>
        <h1>Be part of our mission</h1>
        <p>
          We’re looking for passionate people to join us on our mission. We value
          flat hierarchies, clear communication, and full ownership and responsibility.
        </p>

        {/* Category filters */}
        <div className="filters">
          {["Remote", "Development", "Design", "Marketing", "Customer Service", "Operations", "Finance", "Management"].map((cat, index) => (
            <button key={index} className="filter-btn">{cat}</button>
          ))}
        </div>
      </section>

      {/* Job Listings */}
      <section className="jobs-list">
        {jobs.map((job, i) => (
          <JobCard key={i} {...job} />
        ))}
      </section>

      {/* Footer Testimonial */}
      <section className="careers-footer">
        <blockquote>
          Untitled truly values work-life balance. We work hard and deliver, but at
          the end of the day you can switch off.
        </blockquote>
        <div className="author">
          <strong>Frankie Sullivan</strong>
          <p>Web Developer, Untitled</p>
        </div>
      </section>
    </div>
  );
};

export default Career;

