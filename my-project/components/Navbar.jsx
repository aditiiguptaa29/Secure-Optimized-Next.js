"use client";
import { signIn, signOut, useSession } from "next-auth/react";
import Link from "next/link";

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <nav className="p-4 bg-gray-100 flex justify-between items-center">
      <Link href="/" className="font-bold text-lg">DashboardApp</Link>
      <div>
        <Link href="/about" className="mr-4">About</Link>
        {session ? (
          <>
            <Link href="/dashboard" className="mr-4">Dashboard</Link>
            <button
              className="px-3 py-1 bg-red-500 text-white rounded"
              onClick={() => signOut()}
            >
              Sign Out
            </button>
          </>
        ) : (
          <button
            className="px-3 py-1 bg-blue-500 text-white rounded"
            onClick={() => signIn()}
          >
            Sign In
          </button>
        )}
      </div>
    </nav>
  );
}
