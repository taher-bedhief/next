"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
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
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useToast } from "../ui/use-toast";
import { LuLoader } from "react-icons/lu";

const formSchema = z.object({
  code: z.string().min(1, "Confirmation code is required"),
});

export default function ConfirmForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email") || "";
  const { toast } = useToast();

  const [isLoading, setIsLoading] = useState(false);
  const [isResending, setIsResending] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { code: "" },
  });

  // ✅ CONFIRM ACCOUNT
  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/auth/confirm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          code: values.code,
        }),
      });

      const data = await res.json();
      setIsLoading(false);

      if (res.ok) {
        toast({
          title: "Account confirmed",
          description: data.message || "Your account has been confirmed successfully.",
          variant: "success",
        });
        router.replace("/login");
      } else {
        toast({
          title: "Error",
          description: data.error || "Failed to confirm account.",
          variant: "destructive",
        });
      }
    } catch {
      setIsLoading(false);
      toast({
        title: "Error",
        description: "Unexpected error, please try again.",
        variant: "destructive",
      });
    }
  };

  // 🔁 RESEND CONFIRMATION CODE
  const handleResendCode = async () => {
    if (!email) {
      toast({
        title: "Missing email",
        description: "Email address is required to resend the code.",
        variant: "destructive",
      });
      return;
    }

    setIsResending(true);
    try {
      const res = await fetch("/api/auth/resend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();
      setIsResending(false);

      if (res.ok) {
        toast({
          title: "Code sent",
          description: data.message || "A new confirmation code has been sent to your email.",
          variant: "success",
        });
      } else {
        toast({
          title: "Error",
          description: data.error || "Failed to resend confirmation code.",
          variant: "destructive",
        });
      }
    } catch {
      setIsResending(false);
      toast({
        title: "Error",
        description: "Unable to resend the code. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-3">
        <FormField
          control={form.control}
          name="code"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Confirmation Code</FormLabel>
              <FormControl>
                <Input
                  placeholder="Enter the code sent to your email"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" className="w-full mt-2" disabled={isLoading}>
          {isLoading ? (
            <span className="flex items-center gap-2">
              <LuLoader className="animate-spin" /> Please wait...
            </span>
          ) : (
            "Confirm Account"
          )}
        </Button>

        {/* 🔁 RESEND BUTTON */}
        <Button
          type="button"
          variant="outline"
          className="w-full"
          onClick={handleResendCode}
          disabled={isResending}
        >
          {isResending ? (
            <span className="flex items-center gap-2">
              <LuLoader className="animate-spin" /> Resending...
            </span>
          ) : (
            "Resend confirmation code"
          )}
        </Button>
      </form>
    </Form>
  );
}
