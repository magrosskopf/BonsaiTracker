import { useRouter } from "next/router";
import { useEffect } from "react";
import { useAuth } from "@/components/AuthProvider";

export const AUTH_REQUIRED_REDIRECT = "/login";

export function useRequireAuth(): { status: "loading" | "authenticated" | "unauthenticated" } {
  const router = useRouter();
  const { status } = useAuth();

  useEffect(() => {
    if (status === "unauthenticated") {
      void router.replace(AUTH_REQUIRED_REDIRECT);
    }
  }, [router, status]);

  return { status };
}
