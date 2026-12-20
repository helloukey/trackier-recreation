import NavLink from '../navigation/NavLink.jsx';

/** RichText paragraph (data-model RichText): strings and { text, href } parts; inline links follow the link contract. */
export default function RichText({ parts, as: Tag = 'p', className = '', linkClassName = 'text-inline-link' }) {
  return (
    <Tag className={className}>
      {parts.map((part, i) =>
        typeof part === 'string' ? (
          part
        ) : (
          <NavLink key={i} href={part.href} className={linkClassName}>
            {part.text}
          </NavLink>
        ),
      )}
    </Tag>
  );
}
