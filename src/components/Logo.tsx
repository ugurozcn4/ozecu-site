export default function Logo({ className = "", size = 50 }: { className?: string, size?: number }) {
  return (
    <img 
      src="/images/logo61-removebg-preview.png" 
      alt="OZecu" 
      className={className} 
      style={{ height: `${size}px`, width: 'auto', display: 'block' }}
    />
  );
}
