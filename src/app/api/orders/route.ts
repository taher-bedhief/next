import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Order from "@/lib/models/order";
import Cart from "@/lib/models/cart";
import Product from "@/lib/models/product";
import { requireAuth } from "@/lib/auth/utils";

interface OrderItemInput {
  productId: string;
  quantity: number;
  price: number;
}

// GET : récupérer les commandes de l’utilisateur
export async function GET(request: NextRequest) {
  try {
    const auth = await requireAuth(request);
    await dbConnect();

    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "5");
    const skip = (page - 1) * limit;

    const orders = await Order.find({ user: auth.userId })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate("items.product", "title price image originalId");

    return NextResponse.json({
      orders,
      page,
      limit,
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Internal Server Error" },
      { status: error.message === "Authentication required" ? 401 : 500 }
    );
  }
}

// POST : créer une nouvelle commande
export async function POST(request: NextRequest) {
  try {
    const auth = await requireAuth(request);
    await dbConnect();

    const body = await request.json();
    const { shippingAddress, billingAddress, paymentMethod, items, total } = body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: "Invalid order items" }, { status: 400 });
    }

    if (!shippingAddress) {
      return NextResponse.json({ error: "Shipping address is required" }, { status: 400 });
    }

    if (!billingAddress) {
      return NextResponse.json({ error: "Billing address is required" }, { status: 400 });
    }

    if (!paymentMethod) {
      return NextResponse.json({ error: "Payment method is required" }, { status: 400 });
    }

    const order = await Order.create({
      user: auth.userId,
      items: items.map((item: OrderItemInput) => ({
        product: item.productId,
        quantity: item.quantity,
        price: item.price,
      })),
      total,
      shippingAddress: {
        fullName: shippingAddress.fullName,
        address: shippingAddress.address || shippingAddress.street,
        city: shippingAddress.city,
        postalCode: shippingAddress.postalCode || shippingAddress.zip,
        country: shippingAddress.country,
      },
      billingAddress: {
        fullName: billingAddress.fullName,
        address: billingAddress.address || billingAddress.street,
        city: billingAddress.city,
        postalCode: billingAddress.postalCode || billingAddress.zip,
        country: billingAddress.country,
      },
      paymentMethod,
      status: "pending",
      paymentStatus: "pending",
    });

    // Supprimer le panier
    await Cart.findOneAndDelete({ user: auth.userId });

    // Peupler les produits
    await order.populate("items.product", "title price image originalId");

    return NextResponse.json({
      message: "Order created successfully",
      order,
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Internal Server Error" },
      { status: error.message === "Authentication required" ? 401 : 500 }
    );
  }
}
