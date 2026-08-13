import { isDemoMode } from "@/lib/config";
import { LoginForm } from "@/components/LoginForm";

export default function LoginPage() {
  return (
    <div className="dev-bg-animated flex min-h-screen flex-col items-center justify-center px-6 py-16">
      <div className="mb-8 text-center">
        <span className="section-tag">auth</span>
        <h1 className="font-mono text-3xl font-bold">
          fire<span className="text-[#22c55e]">notes</span>
        </h1>
        <p className="mt-2 text-sm text-[#737373]">
          {isDemoMode ? "Demo mode — no setup required" : "Connected to Firebase"}
        </p>
      </div>
      <LoginForm />
    </div>
  );
}
