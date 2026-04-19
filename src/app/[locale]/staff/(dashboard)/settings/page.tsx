import { getTranslations, setRequestLocale } from "next-intl/server";
import { SettingsForm } from "@/components/SettingsForm";

export default async function StaffSettingsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("settings");
  return (
    <div className="mx-auto max-w-xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-semibold">{t("title")}</h1>
      <SettingsForm />
    </div>
  );
}
