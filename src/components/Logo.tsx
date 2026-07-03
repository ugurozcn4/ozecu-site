export default function Logo({ className = "" }: { className?: string }) {
  return (
    <img 
      src="/images/logo61-removebg-preview.png" 
      alt="OZecu" 
      className={className} 
      style={{ height: '50px', width: 'auto', display: 'block' }}
    />
  );
}
