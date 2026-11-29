import BookingApp from "@/components/booking-app";
// Prototype: the home page is only the start of the booking workflow.
export default function Home() {
  return (
    <main id="main-content" className="prototype-home rail-container">
      <h1 className="sr-only">Book a train ticket</h1>
      <BookingApp step="search" />
    </main>
  );
}
