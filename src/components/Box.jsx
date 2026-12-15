import { useState } from 'react';
import { Collapse, IconButton, Tooltip } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

// กล่องเนื้อหาแบบ AdminLTE2 (.box) — collapse/expand ได้
// ใช้แบบ controlled (open + onToggle) หรือปล่อยให้จัดการเอง (uncontrolled) ก็ได้
export default function Box({ id, className = '', title, icon, number, tools, children, footer, collapsible = true, open, onToggle }) {
  const [innerOpen, setInnerOpen] = useState(true);
  const isOpen = open ?? innerOpen;
  const toggle = onToggle ?? (() => setInnerOpen((v) => !v));

  return (
    <div id={id} className={`box ${isOpen ? '' : 'collapsed-box'} ${className}`}>
      {title && (
        <div className="box-header">
          <div className={`box-header-main ${collapsible ? 'clickable' : ''}`} onClick={collapsible ? toggle : undefined}>
            {number && <span className="box-number">{number}</span>}
            {icon && <span className="box-icon">{icon}</span>}
            <h3 className="box-title">{title}</h3>
          </div>
          <div className="box-tools">
            {isOpen && tools}
            {collapsible && (
              <Tooltip title={isOpen ? 'ย่อ' : 'ขยาย'}>
                <IconButton size="small" onClick={toggle} className={`box-collapse-btn ${isOpen ? 'open' : ''}`}>
                  <ExpandMoreIcon fontSize="small" />
                </IconButton>
              </Tooltip>
            )}
          </div>
        </div>
      )}
      {collapsible ? (
        <Collapse in={isOpen} timeout="auto">
          <div className="box-body">{children}</div>
          {footer && <div className="box-footer">{footer}</div>}
        </Collapse>
      ) : (
        <>
          <div className="box-body">{children}</div>
          {footer && <div className="box-footer">{footer}</div>}
        </>
      )}
    </div>
  );
}
