import React from 'react'

import Card from './component/Card'
const App = () => {
  const jobs =
    [
      {
        brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgPDGtA8b4jO7Y7sVzcDrY95ocDK-Bn0HhJQ&s",
        brandName: "ApexLabs",
        post: "2 days ago",
        role: "Senior Developer Backend",
        tag1: "part-time",
        tag2: "senior level",
        pay: "$120/hr",
        location: "Pune, India"
      },
      {
        brandLogo: "https://thumbs.dreamstime.com/b/dark-blue-orbit-logo-concept-isolated-white-background-modern-branding-abstract-features-sphere-orbiting-ring-389942262.jpg",
        brandName: "BlueOrbit",
        post: "3 days ago",
        role: "Backend Engineer",
        tag1: "contract",
        tag2: "senior level",
        pay: "$110/hr",
        location: "Mumbai, India"
      },
      {
        brandLogo: "https://www.cloudnesttechnologies.in/assets/cloud-nest-icon-C68I0xIp.png",
        brandName: "CloudNest",
        post: "1 day ago",
        role: "Senior Node.js Developer",
        tag1: "remote",
        tag2: "senior level",
        pay: "$125/hr",
        location: "Gujarat, India"
      },
      {
        brandLogo: "https://static.wixstatic.com/media/71833c_d1d90832842748808aa35ccb1c856052~mv2.png/v1/fill/w_966,h_960,al_c,q_90/71833c_d1d90832842748808aa35ccb1c856052~mv2.png",
        brandName: "DataForge",
        post: "5 days ago",
        role: "Lead Backend Developer",
        tag1: "part-time",
        tag2: "leadership",
        pay: "$130/hr",
        location: "Chennai, India"
      },
      {
        brandLogo: "https://nexaworks.jp/wp-content/uploads/2023/10/aboutus_logo1.png",
        brandName: "NexaWorks",
        post: "2 days ago",
        role: "Senior Python Backend Developer",
        tag1: "hybrid",
        tag2: "senior level",
        pay: "$118/hr",
        location: "Bangalore, India"
      },
      {
        brandLogo: "https://media.licdn.com/dms/image/v2/D4E0BAQFIJyPdKHXQBg/company-logo_200_200/B4EZfhD9JnHcAQ-/0/1751827600555/vertexflow_ai_automation_logo?e=2147483647&v=beta&t=_t2voHK7os6SHh6DNq2NYw_V6HssnA_L-5bW_7HoP_A",
        brandName: "VertexFlow",
        post: "4 days ago",
        role: "Backend Developer",
        tag1: "full-time",
        tag2: "mid-senior",
        pay: "$95/hr",
        location: "Mumbai, India"
      },
      {
        brandLogo: "https://media.licdn.com/dms/image/v2/C511BAQGJM_UtCbhSrQ/company-background_10000/company-background_10000/0/1584473429526?e=2147483647&v=beta&t=jxyJByQMh5rorCk54QWqNcC55j5nkht2EPnALvcjpro",
        brandName: "QuantumEdge",
        post: "6 days ago",
        role: "Senior Java Backend Developer",
        tag1: "part-time",
        tag2: "senior level",
        pay: "$122/hr",
        location: "Gurugram, India"
      },
      {
        brandLogo: "https://www.primestack.biz/image.png",
        brandName: "PrimeStack",
        post: "2 days ago",
        role: "Backend API Engineer",
        tag1: "contract",
        tag2: "senior level",
        pay: "$115/hr",
        location: "Noida, India"
      },
      {
        brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuz9ZItcr0R9b3ot4eVTzENhoh3UMupr1ubA&s",
        brandName: "SkylineSoft",
        post: "1 day ago",
        role: "Senior Go Backend Developer",
        tag1: "remote",
        tag2: "senior level",
        pay: "$128/hr",
        location: "Indore, India"
      },
      {
        brandLogo: "https://www.infracore.ch/images/logo.svg",
        brandName: "InfraCore",
        post: "3 days ago",
        role: "Senior Backend Developer",
        tag1: "part-time",
        tag2: "senior level",
        pay: "$120/hr",
        location: "Mumbai, India"
      },
      {
        brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgPDGtA8b4jO7Y7sVzcDrY95ocDK-Bn0HhJQ&s",
        brandName: "ApexLabs",
        post: "2 days ago",
        role: "Senior Developer Backend",
        tag1: "part-time",
        tag2: "senior level",
        pay: "$120/hr",
        location: "Pune, India"
      },
      {
        brandLogo: "https://thumbs.dreamstime.com/b/dark-blue-orbit-logo-concept-isolated-white-background-modern-branding-abstract-features-sphere-orbiting-ring-389942262.jpg",
        brandName: "BlueOrbit",
        post: "3 days ago",
        role: "Backend Engineer",
        tag1: "contract",
        tag2: "senior level",
        pay: "$110/hr",
        location: "Mumbai, India"
      },
      {
        brandLogo: "https://www.cloudnesttechnologies.in/assets/cloud-nest-icon-C68I0xIp.png",
        brandName: "CloudNest",
        post: "1 day ago",
        role: "Senior Node.js Developer",
        tag1: "remote",
        tag2: "senior level",
        pay: "$125/hr",
        location: "Gujarat, India"
      },
      {
        brandLogo: "https://static.wixstatic.com/media/71833c_d1d90832842748808aa35ccb1c856052~mv2.png/v1/fill/w_966,h_960,al_c,q_90/71833c_d1d90832842748808aa35ccb1c856052~mv2.png",
        brandName: "DataForge",
        post: "5 days ago",
        role: "Lead Backend Developer",
        tag1: "part-time",
        tag2: "leadership",
        pay: "$130/hr",
        location: "Chennai, India"
      },
      {
        brandLogo: "https://nexaworks.jp/wp-content/uploads/2023/10/aboutus_logo1.png",
        brandName: "NexaWorks",
        post: "2 days ago",
        role: "Senior Python Backend Developer",
        tag1: "hybrid",
        tag2: "senior level",
        pay: "$118/hr",
        location: "Bangalore, India"
      },
      {
        brandLogo: "https://media.licdn.com/dms/image/v2/D4E0BAQFIJyPdKHXQBg/company-logo_200_200/B4EZfhD9JnHcAQ-/0/1751827600555/vertexflow_ai_automation_logo?e=2147483647&v=beta&t=_t2voHK7os6SHh6DNq2NYw_V6HssnA_L-5bW_7HoP_A",
        brandName: "VertexFlow",
        post: "4 days ago",
        role: "Backend Developer",
        tag1: "full-time",
        tag2: "mid-senior",
        pay: "$95/hr",
        location: "Mumbai, India"
      }
    ];
  // console.log(jobs);
  return (
    <div className="parent">

      {

        jobs.map(function (elem,idx) {
          return <div  key={idx}>
            <Card name={elem.brandName} logo={elem.brandLogo} post={elem.post} role={elem.role} tag1={elem.tag1} tag2={elem.tag2} pay={elem.pay} location={elem.location} />
          </div>
          return
        })
      }
    </div>
  )

}
export default App;
