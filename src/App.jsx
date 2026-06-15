import Cards from './components/Cards'

const App = () => {

  const jobOpenings = [
  {
    brandLogo: "/src/assets/logos/google.png",
    brandName: "Google",
    datePosted: "2 days ago",
    post: "Frontend Software Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: 68,
    location: "Bengaluru, India"
  },
  {
    brandLogo: "/src/assets/logos/microsoft.png",
    brandName: "Microsoft",
    datePosted: "1 day ago",
    post: "Cloud Support Engineer",
    tag1: "Full Time",
    tag2: "Entry Level",
    pay: 55,
    location: "Hyderabad, India"
  },
  {
    brandLogo: "/src/assets/logos/amazon.webp",
    brandName: "Amazon",
    datePosted: "5 days ago",
    post: "SDE I",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: 48,
    location: "Chennai, India"
  },
  {
    brandLogo: "/src/assets/logos/apple.png",
    brandName: "Apple",
    datePosted: "3 days ago",
    post: "iOS Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: 72,
    location: "Bengaluru, India"
  },
  {
    brandLogo: "/src/assets/logos/meta.png",
    brandName: "Meta",
    datePosted: "4 days ago",
    post: "Backend Software Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: 88,
    location: "London, United Kingdom"
  },
  {
    brandLogo: "/src/assets/logos/netflix.jpg",
    brandName: "Netflix",
    datePosted: "6 days ago",
    post: "Data Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: 95,
    location: "Los Gatos, USA"
  },
  {
    brandLogo: "/src/assets/logos/nvidia.png",
    brandName: "NVIDIA",
    datePosted: "1 week ago",
    post: "Machine Learning Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: 84,
    location: "Pune, India"
  },
  {
    brandLogo: "/src/assets/logos/adobe.webp",
    brandName: "Adobe",
    datePosted: "3 days ago",
    post: "React Developer",
    tag1: "Contract",
    tag2: "Junior Level",
    pay: 52,
    location: "Noida, India"
  },
  {
    brandLogo: "/src/assets/logos/uber.png",
    brandName: "Uber",
    datePosted: "8 days ago",
    post: "Software Engineer II",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: 64,
    location: "Bengaluru, India"
  },
  {
    brandLogo: "/src/assets/logos/salesforce.webp",
    brandName: "Salesforce",
    datePosted: "2 days ago",
    post: "DevOps Engineer",
    tag1: "Part Time",
    tag2: "Senior Level",
    pay: 58,
    location: "Dublin, Ireland"
  }
];

console.log(jobOpenings)
  return (
    <div id="parent">
      {jobOpenings.map(function(elem){
        return <Cards logo ={elem.brandLogo} name = {elem.brandName} datePosted={elem.datePosted} role={elem.post} tag1={elem.tag1} tag2={elem.tag2} pay={elem.pay} location={elem.location} />
      })}
    </div>
  )
}

export default App