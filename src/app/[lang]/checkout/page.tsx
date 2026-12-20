import type { Metadata } from "next";
import { CheckoutSummary } from "@/components/checkout-summary";
import { getI18n } from "@/lib/i18n-server";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.checkout.title, robots: { index: false } };
}

export default async function CheckoutPage() {
  const { t } = await getI18n();
  return (
    <div className="mx-auto max-w-[46rem] px-4 pt-10 sm:px-8 lg:pt-16">
      <h1 className="text-title">{t.checkout.title}</h1>
      <CheckoutSummary />
    </div>
  );
}
