// src/app/profile/page.tsx
import ProfileForm from "@/components/forms/ProfileForm";
import { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Profile - EchRy",
  description:
    "Manage your EchRy profile. Update your info, avatar, and preferences easily.",
};

const ProfilePage = async () => {
  const cookieStore = cookies();
  const idToken = cookieStore.get("id_token")?.value;

  if (!idToken) {
    redirect("/login?redirect=/profile");
  }

  return (
    <section className="profile-page p-5 md:p-10">
      <ProfileForm />
    </section>
  );
};

export default ProfilePage;
