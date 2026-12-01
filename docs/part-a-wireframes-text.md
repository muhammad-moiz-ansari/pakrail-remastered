# Part A wireframe — text inventory

**Source:** `public/part-a/index.html` (independent grayscale structural prototype, version A.1). This document describes what is implemented in that file; it is not a research finding or specification for the styled booking app. The page labels its IA **“Proposed — awaiting card-sort validation.”**

## Overall structure and interaction

- Standalone HTML page with embedded CSS and JavaScript; it does not use the React booking app.
- Grayscale layout: centered page (maximum width 1000px), white header/main/aside panels on a gray background, bordered content boxes, system font. At widths below 600px the two-column grid becomes one column; the individual screens currently do not use that grid.
- A “Skip to content” link targets the main area. Header identifies “DESIGNIFY / PART A” and says the prototype is proposed and awaiting card-sort validation.
- The navigation contains eight buttons, `S1 Search` through `S8 Confirmation`. The current one gets `aria-current="step"`. Selecting a tab changes the displayed screen directly.
- Each screen shows “Screen Sx / 8,” a heading, its markup, a Back button, and a forward button. Back goes to the previous numbered screen (or stays at S1). Continue advances one screen; on S7 its label is “Pay — demo”; on S8 it says “Start new booking” and returns to S1.
- The aside says the independent prototype explores information order and error recovery, uses fictional content, and is not a usability finding. It links to `/` (“Open green Part B”).
- State is only the current screen number in JavaScript. Inputs/selections are not stored as a booking and navigating away/reloading does not preserve them. There is no validation or actual booking/payment logic.
- The three `Explore … branch` buttons replace the main content with a generic error/recovery view. That view says choices are retained in the full prototype and has a Retry/return button that redraws the screen. It does not actually retain or restore input values; the error screen also temporarily replaces the regular tabs and navigation controls until retry is clicked.

## Screen-by-screen inventory

### S1 — Search

- Departure text input, placeholder “Lahore Junction.”
- Arrival text input, placeholder “Rawalpindi.”
- Date input (`type=date`).
- Adults select with options 1, 2, 3 (default 1).
- Continue advances to S2. There is no search submission or field validation.

### S2 — Trains

- One bordered sample service: “Demo train · 08:00 → 12:30 · PKR 2,400.”
- Radio option “Select train.”
- “Explore no-results branch” button opens the generic error/recovery view.
- “Route preview — placeholder” box.
- Continue advances to S3 regardless of selection.

### S3 — Classes

- Radio options: Economy · PKR 2,400; AC Standard · PKR 3,840; Business · PKR 5,280.
- Continue advances to S4 regardless of selection.

### S4 — Passengers

- Passenger name text input, placeholder “Fictional traveller.”
- Contact email input (`type=email`), placeholder “traveller@example.com.”
- Continue advances to S5; no passenger count or validation is implemented.

### S5 — Seats

- Text says suggested seats are selected and can be changed.
- Coach A schematic text box with `[✓ Passenger 1] [Free] [Sold] [Free]`.
- Alternative seat select with `A · 1`, `A · 2`, and `B · 1`.
- “Explore seat-conflict branch” button opens the generic error/recovery view.
- Continue advances to S6. Seat assignment and conflict checking are not implemented.

### S6 — Review

- Summary placeholder: Journey / train / class; Travellers / coach / seat; Contact / total.
- Optional voucher text input, placeholder `DEMO10`.
- Continue advances to S7. There are no edit links or calculated totals on this screen.

### S7 — Payment

- Text: “Demo payment — no money will be charged.”
- Total placeholder: PKR 2,400.
- “Explore payment-failure branch” button opens the generic error/recovery view.
- Forward action is labelled “Pay — demo” and advances to S8; no payment data is collected and no payment is processed.

### S8 — Confirmation

- Placeholder confirmation: “Demo booking confirmed,” reference `DEMO-WIREFRAME`, and Traveller / journey / seat / total.
- “Print summary” calls the browser print dialog.
- Forward action “Start new booking” returns to S1. It does not create or save a booking.

## Current limitations to keep in mind when asking for critique

1. Distinguish structural placeholders from intended real behavior; avoid treating example fares, train times, station names, or reference as verified data.
2. The tabs permit jumping past required steps, while Back/Continue always follow a fixed linear order.
3. Search supports only three adult-count options and has no return-trip, children, or passenger grouping controls.
4. The screen contents do not define clear selected/default states for most controls; class/traveller/seat details are schematic.
5. Error handling is generic rather than tied to the affected field/selection, and its retained-choice claim is not true in this file.
6. Review does not offer the edit actions described in the separate IA flow document.
7. Accessibility should be checked in browser: screen changes do not announce themselves via a live region, labels are mostly implicit, and visible focus styling is only specified for buttons/links.
8. No card-sort or usability validation is documented; proposed hierarchy must remain a hypothesis until tested.

## Prompt template for AI critique

> Review this Part A wireframe inventory as an early low-fidelity booking-flow concept. Suggest refinements to the information architecture, screen contents, labels, navigation, error/recovery states, and accessibility. Separate (a) issues directly supported by the current wireframe from (b) assumptions that need user research. Do not invent railway policies, real train data, usability results, or validated requirements. For each proposed change, state the user problem it addresses, the screen(s) affected, and a simple way to test it with users. Preserve a clear distinction between this structural wireframe and the functional Part B prototype.
