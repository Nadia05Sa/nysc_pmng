export default function PageHeader({ title, subtitle, action }) {
  return (
    <div className="mb-3" style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'flex-start' }}>
      <div>
        <h2 className="pc-title" style={{ fontSize: 24, marginBottom: subtitle ? 6 : 0 }}>{title}</h2>
        {subtitle && <p className="pc-subtitle" style={{ marginBottom: 0 }}>{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}
