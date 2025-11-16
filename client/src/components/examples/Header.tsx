import Header from '../Header';

export default function HeaderExample() {
  return <Header onBookingClick={() => console.log('Booking clicked')} />;
}
