import mongoose, { Document, Schema } from "mongoose";

// ✅ Interface TypeScript pour typer ton modèle
export interface IUser extends Document {
  _id: string;
  name?: string;
  email: string; // vient de Cognito, unique
  role: "user" | "admin";
  avatar?: string; // URL de l’avatar
  bio?: string;
  phone?: string;
  address?: {
    street?: string;
    city?: string;
    state?: string;
    country?: string;
    zipCode?: string;
  };
  orders?: mongoose.Schema.Types.ObjectId[];
  createdAt: Date;
  updatedAt: Date;
}

// ✅ Schéma Mongoose
const userSchema = new Schema<IUser>(
  {
    name: { type: String },
    email: { type: String, required: true, unique: true, lowercase: true },
    role: { type: String, enum: ["user", "admin"], default: "user" },
    avatar: { type: String }, // stocke uniquement l’URL
    bio: { type: String },
    phone: { type: String },
    address: {
      street: { type: String },
      city: { type: String },
      state: { type: String },
      country: { type: String },
      zipCode: { type: String },
    },
    orders: [{ type: Schema.Types.ObjectId, ref: "Order" }],
  },
  { timestamps: true } 
);


export default mongoose.models.User || mongoose.model<IUser>("User", userSchema);
