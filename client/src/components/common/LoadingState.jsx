export default function LoadingState({ message = 'Cargando…', className = '' }) {
  return (
    <div className={`pc-loading ${className}`.trim()} role="status" aria-live="polite">
      <div
        style={{
          width: 36,
          height: 36,
          margin: '0 auto 12px',
          borderRadius: '50%',
          border: '3px solid var(--pc-primary-soft)',
          borderTopColor: 'var(--pc-primary)',
          animation: 'pc-spin 0.8s linear infinite',
        }}
        aria-hidden="true"
      />
      <p style={{ margin: 0 }}>{message}</p>
      <style>{`@keyframes pc-spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
