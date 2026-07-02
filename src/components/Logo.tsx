interface LogoProps {
  size?: number;
  className?: string;
}

export default function Logo({ size = 120, className = "" }: LogoProps) {
  return (
    <img 
      src="/images/logo61.jpeg" 
      alt="OZecu Logo" 
      width={size} 
      height={size * 0.42} 
      className={className} 
      style={{ objectFit: 'contain', display: 'block' }}
    />
  );
}
