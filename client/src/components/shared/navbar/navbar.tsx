import { getMe } from "@/services/auth/auth.server.service";
import { Suspense } from "react";
import { NavbarClient, NavbarUser } from "./navbar-client";
import NavbarSkeleton from "./navbar-skeletion";

async function NavbarContent() {
  let user: NavbarUser | null = null;

  try {
    const res = await getMe();

    if (res?.user) {
      user = {
        name: res.user.name,
        email: res.user.email,
      };
    }
  } catch {
    user = null;
  }

  return <NavbarClient user={user} />;
}

export function Navbar() {
  return (
    <Suspense fallback={<NavbarSkeleton />}>
      <NavbarContent />
    </Suspense>
  );
}