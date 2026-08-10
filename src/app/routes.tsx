import { Routes, Route, Navigate } from "react-router-dom";


function Placeholder({ name }: { name: string }) {
  return (
    <div style={{ padding: 32 }}>
      <h1 style={{ fontSize: 22, margin: 0 }}>{name}</h1>
      <p style={{ color: "#6b7280" }}>Not built yet.</p>
    </div>
  );
}

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/collection" replace />} />
      <Route path="/collection" element={<Placeholder name="Collection Plan" />} />
      <Route path="/daily-collection" element={<Placeholder name="Daily Collection" />} />
      <Route path="/weekly-targets" element={<Placeholder name="Weekly Targets & Achievement" />} />
      <Route path="/high-risk" element={<Placeholder name="High Risk Companies" />} />
      <Route path="/disputes" element={<Placeholder name="Dispute Management" />} />
      <Route path="/sla" element={<Placeholder name="SLA" />} />
    </Routes>
  );
}