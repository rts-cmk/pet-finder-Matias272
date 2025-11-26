export default function Buttons({src, className}) {
  return (
    <button className={`buttons ${className}`}>
      {src}
    </button>
  );
}
