export default function FormField({
  id,
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  required,
  disabled,
  error,
  help,
  children,
  className = '',
  unit,
}) {
  return (
    <div className={`pc-field ${className}`.trim()}>
      {label && (
        <label htmlFor={id} className={`pc-label${required ? ' pc-required' : ''}`}>
          {label}
          {unit ? ` (${unit})` : ''}
        </label>
      )}
      {children ? (
        children
      ) : (
        <input
          id={id}
          type={type}
          className="pc-input"
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : help ? `${id}-help` : undefined}
        />
      )}
      {error && (
        <div id={`${id}-error`} className="pc-field-error" role="alert">
          {error}
        </div>
      )}
      {help && !error && (
        <div id={`${id}-help`} className="pc-help">
          {help}
        </div>
      )}
    </div>
  );
}
