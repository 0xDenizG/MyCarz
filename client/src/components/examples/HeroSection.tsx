import HeroSection from '../HeroSection';

export default function HeroSectionExample() {
  return (
    <HeroSection 
      onBookService={() => console.log('Book service clicked')}
      onEmergencyClick={() => console.log('Emergency clicked')}
    />
  );
}
