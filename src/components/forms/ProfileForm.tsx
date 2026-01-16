"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "../ui/textarea";
import Image from "next/image";
import { IoMdCloudUpload } from "react-icons/io";
import { useState, useEffect } from "react";
import { useSessionContext } from "@/context/SessionContext"; // ✅ récupérer email depuis session

// ✅ Schéma sans email (il vient du token)
const formSchema = z.object({
  avatar: z.string(),
  name: z.string().min(2).max(50),
  bio: z.string().min(2).max(100),
  phone: z.string().min(6).max(20).optional(),
  street: z.string().optional(),
  city: z.string().optional(),
  country: z.string().optional(),
  zipCode: z.string().optional(),
});

const ProfileForm = () => {
  const { session } = useSessionContext(); // ✅ session contient email
  const [avatarUrl, setAvatarUrl] = useState("/icons/avatar.png");
  const [message, setMessage] = useState("");

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      avatar: avatarUrl,
      name: session?.user?.name || "",
      bio: "",
      phone: "",
      street: "",
      city: "",
      country: "",
      zipCode: "",
    },
  });

  // ✅ Charger le profil existant
  useEffect(() => {
    const fetchProfile = async () => {
      const res = await fetch("/api/profile/me");
      if (res.ok) {
        const data = await res.json();
        if (data.success) {
          form.reset({
            avatar: data.user.avatar || "/icons/avatar.png",
            name: data.user.name || "",
            bio: data.user.bio || "",
            phone: data.user.phone || "",
            street: data.user.address?.street || "",
            city: data.user.address?.city || "",
            country: data.user.address?.country || "",
            zipCode: data.user.address?.zipCode || "",
          });
          setAvatarUrl(data.user.avatar || "/icons/avatar.png");
        }
      }
    };
    fetchProfile();
  }, [form]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setAvatarUrl(url);
      form.setValue("avatar", url);
    }
  };

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    try {
      const res = await fetch("/api/profile/update", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values), // ✅ email n’est pas envoyé
      });

      if (res.ok) {
        setMessage("Profile updated successfully!");
      } else {
        const data = await res.json();
        setMessage(data.message || "Error updating profile");
      }
    } catch (err) {
      console.error(err);
      setMessage("Unexpected error");
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 max-w-lg mx-auto">
        {/* ✅ Avatar upload */}
        <div className="flex justify-center">
          <label htmlFor="avatar" className="cursor-pointer relative rounded-full overflow-hidden">
            <Image
              src={avatarUrl}
              alt="avatar"
              width={100}
              height={100}
              className="object-cover w-[100px] h-[100px]"
            />
            <div className="absolute inset-0 bg-black/50 flex justify-center items-center text-white opacity-0 hover:opacity-100 transition">
              <IoMdCloudUpload size={24} />
            </div>
          </label>
          <input type="file" id="avatar" className="hidden" onChange={handleImageUpload} />
        </div>

        {/* ✅ Email affiché en lecture seule */}
        <div>
          <FormLabel>Email</FormLabel>
          <Input value={session?.user?.email || ""} disabled />
        </div>

        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Full Name</FormLabel>
              <FormControl>
                <Input placeholder="Enter your name" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="bio"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Bio</FormLabel>
              <FormControl>
                <Textarea placeholder="Type your bio here" maxLength={100} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="phone"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Phone</FormLabel>
              <FormControl>
                <Input placeholder="Enter your phone number" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* ✅ Adresse physique */}
        <FormField
          control={form.control}
          name="street"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Street</FormLabel>
              <FormControl>
                <Input placeholder="Street address" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="city"
          render={({ field }) => (
            <FormItem>
              <FormLabel>City</FormLabel>
              <FormControl>
                <Input placeholder="City" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="country"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Country</FormLabel>
              <FormControl>
                <Input placeholder="Country" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="zipCode"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Zip Code</FormLabel>
              <FormControl>
                <Input placeholder="Zip Code" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {message && <p className="text-center text-green-600">{message}</p>}

        <div className="flex justify-end">
          <Button type="submit">Save Changes</Button>
        </div>
      </form>
    </Form>
  );
};

export default ProfileForm;
