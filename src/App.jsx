import React from "react";
import Card from "./components/card";
import amazon from "./assets/amazon.jpeg";
import google from "./assets/google.png";

import apple from "./assets/apple.png";

import airbnb from "./assets/airbnb.png";

const App = () => {
  const jobs = [
    {
      BrandLogo: amazon,
      company: "Amazon",
      posted: "2 days ago",
      post: "Frontend Developer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$38/hr",
      location: "Hyderabad, India",
    },
    {
      BrandLogo: google,
      company: "Google",
      posted: "5 days ago",
      post: "Software Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$12,500/month",
      location: "Bengaluru, India",
    },
    {
      BrandLogo:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLLCwm7UfI5qvOEGYE38VrXI8jIntqJb9_WwCBcUZz5A&s=10",
      company: "Microsoft",
      posted: "1 week ago",
      post: "Cloud Engineer",
      tag1: "Hybrid",
      tag2: "Senior Level",
      pay: "$65/hr",
      location: "Pune, India",
    },
    {
      BrandLogo: apple,
      company: "Apple",
      posted: "3 days ago",
      post: "iOS Developer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$72/hr",
      location: "Cupertino, USA",
    },
    {
      BrandLogo:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQd15WTdgjU0MEVgOy-SMQI1H3AEkPh-kWcVIIcYpXTQA&s=10",
      company: "Meta",
      posted: "Yesterday",
      post: "React Developer",
      tag1: "Remote",
      tag2: "Mid Level",
      pay: "$9,800/month",
      location: "London, UK",
    },
    {
      BrandLogo:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTluh0zSa3EAAkP1U7u2L_Ah9CZqMOlpnd7PtEnhaNoOg&s=10",
      company: "Netflix",
      posted: "4 days ago",
      post: "Backend Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$80/hr",
      location: "Los Angeles, USA",
    },
    {
      BrandLogo:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuaFuWlWnfaEXDF28kPEqdgbrhs5h2v3P7mMjHU0lyoA&s=10",
      company: "NVIDIA",
      posted: "Today",
      post: "AI Software Engineer",
      tag1: "Hybrid",
      tag2: "Senior Level",
      pay: "$14,200/month",
      location: "Santa Clara, USA",
    },
    {
      BrandLogo:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYwgbLPGIauG3Gjph_EERza0f_cxIB0K3hZCw9AKGeOA&s=10",
      company: "Adobe",
      posted: "2 weeks ago",
      post: "UI/UX Designer",
      tag1: "Part Time",
      tag2: "Mid Level",
      pay: "$48/hr",
      location: "Noida, India",
    },
    {
      BrandLogo:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQF6VFIVy8Q6U99KxhiUyjOF8_3NMUYTzQFioalrywdiQ&s=10",
      company: "Uber",
      posted: "6 days ago",
      post: "Android Developer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$45/hr",
      location: "Mumbai, India",
    },
    {
      BrandLogo: airbnb,
      company: "Airbnb",
      posted: "3 weeks ago",
      post: "Product Designer",
      tag1: "Remote",
      tag2: "Senior Level",
      pay: "$10,800/month",
      location: "San Francisco, USA",
    },
  ];
  //console.log("App rendered");
  return (
    <div className="Parent">
      {jobs.map(function (ele, idx) {
        //console.log(ele.company);
        return (
          <div key={idx}>
            <Card
              key={idx}
              BrandLogo={ele.BrandLogo}
              company={ele.company}
              posted={ele.posted}
              post={ele.post}
              tag1={ele.tag1}
              tag2={ele.tag2}
              payment={ele.pay}
              location={ele.location}
            />
          </div>
        );
      })}
    </div>
  );
};

export default App;
