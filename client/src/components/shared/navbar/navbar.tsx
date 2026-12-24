import { getMe } from "@/services/auth.server.service";
import { NavbarClient, NavbarUser } from "./navbar-client";

export async function Navbar() {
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