import { bookingText } from "@/content/booking-form";
import { TRAP_FIELD } from "./trap";

/** Out of sight, out of the tab order and hidden from screen readers. */
export function TrapField() {
  return (
    <div aria-hidden="true" className="sr-only">
      <label>
        {bookingText.trap}
        <input type="text" name={TRAP_FIELD} tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}
