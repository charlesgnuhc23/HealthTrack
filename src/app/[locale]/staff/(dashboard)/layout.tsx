import { StaffChrome } from "@/components/StaffChrome";

export default function StaffDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <StaffChrome>{children}</StaffChrome>;
}
