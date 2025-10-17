import Logo from "@/assets/Logo";
import { LoginForm } from "@/components/forms/LoginForm";
import Link from "next/link";

const redirectToCognito = (provider: "Google" | "Facebook") => {
  const domain = "https://echry.auth.eu-west-3.amazoncognito.com"; // your Cognito domain
  const clientId = "59mtaokatu9i8d3smkuec4m8ij"; // your App Client ID
  const redirectUri = "https://www.ech-ry.com"; // must match Cognito settings

  const url = `${domain}/oauth2/authorize?identity_provider=${provider}&redirect_uri=${encodeURIComponent(
    redirectUri
  )}&response_type=CODE&client_id=${clientId}&scope=email+openid+profile`;

  window.location.href = url;
};

const LoginPage = () => {
  return (
    <div className="max-w-xl px-default mx-auto pt-12 pb-20">
      <div className="flex text-center flex-col items-center">
        <Logo />
        <p className="my-3">Login with your email & password</p>
      </div>

      <LoginForm />

      <div className="flex-1 h-0.5 bg-muted my-6"></div>

      <div className="text-center">
        <p>
          Don&apos;t have an account?{" "}
          <Link href="/register" className="text-primary hover:underline">
            Register
          </Link>
        </p>
      </div>

      <div className="mt-8 flex flex-col gap-4">
        <button
          onClick={() => redirectToCognito("Google")}
          className="bg-red-500 text-white py-2 px-4 rounded hover:bg-red-600"
        >
          Sign in with Google
        </button>
        <button
          onClick={() => redirectToCognito("Facebook")}
          className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700"
        >
          Sign in with Facebook
        </button>
      </div>
    </div>
  );
};

export default LoginPage;
