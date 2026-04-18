function Applicant({ applicant, handleClick }) {
  return (
    <div>
      <h1>{applicant.fullName}</h1>
      <h3>{applicant.email}</h3>
      <h3>{applicant.phone}</h3>

      <section>
        <h2>Work Experience</h2>
        {applicant.work.map((job) => (
          <div key={job.id}>
            <p>Company: {job.company}</p>
            <p>Position: {job.position}</p>
            <p>Responsibilities: {job.responsibilities}</p>
            <p>Dates: {job.workDate}</p>
          </div>
        ))}
      </section>

      <section>
        <h2>Education</h2>
        {applicant.education.map((edu) => (
          <div key={edu.id}>
            <p>School: {edu.school}</p>
            <p>Area of Study: {edu.study}</p>
            <p>Dates: {edu.schoolDate}</p>
          </div>
        ))}
      </section>

      <button onClick={handleClick}>Edit Form</button>
    </div>
  );
}

export default Applicant;
