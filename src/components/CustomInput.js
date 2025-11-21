import React from "react";

const CustomInput = ({ label, name, type, value, onChange, onBlur, error, touched }) => {
  return (
    <div className="input-group">
      <label className="input-label">{label}</label>

      <input
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        className="input-field"
      />

      {error && touched ? <p className="error-text">{error}</p> : null}
    </div>
  );
};

export default CustomInput;
