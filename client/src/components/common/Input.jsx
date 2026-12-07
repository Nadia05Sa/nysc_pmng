export default function Input({ id, label, type = 'text', value, onChange, placeholder, required, disabled, error, help, className = '', ...rest }) {
  return (
    <div className={`mb-3 ${error ? 'has-error' : ''} ${className}`}>
      {label && <label htmlFor={id} className="form-label">{label}</label>}
      <input
        id={id}
        type={type}
        className={`form-control ${error ? 'is-invalid' : ''}`}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        {...rest}
      />
      {error && <div className="invalid-feedback">{error}</div>}
      {help && <div className="form-text">{help}</div>}
    </div>
  );
}
