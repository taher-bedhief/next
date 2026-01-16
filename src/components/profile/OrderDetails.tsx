"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Order } from "@/types/order";
import Image from "next/image";

const itemAnimation = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

type OrderDetailsProps = {
  order: Order;
  onOrderCancelled?: (orderId: string) => void; // callback pour mettre à jour la liste
};

const OrderDetails = ({ order, onOrderCancelled }: OrderDetailsProps) => {
  const [imageError, setImageError] = useState<Record<string, boolean>>({});
  const [loadingCancel, setLoadingCancel] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "delivered":
        return "bg-green-200 text-green-600";
      case "processing":
        return "bg-yellow-200 text-yellow-600";
      case "pending":
        return "bg-orange-200 text-orange-600";
      case "cancelled":
        return "bg-red-200 text-red-600";
      default:
        return "bg-gray-200 text-gray-600";
    }
  };

  const handleCancelOrder = async () => {
    if (!confirm("Are you sure you want to cancel this order?")) return;

    setLoadingCancel(true);

    try {
      const token = document.cookie
        .split("; ")
        .find((row) => row.startsWith("id_token="))
        ?.split("=")[1];

      if (!token) throw new Error("User not authenticated");

      const res = await fetch(`/api/orders/${order._id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to cancel order");

      alert("Order cancelled successfully");

      // callback pour mettre à jour la liste des commandes
      onOrderCancelled?.(order._id);
    } catch (err: any) {
      alert(err.message || "Failed to cancel order");
    } finally {
      setLoadingCancel(false);
    }
  };

  return (
    <motion.div
      variants={itemAnimation}
      key={order._id}
      className="order-details mt-10"
    >
      <div className="flex justify-between items-center mb-4">
        <h1 className="font-medium text-lg md:text-2xl">
          Order #{order._id.slice(-6)}
        </h1>
        {order.status === "pending" && (
          <button
            onClick={handleCancelOrder}
            disabled={loadingCancel}
            className="px-3 py-1 bg-red-500 text-white rounded-md hover:bg-red-600 disabled:opacity-50"
          >
            {loadingCancel ? "Cancelling..." : "Cancel Order"}
          </button>
        )}
      </div>

      <div className="bg-accent my-4 rounded-lg p-4">
        <div className="flex flex-wrap justify-between gap-4">
          <div>
            <span className={`${getStatusColor(order.status)} rounded-lg py-1 px-2 text-sm capitalize`}>
              {order.status}
            </span>
          </div>
          <div>
            <strong>Payment Method: </strong>
            <span className="bg-green-200 text-green-600 rounded-lg py-1 px-2 text-sm">
              {order.paymentMethod}
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row border-b-2">
        <div className="basis-1/2 p-4">
          <h4 className="font-medium">Shipping Address</h4>
          <p className="text-muted-foreground mt-2">
            {order.shippingAddress.fullName}<br />
            {order.shippingAddress.address}<br />
            {order.shippingAddress.city}, {order.shippingAddress.postalCode}<br />
            {order.shippingAddress.country}
          </p>
        </div>

        <div className="basis-1/2 p-4 border-l">
          <h4 className="font-medium">Order Summary</h4>
          <div className="mt-2 space-y-2">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Items ({order.items.length})</span>
              <span>${order.items.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Shipping</span>
              <span>$0.00</span>
            </div>
            <div className="flex justify-between border-t pt-2">
              <span className="font-medium">Total</span>
              <span className="font-medium">${order.total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 p-4">
        <h4 className="font-medium mb-4">Order Items</h4>
        <div className="space-y-4">
          {order.items.map((item) => (
            <motion.div
              key={item.product?._id || item._id}
              variants={itemAnimation}
              className="flex items-center gap-4 p-3 bg-accent rounded-lg"
            >
              <div className="h-16 w-16 flex-shrink-0 relative">
                <Image
                  src={item.product?.image || "/placeholder.jpg"}
                  alt={item.product?.title || "Product"}
                  width={80}
                  height={80}
                  className="rounded-lg object-cover"
                  onError={() => setImageError(prev => ({ ...prev, [item.product?._id]: true }))}
                />
              </div>
              <div className="flex-grow">
                <h5 className="font-medium">{item.product?.title || "Product Unavailable"}</h5>
                <p className="text-sm text-muted-foreground">
                  ${(item.price || 0).toFixed(2)} x {item.quantity}
                </p>
              </div>
              <div className="text-right font-medium">
                ${(item.price * item.quantity).toFixed(2)}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default OrderDetails;
