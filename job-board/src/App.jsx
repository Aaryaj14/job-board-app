import { useState } from "react";
import Navbar from "./components/Navbar";
import JobCard from "./components/JobCard";
import jobsData from "./data/jobs";
import "./App.css";

function App() {
  const [search, setSearch] = useState("");

  const filteredJobs = jobsData.filter((job) =>
    job.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Navbar />

      <div className="container">
        <input
          type="text"
          placeholder="Search jobs..."
          onChange={(e) => setSearch(e.target.value)}
          className="search"
        />

        <div className="grid">
          {filteredJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      </div>
    </>
  );
}

export default App;