export default function Select({ id, label, value, onChange, options, placeholder = 'Seleccionar', required, disabled, error, help, className = '', ...rest }) {
  return (
    <div className={`mb-3 ${error ? 'has-error' : ''} ${className}`}>
      {label && <label htmlFor={id} className="form-label">{label}</label>}
      <select
        id={id}
        className={`form-select ${error ? 'is-invalid' : ''}`}
        value={value}
        onChange={onChange}
        required={required}
        disabled={disabled}
        {...rest}
      >
        <option value="" disabled>{placeholder}</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && <div className="invalid-feedback">{error}</div>}
      {help && <div className="form-text">{help}</div>}
    </div>
  );
}
