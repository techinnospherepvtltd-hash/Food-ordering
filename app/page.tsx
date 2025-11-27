import { MenuSection } from "@/components/menu-section"
import { CategoryFilter } from "@/components/category-filter"
import { CartSidebar } from "@/components/cart-sidebar"
import { Header } from "@/components/header"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-4 text-balance">Welcome to Campus Canteen</h1>
          <p className="text-lg text-muted-foreground text-pretty">
            Delicious meals made fresh daily. Order now for pickup or dine-in!
          </p>
        </div>

        <CategoryFilter />
        <MenuSection />
      </main>
      <CartSidebar />
    </div>
  )
}
