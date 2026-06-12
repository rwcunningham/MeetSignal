import { Button } from "@progress/kendo-react-buttons";
import { Card, CardBody } from "@progress/kendo-react-layout";
import { ArrowRight, Sparkles, Users, BarChart3 } from "lucide-react";
import BrandLogo from "./BrandLogo";

export default function IntroView({ onStart }) {
  return (
    <section className="intro-view">
      <div className="intro-copy">
        <div className="eyebrow">Conference networking, tuned</div>
        <BrandLogo compact={false} />
        <h1>MeetSignal</h1>
        <p className="tagline">Stop networking at random. Meet with purpose.</p>
        <p className="product-description">
          MeetSignal turns conference networking from accidental chance into intentional, high-value
          conversations.
        </p>
        <p>
          Answer a short survey and get matched with the people at this conference you are most
          likely to have a valuable conversation with.
        </p>
        <Button themeColor="primary" size="large" rounded="medium" onClick={onStart}>
          Start Matching <ArrowRight size={18} />
        </Button>
      </div>

      <div className="intro-panel">
        <Card className="hero-card">
          <CardBody>
            <div className="pulse-ring">
              <Sparkles size={30} />
            </div>
            <h2>Today’s strongest overlaps</h2>
            <div className="signal-row">
              <span>AI agents</span>
              <strong>84%</strong>
            </div>
            <div className="signal-row">
              <span>React</span>
              <strong>78%</strong>
            </div>
            <div className="signal-row">
              <span>Startups</span>
              <strong>71%</strong>
            </div>
            <div className="mini-metrics">
              <span>
                <Users size={16} /> 16 attendees
              </span>
              <span>
                <BarChart3 size={16} /> Live matches
              </span>
            </div>
          </CardBody>
        </Card>
      </div>
    </section>
  );
}
