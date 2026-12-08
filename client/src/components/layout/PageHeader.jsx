export default function PageHeader({ title, subtitle, action }) {
  return (
    <div className="pc-page-header">
      <div>
        <h2 className="pc-title">{title}</h2>
        {subtitle && <p className="pc-subtitle">{subtitle}</p>}
      </div>
      {action ? <div className="pc-page-header__action">{action}</div> : null}
    </div>
  );
}
