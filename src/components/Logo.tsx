interface LogoProps {
  size?: number;
  className?: string;
}

export default function Logo({ size = 120, className = "" }: LogoProps) {
  return (
    <img 
      src="/images/logo61-removebg-preview.png" 
      alt="OZecu Logo" 
      className={className} 
      style={{ height: '55px', width: 'auto', objectFit: 'contain', display: 'block' }}
    />
  );
}
