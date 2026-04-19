import { CustomerChrome } from "@/components/CustomerChrome";

export default function MeAppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <CustomerChrome>{children}</CustomerChrome>;
}
