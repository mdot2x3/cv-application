function Applicant({ applicant, handleClick }) {
  return (
    <div className="resume-container">
      <div className="resume-header">
        <h1>{applicant.fullName}</h1>
        <div className="resume-contact">
          <span>{applicant.email}</span> | <span>{applicant.phone}</span>
        </div>
      </div>

      <section className="resume-section">
        <h2>Work Experience</h2>
        {applicant.work.map((job) => (
          <div className="resume-entry" key={job.id || job.company}>
            <div className="resume-entry-header">
              <strong>{job.company}</strong>{" "}
              <span className="resume-date">
                ({job.workStartDate} - {job.workEndDate})
              </span>
            </div>
            <div className="resume-entry-title">{job.position}</div>
            <div className="resume-entry-desc">{job.responsibilities}</div>
          </div>
        ))}
      </section>

      <section className="resume-section">
        <h2>Education</h2>
        {applicant.education.map((edu) => (
          <div className="resume-entry" key={edu.id || edu.school}>
            <div className="resume-entry-header">
              <strong>{edu.school}</strong>{" "}
              <span className="resume-date">({edu.schoolEndDate})</span>
            </div>
            <div className="resume-entry-title">{edu.study}</div>
          </div>
        ))}
      </section>

      <button className="edit-btn" onClick={handleClick}>
        Edit Form
      </button>
    </div>
  );
}

export default Applicant;
