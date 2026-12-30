import Image from "next/image";
import { profile } from "@/data/portfolio";
import LoginForm from "@/components/admin/LoginForm";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-5">
      <div className="w-full max-w-[400px] rounded-[32px] bg-white p-10 shadow-[0_10px_40px_rgba(16,24,40,0.06)] max-sm:p-7">
        <Image src={profile.logo} alt="" width={44} height={44} className="rounded-xl" />
        <h1 className="mt-6 text-[28px] font-bold tracking-[-0.03em] text-ink">Admin</h1>
        <p className="mt-1.5 text-[15px] text-muted">Enter your password to manage the blog.</p>
        <LoginForm />
      </div>
    </main>
  );
}
