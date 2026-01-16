import Head from "next/head";
import Logo from "@/assets/Logo";
import SignupForm from "@/components/forms/SignupForm";
import Link from "next/link";

const RegisterPage = () => {
  return (
    <>
      <Head>
        <title>Create EchRy Account</title>
        <meta name="description" content="Create your EchRy account to start shopping." />
      </Head>

      <div className="max-w-xl mx-auto pt-12 pb-20 px-default">
        <h1 className="sr-only">Create EchRy Account</h1>

        <div className="flex text-center flex-col items-center">
          <Logo />
          <p className="my-3">
            By creating an account, you agree to our{" "}
            <Link href="/" className="text-primary hover:underline">
              terms & policy
            </Link>
          </p>
        </div>

        <SignupForm />

        <div className="flex-1 h-0.5 bg-muted my-6"></div>
        <p className="text-center">
          Already have an account?{" "}
          <Link href="/login" className="text-primary hover:underline">
            Login
          </Link>
        </p>
      </div>
    </>
  );
};

export default RegisterPage;
