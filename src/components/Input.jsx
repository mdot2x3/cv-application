function Input({ label, name, value, handleChange }) {
  return (
    <label>
      {label}
      <input type="text" name={name} value={value} onChange={handleChange} />
    </label>
  );
}

export default Input;
