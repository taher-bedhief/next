"use client";

import { FcFacebook } from 'react-icons/fc'; 
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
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
import { LuLoader } from "react-icons/lu";
import { FcGoogle, FcFacebook } from "react-icons/fc";
import { useState } from "react";
import { useAuth } from "react-oidc-context";

const formSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

type LoginFormProps = {};

export function LoginForm({}: LoginFormProps) {
  const auth = useAuth();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsLoading(true);
    try {
      // Ici on utilise Cognito pour login avec username/password
      await auth.signinRedirect({
        extraQueryParams: {
          login_hint: values.email,
        },
      });
    } catch (error) {
      console.error(error);
      setIsLoading(false);
    }
  };

  const handleFederatedLogin = (provider: "Google" | "Facebook") => {
    setIsLoading(true);
    auth.signinRedirect({
      extraQueryParams: {
        identity_provider: provider,
      },
    });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-3">
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input type="email" placeholder="Enter your email" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <FormControl>
                <Input type="password" placeholder="Enter your password" {...field} />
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
            "Login"
          )}
        </Button>

        <Button
          type="button"
          variant="outline"
          className="w-full flex items-center gap-2"
          onClick={() => handleFederatedLogin("Google")}
        >
          <FcGoogle className="text-xl" />
          Login with Google
        </Button>

        <Button
          type="button"
          variant="outline"
          className="w-full flex items-center gap-2"
          onClick={() => handleFederatedLogin("Facebook")}
        >
          <FcFacebook className="text-xl" />
          Login with Facebook
        </Button>
      </form>
    </Form>
  );
}
