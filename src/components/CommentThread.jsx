import { useState } from "react";
import { Button } from "@progress/kendo-react-buttons";
import { TextArea } from "@progress/kendo-react-inputs";
import CommentItem from "./CommentItem";

export default function CommentThread({
  post,
  comments,
  peopleById,
  currentUser,
  onAddComment,
  onLikeComment,
  onDeleteComment,
}) {
  const [draft, setDraft] = useState("");
  const [expanded, setExpanded] = useState(comments.length <= 2);
  const visibleComments = expanded ? comments : comments.slice(0, 2);

  const submit = () => {
    if (!draft.trim()) return;
    onAddComment(post.id, draft.trim());
    setDraft("");
    setExpanded(true);
  };

  return (
    <div className="comment-thread">
      {comments.length > 2 && (
        <Button fillMode="flat" onClick={() => setExpanded((value) => !value)}>
          {expanded ? "Collapse comments" : `Show all ${comments.length} comments`}
        </Button>
      )}
      {visibleComments.map((comment) => (
        <CommentItem
          key={comment.id}
          comment={comment}
          author={peopleById[comment.authorId]}
          currentUserId={currentUser.id}
          onLike={onLikeComment}
          onDelete={onDeleteComment}
        />
      ))}
      <div className="comment-composer">
        <TextArea
          rows={2}
          value={draft}
          onChange={(event) => setDraft(event.value)}
          placeholder="Add a comment"
        />
        <Button themeColor="primary" disabled={!draft.trim()} onClick={submit}>
          Comment
        </Button>
      </div>
    </div>
  );
}
