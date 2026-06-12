import { Card, CardBody } from "@progress/kendo-react-layout";

export default function MetricCard({ label, value, detail }) {
  return (
    <Card className="metric-card">
      <CardBody>
        <span>{label}</span>
        <strong>{value}</strong>
        {detail && <small>{detail}</small>}
      </CardBody>
    </Card>
  );
}
