import { NextResponse } from "next/server"
import { executeQuery } from "@/lib/db"

export async function POST(request: Request) {
  try {
    const { customer_name, customer_phone, items, order_type, table_number, special_instructions } =
      await request.json()

    // Calculate total amount
    const total_amount = items.reduce((sum: number, item: any) => sum + item.price * item.quantity, 0)

    // Create the order
    const orderResult = (await executeQuery(
      `INSERT INTO orders (customer_name, customer_phone, total_amount, order_type, table_number, special_instructions, status) 
       VALUES (?, ?, ?, ?, ?, ?, 'pending')`,
      [customer_name, customer_phone, total_amount, order_type, table_number, special_instructions],
    )) as any

    const orderId = orderResult.insertId

    // Insert order items
    for (const item of items) {
      await executeQuery(
        `INSERT INTO order_items (order_id, food_item_id, quantity, unit_price, total_price) 
         VALUES (?, ?, ?, ?, ?)`,
        [orderId, item.id, item.quantity, item.price, item.price * item.quantity],
      )
    }

    return NextResponse.json({ success: true, orderId })
  } catch (error) {
    console.error("Error creating order:", error)
    return NextResponse.json({ error: "Failed to create order" }, { status: 500 })
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const phone = searchParams.get("phone")

    let query = "SELECT * FROM orders"
    const params: any[] = []

    if (phone) {
      query += " WHERE customer_phone = ?"
      params.push(phone)
    }

    query += " ORDER BY created_at DESC"

    const orders = await executeQuery(query, params)
    return NextResponse.json(orders)
  } catch (error) {
    console.error("Error fetching orders:", error)
    return NextResponse.json({ error: "Failed to fetch orders" }, { status: 500 })
  }
}
