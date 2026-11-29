import BookingApp from "@/components/booking-app";
// Prototype: the home page is only the start of the booking workflow.
export default function Home() {
  return <BookingApp step="search" />;
}
