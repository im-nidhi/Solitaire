import React, { useState } from 'react'
import { Link } from "react-router-dom";
import '../styles/home.css'
import Login from "../Pages/Login"
import cardData from "../Components/Data/CardData"

const Home = ({ onRegisterClick }) => {
  // const [user, setUser] = useState(0);

  // // If you want to log when Home renders, use useEffect
  // // import useEffect above if you want to use this
  // React.useEffect(() => {
  //   console.log(<Login />)
  // }, []);

  return (
    <>

      <div className="hero-home">
        <div>
          <h1>Welcome to Our Educational Website</h1>
          <p>Learn. Grow. Succeed.</p>
          <button onClick={onRegisterClick}>Enroll Now</button>

        </div>
      </div>
    
  {/* _____________________________Cards____________________________________________ */}

  {/* <div className="cards-container">
    
      <div className="card" style={{ backgroundImage: "url('https://www.almondsolutions.com/images/blog-ui-ux-150223.jpg')" }}>
        <div className="overlay">
          <h2>UX & UI Design</h2>
        </div>
      </div>

    
      <div className="card" style={{ backgroundImage: "url('https://media.licdn.com/dms/image/v2/D4E12AQFhTbG0mUclAw/article-cover_image-shrink_720_1280/article-cover_image-shrink_720_1280/0/1676372768632?e=2147483647&v=beta&t=iBdnf8SFCq1PZJM-sf6NrxUcdhFoWLKOFqKQsjr08zo')" }}>
        <div className="overlay dark">
          <h2>Mobile Applications</h2>
         </div>
      </div>

      
      <div className="card" style={{ backgroundImage: "url('https://media.istockphoto.com/id/1503858430/vector/website-software-development-concept-web-design-site-and-mobile-app-on-laptop-testing-on.jpg?s=612x612&w=0&k=20&c=k8ckKsgOrPPxohAA_ywg2VXZzdCPptEbOlleRV8Kb7c=')" }}>
        <div className="overlay">
          <h2>Web Development</h2>
        </div>
      </div>

      <div className="card" style={{ backgroundImage: "url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSP2kBX6lCLOzl5_LQDpHjcfV7blZXk8P3YfQ&s')" }}>
        <div className="overlay">
          <h2>Enterprise Applications</h2>
        </div>
      </div>

      <div className="card" style={{ backgroundImage: "url('https://s44783.pcdn.co/in/wp-content/uploads/sites/3/2023/03/How-to-Learn-Digital-Marketing.jpg.optimal.jpg')" }}>
        <div className="overlay">
          <h2>Digital Marketing</h2>
        </div>
      </div>

      <div className="card" style={{ backgroundImage: "url('https://5.imimg.com/data5/SELLER/Default/2025/1/477843521/UQ/GE/FZ/147981812/ongoing-maintenance-support-services.png')" }}>
        <div className="overlay">
          <h2>Support & Maintenance</h2>
        </div>
      </div>
    </div> */}

    <div className="cards-container">
        {Object.entries(cardData).map(([id, card]) => (
          <Link key={id} to={`/services/${id}`}>
            <div
              className="card"
              style={{ backgroundImage: `url(${card.image})` }}
            >
              <div className="overlay">
                <h2>{card.title}</h2>
              </div>
            </div>
          </Link>
        ))}
      </div>

{/* _____________________________________Cards Close__________________________________________ */}

    <div className="about-section">
      <div className="about-card">
        <h2>About Us</h2>
        <p>
          Solitaire Infosystems Pvt. Ltd. was established as a company in Mohali
          in 2011 with an aim of becoming the best IT service provider across the
          globe. Our company is nurtured by a team of experienced professionals
          who deliver their best knowledge on every project they are assigned. We
          believe in improving our skills every single day to deliver high-quality
          results to our clients to enhance their business, sales, leads, and ultimately, profits.
        </p>
        <button className="btn-red">VIEW MORE</button>
      </div>

      <div className="about-card">
        <h2>Our Expertise</h2>
        <p>
          Solitaire Infosystems helps enterprises, whether established or startups,
          to build and grow customer-centric digital products for mobile and web.
          Our clients trust our experience of over a decade and our expertise that
          we have gained after numerous successful deliveries in various fields. We
          deliver satisfactory services to our clients with an aim of helping their
          business in growing and reaching their organizational goals.
        </p>
        <button className="btn-blue">VIEW MORE</button>
      </div>
    </div>


<section className="why-choose-us">
  <div className="container">
    <h2>Why Choose Us</h2>
    <p className="intro-text">We stand out by delivering value, trust, and results. Here’s why our clients choose us:</p>
    
    <div className="reasons">
      <div className="reason-card">
        <i className="fas fa-star"></i>
        <h3>Quality Services</h3>
        <p>We ensure top-notch services with attention to detail and excellence in every project.</p>
      </div>
      
      <div className="reason-card">
        <i className="fas fa-users"></i>
        <h3>Experienced Team</h3>
        <p>Our team consists of skilled professionals with years of industry experience.</p>
      </div>
      
      <div className="reason-card">
        <i className="fas fa-headset"></i>
        <h3>24/7 Support</h3>
        <p>We provide round-the-clock assistance to resolve your queries whenever you need us.</p>
      </div>
      
      <div className="reason-card">
        <i className="fas fa-thumbs-up"></i>
        <h3>Trusted by Clients</h3>
        <p>We build long-term relationships by earning trust through honesty and reliability.</p>
      </div>
    </div>
  </div>
</section>


{/* <section>
 <div className="map-container">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3429.9602006297064!2d76.70438329999999!3d30.719519249999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390fee5b8edaa61f%3A0x23c73bea401ede52!2sSOLITAIRE%20INFOSYS%2C%20Industrial%20Area%2C%20Sector%2073%2C%20Sahibzada%20Ajit%20Singh%20Nagar%2C%20Punjab%20160055!5e0!3m2!1sen!2sin!4v1757488220131!5m2!1sen!2sin"
        width="600"
        height="450"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Google Maps Location"
      ></iframe>
    </div>
</section> */}

<section className="company-section">
  {/* Left Side: Map */}
  <div className="map-container">
    <iframe
      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3429.9602006297064!2d76.70438329999999!3d30.719519249999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390fee5b8edaa61f%3A0x23c73bea401ede52!2sSOLITAIRE%20INFOSYS%2C%20Industrial%20Area%2C%20Sector%2073%2C%20Sahibzada%20Ajit%20Singh%20Nagar%2C%20Punjab%20160055!5e0!3m2!1sen!2sin!4v1757488220131!5m2!1sen!2sin"
      width="100%"
      height="100%"
      style={{ border: 0 }}
      allowFullScreen
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      title="Google Maps Location"
    ></iframe>
  </div>

  {/* Right Side: Content */}
  <div className="company-content">
    <h2> Solitaire Infosys </h2>
    <p>
      Solitaire Infosys is a leading IT solutions provider delivering high-quality 
      services in software development, web design, mobile applications, and 
      digital transformation. Our goal is to empower businesses with cutting-edge 
      technology and innovative solutions.
    </p>
    <ul>
      <li>✔ Software & Web Development</li>
      <li>✔ Mobile App Development</li>
      <li>✔ Digital Marketing & SEO</li>
      <li>✔ IT Consulting</li>
    </ul>
  </div>
</section>



<section className="testimonials">
  <div className="container">
    <h2>What Our Clients Say</h2>
    <p className="intro-text">We value our clients’ feedback. Here’s what they have to say about working with us:</p>
    
    <div className="testimonial-grid">
      <div className="testimonial-card">
        <p>"This company exceeded our expectations. The team was supportive, professional, and always on time."</p>
        <div className="client-info">
          <img src="https://web-cdn.meridianuniversity.edu/social-cards/content-library/life-of-an-entrepreneur-the-everyday-challenges-and-rewards-og-image.webp" alt="Client 1"/>
          <div>
            <h4>Ravi Sharma</h4>
            <span>Business Owner</span>
          </div>
        </div>
      </div>
      
      <div className="testimonial-card">
        <p>"Amazing experience! They delivered high-quality work and provided continuous support throughout."</p>
        <div className="client-info">
          <img src="https://media.istockphoto.com/id/1779891370/photo/portrait-tablet-and-black-woman-designer-in-an-office-for-planning-strategy-or-creative.jpg?s=612x612&w=0&k=20&c=0PVbI0jJLazIgxxs6JuzpJ8d4TQgLOwynZON8i_-jlE=" alt="Client 2"/>
          <div>
            <h4>Priya Mehta</h4>
            <span>Entrepreneur</span>
          </div>
        </div>
      </div>
      
      <div className="testimonial-card">
        <p>"I highly recommend them. Their team is talented, reliable, and dedicated to customer satisfaction."</p>
        <div className="client-info">
          <img src="https://t3.ftcdn.net/jpg/01/48/62/96/360_F_148629633_y0DKt82S75iMbGDhUil0Wqmgc5Yo2wbr.jpg" alt="Client 3"/>
          <div>
            <h4>Arjun Verma</h4>
            <span>Startup Founder</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>


{/* _______________________________Accordian__________________________________ */}



<div className="accordion accordion-flush" id="accordionFlushExample">
  <h1>Some frequently asked questions</h1>
  <div className="accordion-item">
    <h2 className="accordion-header">
      <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseOne" aria-expanded="false" aria-controls="flush-collapseOne">
        Q1. What services do you provide?
      </button>
    </h2>
    <div id="flush-collapseOne" className="accordion-collapse collapse" data-bs-parent="#accordionFlushExample">
      <div className="accordion-body">Placeholder content for this accordion, which is intended to demonstrate the <code>.accordion-flush</code> class. This is the first item’s accordion body.</div>
    </div>
  </div>
  <div className="accordion-item">
    <h2 className="accordion-header">
      <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseTwo" aria-expanded="false" aria-controls="flush-collapseTwo">
        Q2. How can I contact your team?
      </button>
    </h2>
    <div id="flush-collapseTwo" className="accordion-collapse collapse" data-bs-parent="#accordionFlushExample">
      <div className="accordion-body">Placeholder content for this accordion, which is intended to demonstrate the <code>.accordion-flush</code> class. This is the second item’s accordion body. Let’s imagine this being filled with some actual content.</div>
    </div>
  </div>
  <div className="accordion-item">
    <h2 className="accordion-header">
      <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseThree" aria-expanded="false" aria-controls="flush-collapseThree">
        Q3. How long does it take to complete a project?
      </button>
    </h2>
    <div id="flush-collapseThree" className="accordion-collapse collapse" data-bs-parent="#accordionFlushExample">
      <div className="accordion-body">Placeholder content for this accordion, which is intended to demonstrate the <code>.accordion-flush</code> class. This is the third item’s accordion body. Nothing more exciting happening here in terms of content, but just filling up the space to make it look, at least at first glance, a bit more representative of how this would look in a real-world application.</div>
    </div>
  </div>
  <div className="accordion-item">
    <h2 className="accordion-header">
      <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseFour" aria-expanded="false" aria-controls="flush-collapseFour">
        Q4. Will I get support after the project is delivered?
      </button>
    </h2>
    <div id="flush-collapseFour" className="accordion-collapse collapse" data-bs-parent="#accordionFlushExample">
      <div className="accordion-body">Placeholder content for this accordion, which is intended to demonstrate the <code>.accordion-flush</code> class. This is the third item’s accordion body. Nothing more exciting happening here in terms of content, but just filling up the space to make it look, at least at first glance, a bit more representative of how this would look in a real-world application.</div>
    </div>
  </div>
  <div className="accordion-item">
    <h2 className="accordion-header">
      <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseFive" aria-expanded="false" aria-controls="flush-collapseFive">
        Q5. Why should I choose your company?
      </button>
    </h2>
    <div id="flush-collapseFive" className="accordion-collapse collapse" data-bs-parent="#accordionFlushExample">
      <div className="accordion-body">Placeholder content for this accordion, which is intended to demonstrate the <code>.accordion-flush</code> class. This is the third item’s accordion body. Nothing more exciting happening here in terms of content, but just filling up the space to make it look, at least at first glance, a bit more representative of how this would look in a real-world application.</div>
    </div>
  </div>
</div>

    </>
  )
}


export default Home
