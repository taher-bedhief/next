"use client";

import { useEffect, useState } from "react";
import { motion, Variants } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import OrderDetails from "@/components/profile/OrderDetails";
import { Order } from "@/types/order";

const itemAnimation: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { stiffness: 90 } },
  exit: { opacity: 0, x: "100%" },
};

const Orders = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const ordersPerPage = 5;

  const getToken = () => {
    if (typeof document === "undefined") return null;
    return document.cookie
      .split("; ")
      .find((row) => row.startsWith("id_token="))
      ?.split("=")[1];
  };

  const handleRefresh = () => {
    setPage(1);
    setHasMore(true);
  };

  // ✅ correction du useEffect : fonction interne
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        const token = getToken();
        if (!token) throw new Error("User not authenticated");

        const response = await fetch(
          `/api/orders?page=${page}&limit=${ordersPerPage}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        const data = await response.json();

        if (!response.ok) throw new Error(data.error || "Failed to fetch orders");

        if (page === 1) {
          setOrders(data.orders);
          if (data.orders.length > 0) setSelectedOrder(data.orders[0]);
        } else {
          setOrders((prev) => [...prev, ...data.orders]);
        }

        setHasMore(data.orders.length === ordersPerPage);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [page]); // ✅ plus de warning

  if (loading) {
    return <div className="container mx-auto px-4 py-8 text-center">Loading orders...</div>;
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8 text-center text-red-500">
        {error}
        <div className="mt-4">
          <button
            onClick={handleRefresh}
            className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (orders.length === 0) {
    return <div className="container mx-auto px-4 py-8 text-center">No orders found</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">My Orders</h1>
        <button
          onClick={handleRefresh}
          className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90"
        >
          Refresh
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          {orders.map((order) => (
            <motion.div
              key={order._id}
              variants={itemAnimation}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={() => setSelectedOrder(order)}
              className={`cursor-pointer ${
                selectedOrder?._id === order._id ? "ring-2 ring-primary" : ""
              }`}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Order #{order._id.slice(-6)}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col gap-2">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Status</span>
                      <span className="capitalize">{order.status}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Order Date</span>
                      <span>{new Date(order.createdAt).toLocaleDateString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Total</span>
                      <span>${order.total.toFixed(2)}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}

          {hasMore && (
            <button
              onClick={() => setPage((prev) => prev + 1)}
              className="w-full py-2 bg-secondary text-primary rounded-md hover:bg-secondary/90"
            >
              Load More Orders
            </button>
          )}
        </div>

        <div className="bg-secondary p-6 rounded-lg">
          {selectedOrder ? (
            <OrderDetails order={selectedOrder} />
          ) : (
            <div className="text-center text-muted-foreground">
              Select an order to view details
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Orders;
