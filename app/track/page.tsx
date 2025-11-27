import { OrderTracking } from "@/components/order-tracking"
import { Header } from "@/components/header"

export default function TrackPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-4">Track Your Order</h1>
            <p className="text-muted-foreground">Enter your phone number to see the status of your recent orders</p>
          </div>
          <OrderTracking />
        </div>
      </main>
    </div>
  )
}
