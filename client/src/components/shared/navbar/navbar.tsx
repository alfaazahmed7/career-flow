import { cache } from "react";
import { getMe } from "@/services/auth.server.service";
import { NavbarClient } from "./navbar-client";
import type { NavbarUser } from "./navbar-user.type";

const getNavbarUser = cache(async (): Promise<NavbarUser> => {
  try {
    const res = await getMe();

    if (!res?.user) return null;

    return {
      name: res.user.name,
      email: res.user.email,
    };
  } catch {
    return null;
  }
});

export function Navbar() {
  const userPromise = getNavbarUser();

  return <NavbarClient userPromise={userPromise} />;
}