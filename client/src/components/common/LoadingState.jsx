export default function LoadingState({ message = 'Cargando…', className = '' }) {
  return (
    <div className={`pc-loading ${className}`.trim()} role="status" aria-live="polite">
      <div className="pc-loading__spinner" aria-hidden="true" />
      <p>{message}</p>
    </div>
  );
}
