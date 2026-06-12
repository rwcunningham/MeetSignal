import { Button } from "@progress/kendo-react-buttons";
import { Card, CardBody } from "@progress/kendo-react-layout";
import { Avatar } from "@progress/kendo-react-layout";
import { Heart, Send, Trash2 } from "lucide-react";
import CommentThread from "./CommentThread";
import FollowButton from "./FollowButton";

export default function PostCard({
  post,
  currentUser,
  peopleById,
  comments,
  likes,
  events = [],
  following,
  onLikePost,
  onDeletePost,
  onAddComment,
  onLikeComment,
  onDeleteComment,
  onOpenProfile,
  onToggleFollow,
  onMessage,
}) {
  const author = post.author;
  const event = post.eventId ? events.find((item) => item.id === post.eventId) : null;
  const postLikes = likes.filter((like) => like.postId === post.id);
  const liked = postLikes.some((like) => like.userId === currentUser.id);
  const mine = post.authorId === currentUser.id;

  return (
    <Card className="post-card">
      <CardBody>
        <div className="post-author-row">
          <button className="person-button" type="button" onClick={() => onOpenProfile(author)}>
            <Avatar type="image">
              <img src={author.avatarUrl} alt="" />
            </Avatar>
            <span>
              <strong>{author.name}</strong>
              <small>
                {author.role} at {author.company}
              </small>
            </span>
          </button>
          <span className="post-time">{new Date(post.createdAt).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}</span>
        </div>

        <div className="feed-reason">{post.reason}</div>
        {post.type === "event_signup" && event ? (
          <div className="event-activity">
            <span>Session activity</span>
            <h3>{author.name} signed up for “{event.title}.”</h3>
            <p>{event.startTime} - {event.endTime} · {event.location}</p>
            <Button fillMode="outline" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
              View event
            </Button>
          </div>
        ) : (
          <>
            <h3>{post.title}</h3>
            {post.imageUrl && <img className="post-image" src={post.imageUrl} alt="" />}
            <p>{post.body}</p>
          </>
        )}

        <div className="post-actions">
          <Button fillMode={liked ? "solid" : "outline"} themeColor={liked ? "error" : "base"} onClick={() => onLikePost(post.id)}>
            <Heart size={16} /> {postLikes.length}
          </Button>
          {!mine && (
            <FollowButton following={following} onToggle={() => onToggleFollow(author)} />
          )}
          {!mine && (
            <Button fillMode="flat" onClick={() => onMessage(author)}>
              <Send size={16} /> Message
            </Button>
          )}
          {mine && (
            <Button fillMode="flat" onClick={() => onDeletePost(post)}>
              <Trash2 size={16} /> Delete
            </Button>
          )}
        </div>

        <CommentThread
          post={post}
          comments={comments}
          peopleById={peopleById}
          currentUser={currentUser}
          onAddComment={onAddComment}
          onLikeComment={onLikeComment}
          onDeleteComment={onDeleteComment}
        />
      </CardBody>
    </Card>
  );
}
