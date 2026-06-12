import { useEffect, useState } from "react";
import { Button } from "@progress/kendo-react-buttons";
import { Dialog, DialogActionsBar } from "@progress/kendo-react-dialogs";
import { RadioGroup } from "@progress/kendo-react-inputs";
import { findMutualAvailableSlots } from "../utils/matching";
import { suggestBestMeetingTimes } from "../utils/schedule";

export default function SuggestMeetingDialog({ currentUser, attendee, events = [], conversations = [], onCancel, onSend }) {
  const conversation = attendee ? conversations.find((item) => item.attendeeId === attendee.id) : null;
  const slots = attendee && events.length
    ? suggestBestMeetingTimes(currentUser, attendee, events, conversation?.messages ?? [], conversation?.messages ?? [])
    : attendee
      ? findMutualAvailableSlots(currentUser, attendee)
      : [];
  const [slot, setSlot] = useState(slots[0] ?? "");

  useEffect(() => {
    setSlot(slots[0] ?? "");
  }, [attendee?.id, slots[0]]);

  if (!attendee) return null;

  return (
    <Dialog title={`Suggest a time with ${attendee.name}`} onClose={onCancel} width={460} className="mobile-safe-dialog">
      <div className="dialog-content">
        <p>Based on both of your schedules, these times are open.</p>
        {slots.length ? (
          <RadioGroup data={slots.map((value) => ({ label: value, value }))} value={slot} onChange={(event) => setSlot(event.value)} />
        ) : (
          <div className="empty-card inline-empty">No mutual openings today. Try messaging them instead.</div>
        )}
      </div>
      <DialogActionsBar>
        <Button onClick={onCancel}>Cancel</Button>
        <Button themeColor="primary" disabled={!slot} onClick={() => onSend(attendee, slot)}>
          Send time
        </Button>
      </DialogActionsBar>
    </Dialog>
  );
}
