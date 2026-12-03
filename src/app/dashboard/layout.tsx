import "@/styles/dashboard.css";

// Dashboard uses cookies/session auth — render dynamically per request.
export const dynamic = "force-dynamic";

export default function DashboardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
