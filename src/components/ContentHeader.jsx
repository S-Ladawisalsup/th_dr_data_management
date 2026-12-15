import HomeIcon from '@mui/icons-material/Home';

export default function ContentHeader({ title, subtitle, crumb }) {
  return (
    <section className="content-header">
      <h1>
        {title} {subtitle && <small>{subtitle}</small>}
      </h1>
      <ol className="breadcrumb">
        <li><HomeIcon sx={{ fontSize: 14 }} /> Home</li>
        <li className="active">{crumb || title}</li>
      </ol>
    </section>
  );
}
