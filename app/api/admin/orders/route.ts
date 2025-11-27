import { NextResponse } from "next/server"
import { executeQuery } from "@/lib/db"

export async function GET() {
  try {
    const orders = await executeQuery(`
      SELECT * FROM orders 
      ORDER BY 
        CASE 
          WHEN status = 'pending' THEN 1
          WHEN status = 'confirmed' THEN 2
          WHEN status = 'preparing' THEN 3
          WHEN status = 'ready' THEN 4
          ELSE 5
        END,
        created_at DESC
    `)

    return NextResponse.json(orders)
  } catch (error) {
    console.error("Error fetching orders:", error)
    return NextResponse.json({ error: "Failed to fetch orders" }, { status: 500 })
  }
}
