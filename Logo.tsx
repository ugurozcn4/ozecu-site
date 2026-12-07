export default function Logo({ className = "", size = 50 }: { className?: string, size?: number }) {
  return (
    <img 
      src="/images/logo61-removebg-preview.png" 
      alt="OZECU Bursa ECU yazılım ve chip tuning logosu" 
      className={className} 
      style={{ height: `${size}px`, width: 'auto', display: 'block' }}
    />
  );
}
