import { getServerSession } from "next-auth/next";
import { authOptions } from "../api/auth/[...nextauth]/route";
import dynamic from "next/dynamic";

const DashboardChart = dynamic(() => import("../../../components/DashboardChart"), {
  ssr: false,
});

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    return (
      <div className="p-8">
        <h1 className="text-xl font-bold">Access Denied</h1>
        <p>You must be signed in to view this page.</p>
      </div>
    );
  }

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <p className="mt-2">Welcome, {session.user.name}!</p>
      <p className="mt-1 text-gray-500">Role: {session.user.role}</p>
      <div className="mt-6">
        <DashboardChart />
      </div>
    </div>
  );
}
