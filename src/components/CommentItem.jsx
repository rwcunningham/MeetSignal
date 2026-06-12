import { Button } from "@progress/kendo-react-buttons";
import { Avatar } from "@progress/kendo-react-layout";
import { Heart, Trash2 } from "lucide-react";

export default function CommentItem({ comment, author, currentUserId, onLike, onDelete }) {
  const liked = comment.likedBy.includes(currentUserId);
  const mine = comment.authorId === currentUserId;

  return (
    <div className="comment-item">
      <Avatar type="image">
        <img src={author.avatarUrl} alt="" />
      </Avatar>
      <div>
        <div className="comment-meta">
          <strong>{author.name}</strong>
          <span>{comment.createdAt}</span>
        </div>
        <p>{comment.body}</p>
        <div className="comment-actions">
          <Button fillMode={liked ? "solid" : "flat"} themeColor={liked ? "error" : "base"} onClick={() => onLike(comment.id)}>
            <Heart size={14} /> {comment.likedBy.length}
          </Button>
          {mine && (
            <Button fillMode="flat" onClick={() => onDelete(comment)}>
              <Trash2 size={14} /> Delete
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
