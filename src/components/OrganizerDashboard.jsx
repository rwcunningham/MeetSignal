import {
  Chart,
  ChartCategoryAxis,
  ChartCategoryAxisItem,
  ChartLegend,
  ChartSeries,
  ChartSeriesItem,
  ChartTitle,
  ChartTooltip,
} from "@progress/kendo-react-charts";
import { Grid, GridColumn } from "@progress/kendo-react-grid";
import { Card, CardBody } from "@progress/kendo-react-layout";
import { goals, topics } from "../data/attendees";
import { generateMatches, summarizeDirectory } from "../utils/matching";
import MetricCard from "./MetricCard";

const labelByGoal = Object.fromEntries(goals.map((goal) => [goal.id, goal.label]));
const labelByTopic = Object.fromEntries(topics.map((topic) => [topic.id, topic.label]));
const shortLabel = (label) =>
  label
    .replace("Cloud infrastructure", "Cloud")
    .replace("Data visualization", "Data viz")
    .replace("Design systems", "Design")
    .replace("Cybersecurity", "Security");

function countValues(attendees, field, labels) {
  const counts = new Map();
  attendees.forEach((attendee) => {
    attendee[field].forEach((id) => counts.set(labels[id], (counts.get(labels[id]) ?? 0) + 1));
  });
  return [...counts.entries()]
    .map(([label, count]) => ({ label, count }))
    .sort((a, b) => b.count - a.count);
}

export default function OrganizerDashboard({ attendees }) {
  const topicCounts = countValues(attendees, "topics", labelByTopic);
  const goalCounts = countValues(attendees, "goals", labelByGoal);
  const allMatches = attendees.flatMap((attendee) => generateMatches(attendee, attendees, 3));
  const averageScore =
    allMatches.reduce((sum, match) => sum + match.matchPercent, 0) / Math.max(allMatches.length, 1);
  const mostCommonTopic = topicCounts[0]?.label ?? "No topic yet";
  const directory = summarizeDirectory(attendees);

  return (
    <section className="dashboard-view">
      <div className="section-heading">
        <span className="eyebrow">Organizer dashboard</span>
        <h2>Event-level signals for better collisions.</h2>
      </div>

      <div className="metrics-grid">
        <MetricCard label="Total attendees" value={attendees.length} detail="including current user" />
        <MetricCard label="Suggested matches" value={allMatches.length} detail="top 3 per attendee" />
        <MetricCard label="Average score" value={`${Math.round(averageScore)}%`} detail="weighted score" />
        <MetricCard label="Common topic" value={mostCommonTopic} detail="strongest overlap" />
      </div>

      <div className="analytics-grid">
        <Card className="chart-card">
          <CardBody>
            <Chart style={{ height: 390 }}>
              <ChartTitle text="Most popular topics" />
              <ChartLegend visible={false} />
              <ChartTooltip />
              <ChartCategoryAxis>
                <ChartCategoryAxisItem
                  categories={topicCounts.slice(0, 6).map((item) => shortLabel(item.label))}
                  labels={{ rotation: "auto", font: "12px Inter, sans-serif" }}
                />
              </ChartCategoryAxis>
              <ChartSeries>
                <ChartSeriesItem
                  type="column"
                  data={topicCounts.slice(0, 6).map((item) => item.count)}
                  color="#147d64"
                />
              </ChartSeries>
            </Chart>
          </CardBody>
        </Card>

        <Card className="chart-card">
          <CardBody>
            <Chart style={{ height: 390 }}>
              <ChartTitle text="Attendee goals breakdown" />
              <ChartLegend position="bottom" />
              <ChartTooltip />
              <ChartSeries>
                <ChartSeriesItem
                  type="donut"
                  data={goalCounts.slice(0, 6).map((item) => ({ category: shortLabel(item.label), value: item.count }))}
                  categoryField="category"
                  field="value"
                />
              </ChartSeries>
            </Chart>
          </CardBody>
        </Card>
      </div>

      <Card className="insight-card">
        <CardBody>
          <strong>Organizer insight</strong>
          <p>
            AI agents and React are the strongest overlap areas at this event. Schedule a small-group
            meetup near lunch to concentrate the highest-value introductions.
          </p>
        </CardBody>
      </Card>

      <Card className="grid-card">
        <CardBody>
          <Grid data={directory} pageable sortable className="attendee-grid">
            <GridColumn field="name" title="Attendee" width="180px" />
            <GridColumn field="role" title="Role" width="170px" />
            <GridColumn field="company" title="Company / Project" width="220px" />
            <GridColumn field="goalsText" title="Goals" />
            <GridColumn field="topicsText" title="Topics" />
            <GridColumn field="suggestedMatches" title="Suggested matches" />
          </Grid>
        </CardBody>
      </Card>
    </section>
  );
}
