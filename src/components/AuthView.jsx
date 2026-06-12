import { useState } from "react";
import { Button } from "@progress/kendo-react-buttons";
import { Card, CardBody } from "@progress/kendo-react-layout";
import { Input } from "@progress/kendo-react-inputs";
import BrandLogo from "./BrandLogo";

export default function AuthView({ onLogin, onCreateAccount }) {
  const [mode, setMode] = useState("login");
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ username: "", displayName: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const update = (field, value) => setForm((current) => ({ ...current, [field]: value }));
  const submit = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      if (mode === "login") {
        await onLogin(form);
      } else {
        await onCreateAccount(form);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="auth-shell">
      <Card className="auth-card">
        <CardBody>
          <BrandLogo />
          <h1>{mode === "login" ? "Welcome back" : "Create your account"}</h1>
          <p>Stop networking at random. Meet with purpose.</p>
          <form className="auth-form" onSubmit={submit}>
            <Input
              value={form.username}
              onChange={(event) => update("username", event.value)}
              placeholder="Username"
            />
            {mode === "create" && (
              <Input
                value={form.displayName}
                onChange={(event) => update("displayName", event.value)}
                placeholder="Display name"
              />
            )}
            <div className="password-row">
              <Input
                type={showPassword ? "text" : "password"}
                value={form.password}
                onChange={(event) => update("password", event.value)}
                placeholder="Password"
              />
              <Button type="button" fillMode="flat" onClick={() => setShowPassword((value) => !value)}>
                {showPassword ? "Hide" : "Show"}
              </Button>
            </div>
            {error && <div className="auth-error">{error}</div>}
            <Button themeColor="primary" type="submit" disabled={busy || !form.username || !form.password}>
              {mode === "login" ? "Log in" : "Create account"}
            </Button>
          </form>
          <Button fillMode="flat" onClick={() => setMode(mode === "login" ? "create" : "login")}>
            {mode === "login" ? "Create a username-only account" : "I already have an account"}
          </Button>
          <div className="demo-credentials">Demo: demo / meetsignal123</div>
        </CardBody>
      </Card>
    </main>
  );
}
