export default function Button({
  children,
  variant = 'primary',
  disabled = false,
  loading = false,
  className = '',
  onClick,
  type = 'button',
  block = false,
  ...rest
}) {
  const variants = {
    primary: 'pc-btn-primary',
    secondary: 'pc-btn-secondary',
    danger: 'pc-btn-danger',
    outline: 'pc-btn-outline',
  };

  return (
    <button
      type={type}
      className={`pc-btn ${variants[variant] || variants.primary}${block ? ' pc-btn-block' : ''} ${className}`.trim()}
      disabled={disabled || loading}
      onClick={onClick}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading ? 'Guardando…' : children}
    </button>
  );
}
