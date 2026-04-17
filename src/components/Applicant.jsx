function Applicant({ applicant, handleClick }) {
  return (
    <div>
      <h1>{applicant.fullName}</h1>
      <button onClick={handleClick}>Edit Form</button>
    </div>
  );
}

export default Applicant;
