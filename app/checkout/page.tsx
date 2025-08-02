import { CheckoutForm } from "@/components/CheckoutForm"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Checkout - Complete Your Order",
  description: "Complete your purchase securely. Fast checkout process with multiple payment options.",
  robots: {
    index: false,
    follow: false,
  },
}

export default function CheckoutPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Checkout</h1>
      <CheckoutForm />
    </div>
  )
}
