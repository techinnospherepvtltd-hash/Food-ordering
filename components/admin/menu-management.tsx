"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { FoodItem } from "@/lib/db"
import { Plus, Edit, ToggleLeft, ToggleRight } from "lucide-react"
import Image from "next/image"

export function MenuManagement() {
  const [foodItems, setFoodItems] = useState<FoodItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchFoodItems()
  }, [])

  const fetchFoodItems = async () => {
    try {
      const response = await fetch("/api/admin/food-items")
      const data = await response.json()
      setFoodItems(data)
    } catch (error) {
      console.error("Error fetching food items:", error)
    } finally {
      setLoading(false)
    }
  }

  const toggleAvailability = async (itemId: number, isAvailable: boolean) => {
    try {
      const response = await fetch(`/api/admin/food-items/${itemId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ is_available: !isAvailable }),
      })

      if (response.ok) {
        fetchFoodItems() // Refresh items
      }
    } catch (error) {
      console.error("Error updating item availability:", error)
    }
  }

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Menu Management</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-48 bg-muted animate-pulse rounded-lg" />
            ))}
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Menu Management</CardTitle>
          <CardDescription>Manage your food items, prices, and availability</CardDescription>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Add Item
        </Button>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {foodItems.map((item) => (
            <div key={item.id} className="border rounded-lg overflow-hidden">
              <div className="relative h-32">
                <Image src={item.image_url || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
                <div className="absolute top-2 right-2">
                  {item.is_available ? (
                    <Badge variant="default">Available</Badge>
                  ) : (
                    <Badge variant="destructive">Unavailable</Badge>
                  )}
                </div>
              </div>

              <div className="p-4 space-y-3">
                <div>
                  <h4 className="font-semibold text-balance">{item.name}</h4>
                  <p className="text-sm text-muted-foreground text-pretty">{item.description}</p>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-primary">${item.price.toFixed(2)}</span>
                  <span className="text-sm text-muted-foreground">{item.preparation_time}min</span>
                </div>

                <div className="flex space-x-2">
                  <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                    <Edit className="h-4 w-4 mr-1" />
                    Edit
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => toggleAvailability(item.id, item.is_available)}>
                    {item.is_available ? <ToggleRight className="h-4 w-4" /> : <ToggleLeft className="h-4 w-4" />}
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
