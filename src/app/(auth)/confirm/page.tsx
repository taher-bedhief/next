import Logo from "@/assets/Logo";
import ConfirmForm from "@/components/forms/ConfirmForm";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Confirm Account | EchRy",
  description: "Enter the confirmation code to confirm your EchRy account",
};

export default function ConfirmPage() {
  return (
    <div className="max-w-xl mx-auto pt-12 pb-20 px-default">
      <div className="flex text-center flex-col items-center">
        <Logo />
        <p className="my-3">
          Enter the confirmation code sent to your email to activate your account.
        </p>
      </div>

      <ConfirmForm />
    </div>
  );
}
