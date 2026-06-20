function JobCard({ job }) {
  return (
    <div className="card">
      <h2>{job.title}</h2>
      <p>🏢 {job.company}</p>
      <p>📍 {job.location}</p>
      <p>⏰ {job.type}</p>

      <button className="apply-btn">Apply Now</button>
    </div>
  );
}

export default JobCard;