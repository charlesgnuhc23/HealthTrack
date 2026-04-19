import { setRequestLocale } from "next-intl/server";
import { SignInForm } from "@/components/SignInForm";

export default async function CustomerSignInPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <SignInForm variant="customer" switchHref="/staff/sign-in" />;
}
