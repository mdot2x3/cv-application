import { useState } from "react";
import Input from "./Input.jsx";

function Form() {
  const [applicant, setApplicant] = useState({
    fullName: "test fullname",
    email: "test email",
    phone: "test phone",
    education: {
      0: {
        school: "test school",
        study: "test study",
        schoolDate: "test date",
      },
    },
    work: {
      0: {
        company: "test company",
        position: "test position",
        responsibilities: "test responsibilities",
        workDate: "test date",
      },
    },
  });
  const [editMode, setEditMode] = useState(true);

  const handleChange = (e) => {
    // collect name, value from the input to inject below
    const { name, value } = e.target;
    // object literal, without the outer (), JS thinks {} is a block, not an object.
    // can also just use multiline with return to avoid the ()
    setApplicant((prev) => ({ ...prev, [name]: value }));
  };

  const handleClick = () => {
    setEditMode(editMode ? false : true);
  };

  if (!editMode) {
    return (
      <div>
        <h1>{applicant.fullName}</h1>
        <button onClick={handleClick}>Edit Form</button>
      </div>
    );
  }

  return (
    <div>
      <form>
        <Input
          label="Full Name"
          name="fullName"
          value={applicant.fullName}
          handleChange={handleChange}
        />
      </form>
      <button onClick={handleClick}>Submit Form</button>
    </div>
  );
}

export default Form;
