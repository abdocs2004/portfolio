// Decorative oversized word behind a section. The parent needs `relative`.
export default function BigWord({ children, className = "" }) {
  return (
    <span aria-hidden="true" dir="ltr" className={`big-word ${className}`}>
      {children}
    </span>
  );
}
