// กล่องเนื้อหาแบบ AdminLTE2 (.box .box-primary)
export default function Box({ title, icon, number, tools, children, footer }) {
  return (
    <div className="box">
      {title && (
        <div className="box-header">
          {number && <span className="box-number">{number}</span>}
          {icon && <span className="box-icon">{icon}</span>}
          <h3 className="box-title">{title}</h3>
          {tools && <div className="box-tools">{tools}</div>}
        </div>
      )}
      <div className="box-body">{children}</div>
      {footer && <div className="box-footer">{footer}</div>}
    </div>
  );
}
