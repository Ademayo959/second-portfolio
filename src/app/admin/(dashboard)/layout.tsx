import Image from "next/image";
import Link from "next/link";
import { FaArrowUpRightFromSquare, FaPlus } from "react-icons/fa6";
import { profile } from "@/data/portfolio";
import { logout } from "../actions";

export default function DashboardLayout({ children }: LayoutProps<"/admin">) {
  return (
    <>
      <header className="sticky top-0 z-30 border-b border-black/[0.05] bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex h-[72px] max-w-[1100px] items-center justify-between px-6 max-sm:px-4">
          <Link href="/admin" className="flex items-center gap-2.5">
            <Image src={profile.logo} alt="" width={32} height={32} className="rounded-lg" />
            <span className="text-lg font-bold tracking-[-0.03em]">Blog Admin</span>
          </Link>
          <nav className="flex items-center gap-2">
            <a
              href="/blog"
              target="_blank"
              className="flex h-10 items-center gap-2 rounded-full px-4 text-sm text-[#55555d] hover:bg-pill max-sm:hidden"
            >
              View blog <FaArrowUpRightFromSquare size={11} />
            </a>
            <Link
              href="/admin/new"
              className="flex h-10 items-center gap-2 rounded-full bg-night px-4 text-sm font-medium text-white"
            >
              <FaPlus size={11} /> New post
            </Link>
            <form action={logout}>
              <button type="submit" className="h-10 rounded-full bg-pill px-4 text-sm text-ink hover:bg-[#ededed]">
                Sign out
              </button>
            </form>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-[1100px] px-6 py-10 max-sm:px-4 max-sm:py-6">{children}</main>
    </>
  );
}
