import { Card, CardBody } from "@progress/kendo-react-layout";
import BrandLogo from "./BrandLogo";

export default function AboutView() {
  return (
    <section className="about-view">
      <div className="about-hero">
        <BrandLogo />
        <h1>MeetSignal</h1>
        <p>Stop networking at random. Meet with purpose.</p>
      </div>

      <div className="about-grid">
        <Card>
          <CardBody>
            <h2>What MeetSignal Does</h2>
            <p>
              MeetSignal helps tech conference attendees find people they are likely to have valuable
              conversations with, then turn those matches into messages, meeting requests, scheduled
              coffee chats, follows, and feed interactions.
            </p>
          </CardBody>
        </Card>

        <Card className="formula-card">
          <CardBody>
            <h2>Matching Formula</h2>
            <code>
              finalScore = 0.40 * topicSimilarity + 0.25 * goalCompatibility + 0.15 *
              roleComplementarity + 0.10 * conversationStyleMatch + 0.10 * availabilityOverlap
            </code>
          </CardBody>
        </Card>

        <Card>
          <CardBody>
            <h2>How Matching Works</h2>
            <p>
              Each attendee answers a survey about topics, goals, role, conversation style, and
              availability. MeetSignal converts those answers into feature vectors, compares topic
              vectors with cosine similarity, then layers in compatibility rules for goals, roles,
              style, and availability. Every recommendation includes a “why this match” explanation.
            </p>
          </CardBody>
        </Card>

        <Card>
          <CardBody>
            <h2>Similar Ideas</h2>
            <p>
              The approach is conceptually similar to Spotify or Pandora taste profiles, dating and
              friend matching apps, LinkedIn people recommendations, content feeds, and vector-search
              systems that compare items by distance or similarity.
            </p>
          </CardBody>
        </Card>

        <Card>
          <CardBody>
            <h2>Why It Helps at Conferences</h2>
            <p>
              Conference networking is usually random and time-constrained. Better conversations often
              depend on shared interests, complementary goals, and mutual availability. MeetSignal helps
              attendees find better people faster, while organizers get more meaningful interaction.
            </p>
          </CardBody>
        </Card>

        <Card>
          <CardBody>
            <h2>How We Used Kendo UI / Kendo AI</h2>
            <p>
              MeetSignal uses KendoReact as the UI layer around AI-inspired matching and recommendation
              features. Kendo Cards power matches, posts, events, and profiles; Dialogs handle meeting
              requests and confirmations; Charts show match scores and organizer analytics; Inputs and
              TextAreas support surveys, posts, comments, messages, and account flows; Grid supports the
              organizer directory; Badges and Popups support notifications.
            </p>
            <p>
              We are not using a dedicated Kendo AI package. KendoReact helped us move quickly during a
              hackathon with polished, accessible, responsive components and built-in data visualization.
            </p>
          </CardBody>
        </Card>

        <Card>
          <CardBody>
            <h2>Demo Flow</h2>
            <ol>
              <li>Create an account.</li>
              <li>Complete the survey.</li>
              <li>View recommended matches.</li>
              <li>Open “Why this match.”</li>
              <li>Request to meet and suggest a time.</li>
              <li>Follow people and view feed activity.</li>
              <li>Register for sessions and see schedule/free-time updates.</li>
            </ol>
          </CardBody>
        </Card>
      </div>
    </section>
  );
}
