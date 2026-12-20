import type { Metadata } from "next";
import { CheckoutSummary } from "@/components/checkout-summary";

export const metadata: Metadata = { title: "Checkout", robots: { index: false } };

export default function CheckoutPage() {
  return (
    <div className="mx-auto max-w-[46rem] px-4 pt-10 sm:px-8 lg:pt-16">
      <h1 className="text-title">Checkout</h1>
      <CheckoutSummary />
    </div>
  );
}
