import { useState } from "react";
import { Button } from "@progress/kendo-react-buttons";
import { DropDownList, MultiSelect } from "@progress/kendo-react-dropdowns";
import { Input, TextArea } from "@progress/kendo-react-inputs";
import { Label } from "@progress/kendo-react-labels";
import { Card, CardBody } from "@progress/kendo-react-layout";
import { availabilityOptions, conversationStyles, goals, roles, topics } from "../data/attendees";

const toItems = (ids, source) => source.filter((item) => ids?.includes(item.id));
const toIds = (items) => items.map((item) => item.id);

export default function SurveyView({ initialProfile, onSubmitProfile }) {
  const [profile, setProfile] = useState({
    ...initialProfile,
    goals: toItems(initialProfile.goals, goals),
    topics: toItems(initialProfile.topics, topics),
    conversationStyle: toItems(initialProfile.conversationStyle, conversationStyles),
    availability: toItems(initialProfile.availability, availabilityOptions),
  });

  const update = (field, value) => setProfile((current) => ({ ...current, [field]: value }));

  const submit = (event) => {
    event.preventDefault();
    onSubmitProfile({
      ...profile,
      goals: toIds(profile.goals),
      topics: toIds(profile.topics),
      conversationStyle: toIds(profile.conversationStyle),
      availability: toIds(profile.availability),
    });
  };

  const ready =
    profile.name &&
    profile.role &&
    profile.goals.length &&
    profile.topics.length &&
    profile.conversationStyle.length &&
    profile.availability.length;

  return (
    <section className="survey-view">
      <div className="section-heading">
        <span className="eyebrow">Attendee profile</span>
        <h2>Tell MeetSignal what kind of conversation would be worth your time.</h2>
      </div>

      <Card className="form-card">
        <CardBody>
          <form className="survey-form" onSubmit={submit}>
            <div className="field-grid two">
              <div className="field-stack">
                <Label editorId="name">Name</Label>
                <Input
                  id="name"
                  value={profile.name}
                  onChange={(event) => update("name", event.value)}
                  placeholder="Your name"
                />
              </div>
              <div className="field-stack">
                <Label>Role</Label>
                <DropDownList
                  data={roles}
                  value={profile.role}
                  onChange={(event) => update("role", event.value)}
                />
              </div>
            </div>

            <div className="field-grid">
              <div className="field-stack">
                <Label>Main goals</Label>
                <MultiSelect
                  data={goals}
                  textField="label"
                  dataItemKey="id"
                  value={profile.goals}
                  onChange={(event) => update("goals", event.value)}
                  placeholder="Choose your goals"
                />
              </div>
              <div className="field-stack">
                <Label>Topics of interest</Label>
                <MultiSelect
                  data={topics}
                  textField="label"
                  dataItemKey="id"
                  value={profile.topics}
                  onChange={(event) => update("topics", event.value)}
                  placeholder="Choose topics"
                />
              </div>
            </div>

            <div className="field-grid two">
              <div className="field-stack">
                <Label>Conversation style</Label>
                <MultiSelect
                  data={conversationStyles}
                  textField="label"
                  dataItemKey="id"
                  value={profile.conversationStyle}
                  onChange={(event) => update("conversationStyle", event.value)}
                  placeholder="Choose styles"
                />
              </div>
              <div className="field-stack">
                <Label>Availability</Label>
                <MultiSelect
                  data={availabilityOptions}
                  textField="label"
                  dataItemKey="id"
                  value={profile.availability}
                  onChange={(event) => update("availability", event.value)}
                  placeholder="Choose windows"
                />
              </div>
            </div>

            <div className="field-stack">
              <Label>What are you hoping to talk about?</Label>
              <TextArea
                rows={4}
                value={profile.hopes}
                onChange={(event) => update("hopes", event.value)}
                placeholder="AI developer tools, frontend career paths, startup ideas..."
              />
            </div>

            <div className="form-actions">
              <Button themeColor="primary" size="large" type="submit" disabled={!ready}>
                Calculate Matches
              </Button>
            </div>
          </form>
        </CardBody>
      </Card>
    </section>
  );
}
