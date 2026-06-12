import { useMemo, useState } from "react";
import { Button } from "@progress/kendo-react-buttons";
import { Card, CardBody } from "@progress/kendo-react-layout";
import { PlusCircle } from "lucide-react";
import { rankFeedPosts } from "../utils/feedRanking";
import CreatePostDialog from "./CreatePostDialog";
import PostCard from "./PostCard";
import ProfilePictureUploader from "./ProfilePictureUploader";

export default function FeedView({
  currentUser,
  attendees,
  matches,
  posts,
  likes,
  comments,
  events = [],
  follows,
  onCreatePost,
  onLikePost,
  onDeletePost,
  onAddComment,
  onLikeComment,
  onDeleteComment,
  onOpenProfile,
  onToggleFollow,
  onMessage,
  onChangeAvatar,
}) {
  const [creating, setCreating] = useState(false);
  const peopleById = useMemo(
    () => Object.fromEntries([currentUser, ...attendees].map((person) => [person.id, person])),
    [currentUser, attendees],
  );
  const rankedPosts = useMemo(
    () => rankFeedPosts({ posts, currentUser, attendees, matches, follows, likes, comments }),
    [posts, currentUser, attendees, matches, follows, likes, comments],
  );
  const followingIds = new Set(
    follows.filter((follow) => follow.followerId === currentUser.id).map((follow) => follow.followeeId),
  );

  return (
    <section className="feed-view">
      <div className="section-heading feed-heading">
        <div>
          <span className="eyebrow">Personalized Feed</span>
          <h2>Conference signal from people you should know.</h2>
          <p>Your feed is ranked by follow status, match compatibility, and activity from people close to you.</p>
        </div>
        <Button themeColor="primary" size="large" onClick={() => setCreating(true)}>
          <PlusCircle size={18} /> Create Post
        </Button>
      </div>

      <Card className="current-user-card">
        <CardBody>
          <ProfilePictureUploader user={currentUser} onChangeAvatar={onChangeAvatar} />
        </CardBody>
      </Card>

      <div className="post-list">
        {rankedPosts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            currentUser={currentUser}
            peopleById={peopleById}
            comments={comments.filter((comment) => comment.postId === post.id)}
            likes={likes}
            events={events}
            following={followingIds.has(post.authorId)}
            onLikePost={onLikePost}
            onDeletePost={onDeletePost}
            onAddComment={onAddComment}
            onLikeComment={onLikeComment}
            onDeleteComment={onDeleteComment}
            onOpenProfile={onOpenProfile}
            onToggleFollow={onToggleFollow}
            onMessage={onMessage}
          />
        ))}
      </div>

      {creating && (
        <CreatePostDialog
          onClose={() => setCreating(false)}
          onCreate={(post) => {
            onCreatePost(post);
            setCreating(false);
          }}
        />
      )}
    </section>
  );
}
