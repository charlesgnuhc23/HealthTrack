import { setRequestLocale } from "next-intl/server";
import { SignInForm } from "@/components/SignInForm";

export default async function StaffSignInPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <SignInForm variant="staff" switchHref="/me/sign-in" />;
}
