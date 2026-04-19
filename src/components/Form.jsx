import { useState } from "react";
import Input from "./Input.jsx";
import Applicant from "./Applicant.jsx";

function Form() {
  // initial state and storage for input values
  const [applicant, setApplicant] = useState({
    fullName: "",
    email: "",
    phone: "",
    work: [
      {
        company: "",
        position: "",
        responsibilities: "",
        workStartDate: "",
        workEndDate: "",
      },
    ],
    education: [
      {
        school: "",
        study: "",
        schoolEndDate: "",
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

  // updates state to add new work entry inputs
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

  // processes input and updates state with new values for work
  const handleWorkChange = (id, e) => {
    const { name, value } = e.target;
    setApplicant((prev) => {
      const updatedWork = prev.work.map((job) =>
        job.id === id ? { ...job, [name]: value } : job,
      );
      return { ...prev, work: updatedWork };
    });
  };
  // alternative syntax for handleWorkChange using implicit return (uses () and no return)
  /*
    setApplicant((prev) => (
      {
        ...prev,
        work: prev.work.map((job) =>
          job.id === id ? { ...job, [name]: value } : job
        ),
      }
    ));
*/

  // deletes inputs of an added work entry
  const deleteWork = (id) => {
    setApplicant((prev) => ({
      ...prev,
      work: prev.work.filter((job) => job.id !== id),
    }));
  };

  // updates state to add new education entry inputs
  const addEducation = () => {
    setApplicant((prev) => ({
      ...prev,
      education: [
        ...prev.education,
        { id: crypto.randomUUID(), school: "", study: "", schoolDate: "" },
      ],
    }));
  };

  // processes input and updates state with new values for education
  const handleEducationChange = (id, e) => {
    const { name, value } = e.target;
    setApplicant((prev) => {
      const updatedEducation = prev.education.map((edu) =>
        edu.id === id ? { ...edu, [name]: value } : edu,
      );
      return { ...prev, education: updatedEducation };
    });
  };

  // deletes inputs of an added education entry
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
    <div className="form-container">
      <form>
        <section className="personal-section">
          <h2>Personal data</h2>
          <Input
            label="Full Name"
            name="fullName"
            value={applicant.fullName}
            onChange={handleChange}
          />
          <Input
            label="Email"
            name="email"
            value={applicant.email}
            onChange={handleChange}
          />
          <Input
            label="Phone #"
            name="phone"
            value={applicant.phone}
            onChange={handleChange}
          />
        </section>

        <section className="work-section">
          <h2>Work Experience</h2>
          {/* render multiple input groups based on current state using map */}

          {applicant.work.map((job, idx, arr) => (
            <div
              // check length of arr to determine if divider line should appear below entry group, only add this class to last entry
              className={`input-group entry-group${idx === arr.length - 1 ? " last-entry" : ""}`}
              key={job.id}
            >
              <Input
                label="Company Name"
                name="company"
                value={job.company}
                onChange={(e) => handleWorkChange(job.id, e)}
              />
              <Input
                label="Position"
                name="position"
                value={job.position}
                onChange={(e) => handleWorkChange(job.id, e)}
              />
              <Input
                label="Responsibilities"
                name="responsibilities"
                value={job.responsibilities}
                onChange={(e) => handleWorkChange(job.id, e)}
                textarea
              />
              <Input
                label="Start Date"
                name="workStartDate"
                value={job.workStartDate}
                onChange={(e) => handleWorkChange(job.id, e)}
              />
              <Input
                label="End Date"
                name="workEndDate"
                value={job.workEndDate}
                onChange={(e) => handleWorkChange(job.id, e)}
              />
              {/* add delete button to all but default first entry */}
              {idx !== 0 && (
                <button
                  type="button"
                  className="remove-btn"
                  onClick={() => deleteWork(job.id)}
                >
                  Remove
                </button>
              )}
            </div>
          ))}
          <div>
            <button type="button" className="add-btn" onClick={addWork}>
              Add More
            </button>
          </div>
        </section>

        <section className="school-section">
          <h2>Education</h2>
          {/* render multiple input groups based on current state using map */}
          {applicant.education.map((edu, idx, arr) => (
            <div
              // check length of arr to determine if divider line should appear below entry group, only add this class to last entry
              className={`input-group entry-group${idx === arr.length - 1 ? " last-entry" : ""}`}
              key={edu.id}
            >
              <Input
                label="School Name"
                name="school"
                value={edu.school}
                onChange={(e) => handleEducationChange(edu.id, e)}
              />
              <Input
                label="Area of Study"
                name="study"
                value={edu.study}
                onChange={(e) => handleEducationChange(edu.id, e)}
              />
              <Input
                label="End Date"
                name="schoolEndDate"
                value={edu.schoolEndDate}
                onChange={(e) => handleEducationChange(edu.id, e)}
              />
              {/* add delete button to all but default first entry */}
              {idx !== 0 && (
                <button
                  type="button"
                  className="remove-btn"
                  onClick={() => deleteEducation(edu.id)}
                >
                  Remove
                </button>
              )}
            </div>
          ))}
          <div>
            <button type="button" className="add-btn" onClick={addEducation}>
              Add More
            </button>
          </div>
        </section>
      </form>
      <button className="submit-btn" onClick={handleClick}>
        Submit Form
      </button>
    </div>
  );
}

export default Form;
