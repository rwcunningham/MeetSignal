import { Dialog, DialogActionsBar } from "@progress/kendo-react-dialogs";
import { Button } from "@progress/kendo-react-buttons";
import { ProgressBar } from "@progress/kendo-react-progressbars";
import {
  Chart,
  ChartCategoryAxis,
  ChartCategoryAxisItem,
  ChartSeries,
  ChartSeriesItem,
  ChartValueAxis,
  ChartValueAxisItem,
} from "@progress/kendo-react-charts";
import { scoreAsPercent } from "../utils/matching";

const rows = [
  ["Topic similarity", "topicSimilarity"],
  ["Goal compatibility", "goalCompatibility"],
  ["Role complementarity", "roleComplementarity"],
  ["Conversation style", "conversationStyleMatch"],
  ["Availability", "availabilityOverlap"],
  ["Final weighted score", "finalScore"],
];

export default function MatchDetailsDialog({ match, onClose }) {
  if (!match) return null;
  const chartData = rows.map(([label, key]) => ({
    label: label
      .replace("Topic similarity", "Topics")
      .replace("Goal compatibility", "Goals")
      .replace("Role complementarity", "Role Fit")
      .replace("Conversation style", "Style")
      .replace("Availability", "Availability")
      .replace("Final weighted score", "Final"),
    score: Math.round(match[key] * 100),
  }));

  return (
    <Dialog title={`Why ${match.attendee.name}?`} onClose={onClose} width={640} className="mobile-safe-dialog">
      <div className="dialog-content">
        <p>{match.reasons}</p>
        <div className="match-chart">
          <Chart style={{ height: 260 }}>
            <ChartCategoryAxis>
              <ChartCategoryAxisItem categories={chartData.map((item) => item.label)} />
            </ChartCategoryAxis>
            <ChartValueAxis>
              <ChartValueAxisItem min={0} max={100} majorUnit={25} />
            </ChartValueAxis>
            <ChartSeries>
              <ChartSeriesItem
                type="bar"
                data={chartData.map((item) => item.score)}
                color="#0f8f7f"
                labels={{ visible: true, format: "{0}%" }}
              />
            </ChartSeries>
          </Chart>
        </div>
        {rows.map(([label, key]) => (
          <div className="score-row" key={key}>
            <div>
              <span>{label}</span>
              <strong>{scoreAsPercent(match[key])}</strong>
            </div>
            <ProgressBar value={Math.round(match[key] * 100)} labelVisible={false} />
          </div>
        ))}
      </div>
      <DialogActionsBar>
        <Button themeColor="primary" onClick={onClose}>
          Got it
        </Button>
      </DialogActionsBar>
    </Dialog>
  );
}
