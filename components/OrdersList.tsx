"use client"

import { useAppSelector } from "@/lib/hooks"
import { useState } from "react"
import { ChevronDown, ChevronUp, Package } from "lucide-react"
import Image from "next/image"

export function OrdersList() {
  const orders = useAppSelector((state) => state.orders.orders)
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null)

  const toggleOrderDetails = (orderId: string) => {
    setExpandedOrder(expandedOrder === orderId ? null : orderId)
  }

  if (orders.length === 0) {
    return (
      <div className="text-center py-12">
        <Package className="mx-auto h-12 w-12 text-gray-400 mb-4" />
        <p className="text-xl text-gray-600">No orders yet</p>
        <a href="/" className="text-blue-600 hover:underline mt-2 inline-block">
          Start Shopping
        </a>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {orders.map((order) => (
        <div key={order.id} className="bg-white border rounded-lg overflow-hidden">
          <div className="p-6 cursor-pointer hover:bg-gray-50" onClick={() => toggleOrderDetails(order.id)}>
            <div className="flex items-center justify-between">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 flex-1">
                <div>
                  <p className="text-sm text-gray-500">Order ID</p>
                  <p className="font-mono font-semibold">{order.id}</p>
                </div>

                <div>
                  <p className="text-sm text-gray-500">Customer</p>
                  <p className="font-medium">{order.customerName}</p>
                </div>

                <div>
                  <p className="text-sm text-gray-500">Total Items</p>
                  <p className="font-medium">{order.totalItems}</p>
                </div>

                <div>
                  <p className="text-sm text-gray-500">Total Amount</p>
                  <p className="font-bold text-lg">${order.totalAmount.toFixed(2)}</p>
                </div>
              </div>

              <div className="ml-4">
                {expandedOrder === order.id ? (
                  <ChevronUp className="h-5 w-5 text-gray-400" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-gray-400" />
                )}
              </div>
            </div>

            <div className="mt-4">
              <p className="text-sm text-gray-500">Order Date: {new Date(order.orderDate).toLocaleDateString()}</p>
            </div>
          </div>

          {expandedOrder === order.id && (
            <div className="border-t bg-gray-50 p-6">
              <h3 className="font-semibold mb-4">Order Details</h3>

              <div className="mb-6">
                <h4 className="font-medium mb-2">Shipping Address:</h4>
                <p className="text-gray-700">{order.shippingAddress}</p>
                <p className="text-gray-700 mt-1">Phone: {order.phoneNumber}</p>
              </div>

              <div>
                <h4 className="font-medium mb-4">Items:</h4>
                <div className="space-y-3">
                  {order.items.map((item) => (
                    <div key={item.id} className="flex items-center space-x-4">
                      <Image
                        src={item.image || "/placeholder.svg"}
                        alt={item.title}
                        width={60}
                        height={60}
                        className="object-contain"
                      />

                      <div className="flex-1">
                        <p className="font-medium">{item.title}</p>
                        <p className="text-gray-600">
                          ${item.price.toFixed(2)} × {item.quantity}
                        </p>
                      </div>

                      <div className="text-right">
                        <p className="font-semibold">${(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
