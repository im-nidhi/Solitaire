import React from 'react'
import '../styles/blog.css'

export default function Blog() {
  const blog = [
  {
    id: 1,
    title: "Best Internship for MCA Students in Chandigarh",
    description: "Kickstart your IT career with practical training designed for MCA students. Gain hands-on experience in software development, databases, and emerging technologies while working on real-world projects.",
    img: "mca.jpg"
  },
  {
    id: 2,
    title: "Enrol in Our Java Internship Program",
    description: "Master Java programming with a structured internship program. Learn core and advanced Java, object-oriented programming, and build enterprise-level applications.",
    img: "java.png"
  },
 
  {
    id: 3,
    title: "Best Internship Opportunity for MBA",
    description: "Enhance your management skills with an internship program designed for MBA students. Focus on leadership, business analysis, finance, and marketing with exposure to live projects.",
    img: "mba.jpg"
  },
  {
    id: 4,
    title: "Best Internship for BCA Students in Chandigarh",
    description: "Get hands-on training in web development, software engineering, and IT tools with our specialized internship program for BCA students in Chandigarh.",
    features: "Coding practice, live projects, expert mentoring",
    img: "bca.jpg"
  },
   {
    id: 2,
    title: "Online Internship Opportunity for BBA",
    description: "A flexible online internship tailored for BBA students to explore business management, digital marketing, and corporate strategies. Learn from industry experts without leaving your home.",
    features: "Remote training, live sessions, project-based learning",
    img: "bba.jpg"
  },
  
  {
    id: 6,
    title: "Graphic Designing Internship in Mohali",
    description: "Turn creativity into a career with our graphic designing internship. Learn Adobe Photoshop, Illustrator, and design principles while creating real design projects.",
    img: "graphic.png"
  },
  {
    id: 7,
    title: "AI/ML Internships for Freshers in Mohali",
    description: "Dive into Artificial Intelligence and Machine Learning with our beginner-friendly internship. Work on predictive models, neural networks, and data analysis.",
    img: "ai.png"
  },
  {
    id: 8,
    title: "Mobile App Development Training in Mohali",
    description: "Build Android and iOS mobile applications from scratch. Learn Flutter, React Native, and native app development with guidance from experts.",
    img: "mobile.png"
  },
  {
    id: 9,
    title: "Best Digital Marketing Industrial Training",
    description: "Boost your career in marketing with a digital marketing internship. Gain skills in SEO, SEM, social media marketing, and Google Ads with live campaigns.",
    img: "digital.png"
  },
  {
    id: 10,
    title: "Master UI/UX Designing: Training Program",
    description: "Learn how to design engaging and user-friendly interfaces. Our UI/UX internship covers wireframing, prototyping, and usability testing with industry tools.",
    img: "ui.png"
  },
  {
    id: 11,
    title: "How to Choose the Right Programming Language",
    description: "Confused about which programming language to learn first? This guide explains the strengths of languages like Python, Java, C++, and JavaScript to help you decide.",
    img: "path.png"
  },
  {
    id: 12,
    title: "Why IT Students Should Choose Mohali",
    description: "Discover why Mohali is emerging as a hub for IT students. Learn about growing opportunities, training centers, and career growth in the tech industry.",
    img: "it.png"
  }
];

  return (
    <>
      <div className="blog-page">
        <img src="https://images.unsplash.com/photo-1531297484001-80022131f5a1?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8dGVjaHxlbnwwfHwwfHx8MA%3D%3D" alt="" />
        <h1>Blogs</h1>
      </div>
      

      {/* Blog Grid */}
      <div className="blog-grid container">
        {blog.map((b)=>(
          <div className="blog-items">
            <img src={b.img} alt="" />
            <h1> {b.title}</h1>
          <p> {b.description}</p>
          </div>
        ))}
      </div>
    </>
  )
}


