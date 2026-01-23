"use client";

import React from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { LogOut, User } from "lucide-react";
import { signOut } from "next-auth/react";

import { cn } from "@/lib/utils";
import { useCurrentUser } from "../hooks/use-current-user";

const UserButton = () => {
  const user = useCurrentUser();

  if (!user) return null; // safety: don't render if not logged in

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className={cn("relative rounded-full focus:outline-none")}>
          <Avatar>
            <AvatarImage
              src={user.image ?? ""}
              alt={user.name ?? "User avatar"}
            />
            <AvatarFallback className="bg-red-500">
              <User className="h-4 w-4 text-white" />
            </AvatarFallback>
          </Avatar>
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuItem className="cursor-default">
          <span className="text-sm text-muted-foreground">
            {user.email}
          </span>
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        <DropdownMenuItem
          onSelect={() => signOut({  callbackUrl: "/auth/sign-in"})}
          className="cursor-pointer"
        >
          <LogOut className="h-4 w-4 mr-2" />
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default UserButton;
