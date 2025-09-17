// const cardsData = [
//   {
//     id: 1,
//     title: "UX & UI Design",
//     image: "ui-Design.jpg",
//     short: "Great UI & UX to increase conversions.",
//     long: "Full long description about UX & UI Design—what you offer, process, outcomes, case studies, etc.",
//     tagline: "Customized UX & UI Design Services"
//   },
//   {
//     id: 2,
//     title: "Mobile Applications",
//     image: "mobile_application.jpeg",
//     short: "Native & cross-platform apps.",
//     long: "Long description about Mobile Applications.",
//     tagline: "Beautiful mobile experiences"
//   },
//    {
//     id: 3,
//     title: "Mobile Applications",
//     image: "mobile_application.jpeg",
//     short: "Native & cross-platform apps.",
//     long: "Long description about Mobile Applications.",
//     tagline: "Beautiful mobile experiences"
//   },
  
//    {
//     id: 4,
//     title: "Mobile Applications",
//     image: "mobile_application.jpeg",
//     short: "Native & cross-platform apps.",
//     long: "Long description about Mobile Applications.",
//     tagline: "Beautiful mobile experiences"
//   },
  
//    {
//     id: 5,
//     title: "Mobile Applications",
//     image: "mobile_application.jpeg",
//     short: "Native & cross-platform apps.",
//     long: "Long description about Mobile Applications.",
//     tagline: "Beautiful mobile experiences"
//   },
  
//    {
//     id: 6,
//     title: "Mobile Applications",
//     image: "mobile_application.jpeg",
//     short: "Native & cross-platform apps.",
//     long: "Long description about Mobile Applications.",
//     tagline: "Beautiful mobile experiences"
//   },
  
  
// ];

// export default cardsData;
import ui from '../../../public/ui-Design.jpg'
import mobile_application from '../../../public/mobile_application.jpeg'
import web from '../../../public/web_development.jpg'
import enterprise from '../../../public/Enterprise_application.jpeg'
import digital from '../../../public/digital_marketing.jpg'
import support from '../../../public/support_maintenance.png'


const cardData = {
  "ux-ui": {
    title: "Custom web design for your unique business needs",
    description: "The web design of a website is the direct reflection of its business. We understand this fact very clearly and customize our web design services in accordance with the client’s business. We try to depict the uniqueness of every unique business through our design expertise. You have only a few seconds to impress your visitors to convert into your customers. Our highly-customized UX & UI design services will help you in standing out in the crowd of your competitors and in delivering best of your services to your customers. An interface is a link between your ideas and your visitors and we have the expertise to build this link. We are committed to providing high-quality web designing services and cutting-edge solutions for any project.",
    image: ui,
    head: "Customized UX & UI Design"
  },
  "mobile-apps": {
    title: "Mobile Applications",
    description: "Build powerful cross-platform mobile apps tailored for your business needs.",
    image: mobile_application,
    head: "Mobile Application Development Company"
  },
  "web-dev": {
    title: "Web Development",
    description: "Custom websites and web applications that are scalable and secure.",
    image: web,
    head:"Custom Website Development Company"
  },
  "enterprise-apps": {
    title: "Enterprise Applications",
    description: "Robust enterprise-level applications to streamline business processes.",
    image: enterprise,
    head:"Enterprise Application Development Company"
  },
  "digital-marketing": {
    title: "Digital Marketing",
    description: "Boost your online presence with targeted marketing strategies.",
    image: digital,
    head:"Digital Marketing Agency for Small Businesses"
  },
  "support-maintenance": {
    title: "Support & Maintenance",
    description: "24/7 support and maintenance to keep your systems running smoothly.",
    image: support,
    head:"Maintenance and Support Services"
  }
};

export default cardData;
