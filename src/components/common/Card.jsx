export default function Card({ children, className = '' }) {
  return (
    <div className={`bg-white rounded-lg shadow-md border border-gray-200 p-6 hover:shadow-lg transition ${className}`}>
      {children}
    </div>
  );
}
