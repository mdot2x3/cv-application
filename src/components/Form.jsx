import { useState } from "react";
import Input from "./Input.jsx";
import Applicant from "./Applicant.jsx";

function Form() {
  // initial state and storage for input values
  const [applicant, setApplicant] = useState({
    fullName: "test fullname",
    email: "test email",
    phone: "test phone",
    work: [
      {
        company: "test company",
        position: "test position",
        responsibilities: "test responsibilities",
        workDate: "test date",
      },
    ],
    education: [
      {
        school: "test school",
        study: "test study",
        schoolDate: "test date",
      },
    ],
  });
  // state for toggling between form and applicant view
  const [editMode, setEditMode] = useState(true);

  // processes input and updates state with new values
  const handleChange = (e) => {
    const { name, value } = e.target;
    setApplicant((prev) => ({ ...prev, [name]: value }));
  };

  // toggles between form and applicant view
  const handleClick = () => {
    setEditMode(editMode ? false : true);
  };

  // updates state
  const addWork = () => {
    setApplicant((prev) => ({
      ...prev,
      work: [
        ...prev.work,
        {
          id: crypto.randomUUID(),
          company: "",
          position: "",
          responsibilities: "",
          workDate: "",
        },
      ],
    }));
  };

  // updates a specific work input entry
  const handleWorkChange = (id, e) => {
    const { name, value } = e.target;
    setApplicant((prev) => {
      const updatedWork = prev.work.map((job) =>
        job.id === id ? { ...job, [name]: value } : job,
      );
      return { ...prev, work: updatedWork };
    });
  };

  // deletes a specific work input entry
  const deleteWork = (id) => {
    setApplicant((prev) => ({
      ...prev,
      work: prev.work.filter((job) => job.id !== id),
    }));
  };

  // updates state
  const addEducation = () => {
    setApplicant((prev) => ({
      ...prev,
      education: [
        ...prev.education,
        { id: crypto.randomUUID(), school: "", study: "", schoolDate: "" },
      ],
    }));
  };

  const handleEducationChange = (id, e) => {
    const { name, value } = e.target;
    setApplicant((prev) => {
      const updatedEducation = prev.education.map((edu) =>
        edu.id === id ? { ...edu, [name]: value } : edu,
      );
      return { ...prev, education: updatedEducation };
    });
  };

  const deleteEducation = (id) => {
    setApplicant((prev) => ({
      ...prev,
      education: prev.education.filter((edu) => edu.id !== id),
    }));
  };

  // conditional to render applicant view if editMode is false
  if (!editMode) {
    return <Applicant applicant={applicant} handleClick={handleClick} />;
  }

  return (
    <div>
      <form>
        <section className="personal-section">
          <Input
            label="Full Name"
            name="fullName"
            value={applicant.fullName}
            handleChange={handleChange}
          />
          <Input
            label="Email"
            name="email"
            value={applicant.email}
            handleChange={handleChange}
          />
          <Input
            label="Phone #"
            name="phone"
            value={applicant.phone}
            handleChange={handleChange}
          />
        </section>
        <section className="work-section">
          {/* render multiple input groups based on current state using map */}
          {applicant.work.map((job, idx) => (
            <div key={job.id}>
              <Input
                label="Company Name"
                name="company"
                value={job.company}
                handleChange={(e) => handleWorkChange(job.id, e)}
              />
              <Input
                label="Position"
                name="position"
                value={job.position}
                handleChange={(e) => handleWorkChange(job.id, e)}
              />
              <Input
                label="Responsibilities"
                name="responsibilities"
                value={job.responsibilities}
                handleChange={(e) => handleWorkChange(job.id, e)}
              />
              <Input
                label="Date Range"
                name="workDate"
                value={job.workDate}
                handleChange={(e) => handleWorkChange(job.id, e)}
              />
              {/* add delete button to all but default first entry */}
              {idx !== 0 && (
                <button type="button" onClick={() => deleteWork(job.id)}>
                  --Remove
                </button>
              )}
            </div>
          ))}
          <div>
            <button type="button" onClick={addWork}>
              ++Add More
            </button>
          </div>
        </section>

        <section className="school-section">
          {/* render multiple input groups based on current state using map */}
          {applicant.education.map((edu, idx) => (
            <div key={edu.id}>
              <Input
                label="School Name"
                name="school"
                value={edu.school}
                handleChange={(e) => handleEducationChange(edu.id, e)}
              />
              <Input
                label="Area of Study"
                name="study"
                value={edu.study}
                handleChange={(e) => handleEducationChange(edu.id, e)}
              />
              <Input
                label="Date Range"
                name="schoolDate"
                value={edu.schoolDate}
                handleChange={(e) => handleEducationChange(edu.id, e)}
              />
              {/* add delete button to all but default first entry */}
              {idx !== 0 && (
                <button type="button" onClick={() => deleteEducation(edu.id)}>
                  --Remove
                </button>
              )}
            </div>
          ))}
          <div>
            <button type="button" onClick={addEducation}>
              ++Add More
            </button>
          </div>
        </section>
      </form>
      <button onClick={handleClick}>Submit Form</button>
    </div>
  );
}

export default Form;
