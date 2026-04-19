function Input({ label, name, value, onChange, textarea = false }) {
  return (
    <div className="input-group">
      <label htmlFor={name}>{label}</label>
      {/* if this input has a textarea prop, render textarea element instead of input */}
      {textarea ? (
        <textarea
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          className="input-textarea"
          rows={4}
        />
      ) : (
        // otherwise render as default input
        <input
          id={name}
          type="text"
          name={name}
          value={value}
          onChange={onChange}
          autoComplete="off"
        />
      )}
    </div>
  );
}

export default Input;
