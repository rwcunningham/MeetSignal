import { useState } from "react";
import { Button } from "@progress/kendo-react-buttons";
import { Dialog, DialogActionsBar } from "@progress/kendo-react-dialogs";
import { TextArea } from "@progress/kendo-react-inputs";

export default function MeetingInterestDialog({ match, onCancel, onSubmit }) {
  const defaultMessage = match
    ? `I'd love to meet because we both care about ${match.sharedTopics[0] ?? "building useful products"} and I am interested in hearing how you are approaching it.`
    : "";
  const [message, setMessage] = useState(defaultMessage);

  if (!match) return null;

  return (
    <Dialog title={`Meet ${match.attendee.name}`} onClose={onCancel} width={520} className="mobile-safe-dialog">
      <div className="dialog-content">
        <div className="person-inline">
          <img src={match.attendee.avatarUrl} alt="" />
          <div>
            <strong>{match.attendee.name}</strong>
            <span>
              {match.attendee.role} · {match.attendee.company}
            </span>
          </div>
        </div>
        <div className="opener compact">
          <span>Suggested opener</span>
          <p>{match.suggestedOpener}</p>
        </div>
        <TextArea
          rows={5}
          value={message || defaultMessage}
          onChange={(event) => setMessage(event.value)}
          placeholder="Why would this meeting be useful?"
        />
      </div>
      <DialogActionsBar>
        <Button onClick={onCancel}>Cancel</Button>
        <Button themeColor="primary" disabled={!(message || defaultMessage).trim()} onClick={() => onSubmit(match, message || defaultMessage)}>
          Submit request
        </Button>
      </DialogActionsBar>
    </Dialog>
  );
}
