"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { useAuth } from "@/lib/auth-context";

export function LoginForm() {
  const { user, loading, isDemo, signInWithGoogle, signInDemo } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) router.push("/app");
  }, [loading, user, router]);

  if (loading) {
    return (
      <div className="flex items-center justify-center gap-3 py-12 text-[#a3a3a3]">
        <Loader2 className="size-5 animate-spin text-[#22c55e]" />
        <span className="font-mono text-sm">checking session...</span>
      </div>
    );
  }

  if (user) return null;

  return (
    <div className="dev-card mx-auto w-full max-w-md p-8">
      <span className="section-tag">authentication</span>
      <h2 className="font-mono text-xl font-bold text-[#fafafa]">Sign in to FireNotes</h2>
      <p className="mt-2 text-sm leading-relaxed text-[#a3a3a3]">
        Notes are scoped to your account and stored in Cloud Firestore.
      </p>

      <div className="mt-6 space-y-3">
        <button onClick={signInWithGoogle} className="btn-outline w-full justify-center">
          <svg className="size-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27 3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10 5.35 0 9.25-3.67 9.25-9.09 0-1.15-.15-1.81-.15-1.81Z" />
          </svg>
          Continue with Google
        </button>

        {isDemo && (
          <>
            <div className="flex items-center gap-3 py-1">
              <span className="h-px flex-1 bg-[#262626]" />
              <span className="font-mono text-xs text-[#525252]">or</span>
              <span className="h-px flex-1 bg-[#262626]" />
            </div>
            <button onClick={signInDemo} className="btn-neon w-full justify-center">
              Continue in demo mode
            </button>
            <p className="font-mono text-[11px] leading-relaxed text-[#525252]">
              {"// No Firebase credentials detected. Demo mode stores notes locally in your browser."}
            </p>
          </>
        )}

        {!isDemo && (
          <p className="font-mono text-[11px] text-[#525252]">
            {"// Firebase project connected — notes persist in Cloud Firestore."}
          </p>
        )}
      </div>
    </div>
  );
}
