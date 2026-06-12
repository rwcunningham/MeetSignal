import { calculateFinalMatchScore } from "./matching";

function recencyScore(createdAt) {
  const created = new Date(createdAt).getTime();
  if (Number.isNaN(created)) return 0.4;
  const ageHours = Math.max(0, (Date.now() - created) / 36e5);
  return Math.max(0, 1 - ageHours / 12);
}

function reasonFor({ isFollowingAuthor, authorMatchScore, closeMatchEngagementScore, generalEngagementScore }) {
  if (isFollowingAuthor) return "You follow this person";
  if (authorMatchScore >= 0.8) return `From a ${Math.round(authorMatchScore * 100)}% match`;
  if (closeMatchEngagementScore > 0.35) return "Popular with your closest matches";
  if (generalEngagementScore > 0.4) return "Trending among conference attendees";
  return "Ranked for your conference interests";
}

export function rankFeedPosts({ posts, currentUser, attendees, matches, follows, likes, comments }) {
  const peopleById = Object.fromEntries([currentUser, ...attendees].map((person) => [person.id, person]));
  const matchScoreById = Object.fromEntries(
    matches.map((match) => [match.attendee.id, match.finalScore]),
  );
  const closeMatchIds = new Set(matches.slice(0, 5).map((match) => match.attendee.id));
  const followingIds = new Set(
    follows
      .filter((follow) => follow.followerId === currentUser.id)
      .map((follow) => follow.followeeId),
  );

  return posts
    .map((post) => {
      const author = peopleById[post.authorId];
      const authorMatchScore =
        post.authorId === currentUser.id
          ? 1
          : matchScoreById[post.authorId] ?? (author ? calculateFinalMatchScore(currentUser, author).finalScore : 0);
      const isFollowingAuthor = followingIds.has(post.authorId) ? 1 : 0;
      const postLikes = likes.filter((like) => like.postId === post.id);
      const postComments = comments.filter((comment) => comment.postId === post.id);
      const engagedIds = new Set([
        ...postLikes.map((like) => like.userId),
        ...postComments.map((comment) => comment.authorId),
      ]);
      const closeEngagementCount = [...engagedIds].filter((id) => closeMatchIds.has(id)).length;
      const closeMatchEngagementScore = Math.min(1, closeEngagementCount / 3);
      const generalEngagementScore = Math.min(1, (postLikes.length + postComments.length) / 8);
      const freshScore = recencyScore(post.createdAt);
      const feedScore =
        0.4 * authorMatchScore +
        0.25 * isFollowingAuthor +
        0.2 * closeMatchEngagementScore +
        0.1 * generalEngagementScore +
        0.05 * freshScore;

      return {
        ...post,
        author,
        feedScore,
        reason: reasonFor({
          isFollowingAuthor,
          authorMatchScore,
          closeMatchEngagementScore,
          generalEngagementScore,
        }),
      };
    })
    .sort((a, b) => b.feedScore - a.feedScore);
}
