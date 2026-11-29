"use client";
import { useMemo, useState } from "react";
import { Check, Info } from "lucide-react";
import {
  coachLayouts,
  getLayout,
  layoutTitle,
  previewFares,
  sampleOccupancy,
  currentSampleServiceId,
  allCoachServices,
  serviceOffers,
  type CoachPlace,
} from "@/lib/coach-layouts";
import {
  changeLeg,
  assignPlace,
  classes,
  fare,
  money,
  recommend,
  removeSeat,
  seatDescription,
  seatForPlace,
  seatKey,
  seatLabel,
  unavailable,
  type Booking,
  type Leg,
} from "@/lib/booking";
import CoachMap, { AccommodationIcon } from "./coach-map";

export function ReferenceLayoutBrowser() {
  const [id, setId] = useState(coachLayouts[0].id);
  const layout = getLayout(id)!;
  return (
    <details className="reference-layout-browser">
      <summary>Explore coach layouts</summary>
      <p className="fineprint">
        Compare reference arrangements. Available coaches depend on your chosen
        service. Preview prices are examples; your chosen journey’s fare may
        differ.
      </p>
      <label>
        Coach layout
        <select
          aria-label="Coach layout"
          className="input"
          value={id}
          onChange={(e) => setId(e.target.value)}
        >
          {coachLayouts.map((l) => (
            <option key={l.id} value={l.id}>
              {layoutTitle(l)}
            </option>
          ))}
        </select>
      </label>
      <CoachMap
        key={id}
        layout={layout}
        amount={previewFares[layout.id]}
        state={(p) => sampleOccupancy(layout, p.id)}
      />
    </details>
  );
}
export function CoachClassChoices({
  booking,
  leg,
  onChange,
  onNotice,
}: {
  booking: Booking;
  leg: Leg;
  onChange: (b: Booking) => void;
  onNotice: (message: string) => void;
}) {
  const service = currentSampleServiceId(leg.train.id);
  // Prototype build: coach offers come from the bundled reference layouts,
  // not a database. No real reservation is made.
  const result = useMemo(() => {
    const ref = allCoachServices.find((v) => v.id === service);
    return ref
      ? {
          notice: undefined as string | undefined,
          offers: serviceOffers(
            ref,
            leg.train.from,
            leg.train.to,
            leg.train.date,
          ),
        }
      : null;
  }, [service, leg.train.from, leg.train.to, leg.train.date]);
  const error = result
    ? ""
    : "Coach configuration is not available for this train.";
  const offers = result?.offers.filter(
    (o) =>
      o.serviceId === service &&
      o.from === leg.train.from &&
      o.to === leg.train.to &&
      o.date === leg.train.date,
  );
  return (
    <>
      {error ? (
        <div className="alert error" role="alert">
          {error}
        </div>
      ) : !offers?.length ? (
        <p role="status">Loading coach configuration…</p>
      ) : null}
      {result?.notice && <p className="coach-evidence-note">{result.notice}</p>}
      <div className="class-grid">
        {offers?.map((offer) => {
          const c = classes.find((v) => v.id === offer.classId)!;
          const capacity = offer.coaches.reduce(
            (n, coach) =>
              n +
              (getLayout(coach.layoutId, coach.layoutVersion)?.places.length ??
                0),
            0,
          );
          const active =
            leg.offer?.classId === offer.classId &&
            leg.offer?.mode === offer.mode;
          const numbered = offer.coaches.every(
            (c) =>
              getLayout(c.layoutId, c.layoutVersion)?.verification ===
              "numbered",
          );
          const disabled =
            !offer.quote || !numbered || capacity < booking.passengers.length;
          return (
            <article
              className={`class-card ${active ? "selected" : ""}`}
              key={`${offer.classId}-${offer.mode}`}
            >
              <span className="class-icon">
                <AccommodationIcon
                  type={
                    getLayout(
                      offer.coaches[0].layoutId,
                      offer.coaches[0].layoutVersion,
                    )!.places[0].type
                  }
                />
              </span>
              <h2>{c.name}</h2>
              <p>{c.description}</p>
              <ul>
                {c.benefits.map((v) => (
                  <li key={v}>
                    <Check size={17} />
                    {v}
                  </li>
                ))}
              </ul>
              <div className="class-price">
                <b>
                  {offer.quote ? money(offer.quote.amount) : "Fare unavailable"}
                </b>
                <small>
                  {offer.quote ? "sample fare per person" : "Preview only"}
                </small>
                {offer.quote && (
                  <span>
                    {money(offer.quote.amount * booking.passengers.length)} for
                    your group
                  </span>
                )}
              </div>
              {!numbered && (
                <p className="fineprint">
                  Not bookable in this prototype.
                </p>
              )}
              <button
                className={`button full ${active ? "primary" : "secondary"}`}
                disabled={disabled}
                aria-pressed={active}
                onClick={() => {
                  onChange(
                    changeLeg(booking, { ...leg, classId: c.id, offer }),
                  );
                  onNotice(
                    "Class saved.",
                  );
                }}
              >
                {active ? (
                  <>
                    <Check size={16} />
                    Selected
                  </>
                ) : (
                  `Select ${c.name}`
                )}
              </button>
            </article>
          );
        })}
      </div>
      <ReferenceLayoutBrowser />
    </>
  );
}
export default function VerifiedSeatSelection({
  booking,
  leg,
  onChange,
  onNotice,
}: {
  booking: Booking;
  leg: Leg;
  onChange: (b: Booking) => void;
  onNotice: (message: string) => void;
}) {
  const offer = leg.offer!;
  const [coachNumber, setCoachNumber] = useState(offer.coaches[0].number);
  const coach =
    offer.coaches.find((c) => c.number === coachNumber) ?? offer.coaches[0];
  const layout = getLayout(coach.layoutId, coach.layoutVersion)!;
  const owner = (p: CoachPlace) =>
    booking.passengers.find((person) => {
      const s = booking.assignments[seatKey(leg.id, person.id)];
      return s?.coach === coach.number && s.place?.physicalId === p.physicalId;
    });
  return (
    <div className="verified-booking-layout">
      <section className="panel verified-group">
        <h2>Your group</h2>
        {booking.passengers.map((p, i) => {
          const s = booking.assignments[seatKey(leg.id, p.id)];
          return (
            <div key={p.id} className="passenger-seat">
              <span className="number-badge">{i + 1}</span>
              <span>
                <b>{p.name}</b>
                <small>
                  {s
                    ? `Coach ${s.coach} · ${seatLabel(s)} · ${seatDescription(s)} · ${money(fare(leg))}`
                    : "Choose a place"}
                </small>
              </span>
              {s && <Check size={17} />}
            </div>
          );
        })}
        <p className="assignment-count" role="status">
          {
            booking.passengers.filter(
              (p) => booking.assignments[seatKey(leg.id, p.id)],
            ).length
          }{" "}
          of {booking.passengers.length} seats chosen
        </p>
        <button
          className="button secondary full"
          onClick={() => {
            onChange(recommend(booking));
            onNotice("Seats suggested for the remaining travellers.");
          }}
        >
          Suggest remaining seats
        </button>
      </section>
      <section className="panel verified-coach-panel">
        <div className="panel-heading">
          <div>
            <h2>Coach {coach.number}</h2>
          </div>
          <span>{classes.find((c) => c.id === coach.classId)?.name}</span>
        </div>
        <nav
          className="train-overview"
          aria-label="Sample train coach overview"
        >
          {[...offer.coaches]
            .sort((a, b) => a.order - b.order)
            .map((c) => (
              <button
                key={c.id}
                className={c.id === coach.id ? "active" : ""}
                aria-pressed={c.id === coach.id}
                onClick={() => setCoachNumber(c.number)}
              >
                <span>Coach {c.number}</span>
                <b>{classes.find((v) => v.id === c.classId)?.name}</b>
              </button>
            ))}
        </nav>
        <CoachMap
          key={`${leg.id}-${coach.id}`}
          layout={layout}
          coach={coach.number}
          amount={offer.quote?.amount ?? null}
          passengers={booking.passengers.map((person) => {
            const selected = booking.assignments[seatKey(leg.id, person.id)];
            return {
              id: person.id,
              name: person.name,
              assignment: selected
                ? `Coach ${selected.coach} · ${seatLabel(selected)} · ${seatDescription(selected)}`
                : undefined,
            };
          })}
          state={(p) => {
            const seat = seatForPlace(leg, coach.number, p.id),
              person = owner(p);
            return {
              state:
                !seat || unavailable(booking, leg, seat)
                  ? "occupied"
                  : "available",
              gender: sampleOccupancy(layout, p.id).gender,
              owner: person?.name,
              ownerId: person?.id,
            };
          }}
          onAssign={(p, pid) => {
            const seat = seatForPlace(leg, coach.number, p.id),
              person = booking.passengers.find((v) => v.id === pid);
            if (seat && person) {
              onChange(assignPlace(booking, leg.id, pid, seat));
              onNotice(`${p.label} assigned to ${person.name}.`);
            }
          }}
          onUnassign={(_, pid) => {
            onChange(removeSeat(booking, leg.id, pid));
            onNotice(`Seat removed.`);
          }}
        />
      </section>
      <div className="coach-selection-help">
        <Info size={18} />
        <p>Occupied seats (♂/♀) and prices are sample data, not real people.</p>
      </div>
    </div>
  );
}
