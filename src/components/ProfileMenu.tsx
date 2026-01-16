
"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Image from "next/image";
import Link from "next/link";
import { Dispatch, SetStateAction } from "react";
import { IoLogOut } from "react-icons/io5";

type ProfileMenuProps = {
  setIsOpen: Dispatch<SetStateAction<boolean>>;
};

export function ProfileMenu({ setIsOpen }: ProfileMenuProps) {
  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    window.location.href = "/"; // redirection immédiate
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Image src={"/icons/avatar.png"} width={35} height={35} alt="profile" className="rounded-full cursor-pointer" />
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end">
        <ul>
          <li>
            <Link href="/profile">
              <DropdownMenuItem>Profile</DropdownMenuItem>
            </Link>
          </li>
          <li>
            <DropdownMenuItem onClick={handleLogout}>
              Logout
            </DropdownMenuItem>
          </li>
        </ul>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
