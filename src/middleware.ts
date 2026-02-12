export { auth as middleware } from "@/auth";

export const config = {
  matcher: ["/folders/:path*", "/settings/:path*", "/slideshow/:path*"],
};
