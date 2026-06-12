import { useState } from "react";
import { Button } from "@progress/kendo-react-buttons";
import { Dialog, DialogActionsBar } from "@progress/kendo-react-dialogs";
import { Input, TextArea } from "@progress/kendo-react-inputs";

export default function CreatePostDialog({ onClose, onCreate }) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const remaining = 500 - body.length;

  const pickImage = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setImageUrl(URL.createObjectURL(file));
  };

  return (
    <Dialog title="Create Post" onClose={onClose} width={560} className="mobile-safe-dialog">
      <div className="dialog-content create-post-form">
        <Input value={title} onChange={(event) => setTitle(event.value)} placeholder="Post title" />
        <TextArea
          rows={6}
          value={body}
          maxLength={500}
          onChange={(event) => setBody(event.value.slice(0, 500))}
          placeholder="Share a hallway thought, meetup idea, or question..."
        />
        <div className={`char-counter ${remaining < 50 ? "low" : ""}`}>{remaining} characters left</div>
        <label className="image-upload">
          Optional image
          <input type="file" accept="image/*" onChange={pickImage} />
        </label>
        {imageUrl && <img className="post-image-preview" src={imageUrl} alt="Post preview" />}
      </div>
      <DialogActionsBar>
        <Button onClick={onClose}>Cancel</Button>
        <Button
          themeColor="primary"
          disabled={!title.trim() || !body.trim()}
          onClick={() => onCreate({ title: title.trim(), body: body.trim(), imageUrl })}
        >
          Publish
        </Button>
      </DialogActionsBar>
    </Dialog>
  );
}
