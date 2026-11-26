import { verifySession } from "@/lib/dal";
import { logout } from "./actions";

export default async function AccountPage() {
  const user = await verifySession();

  return (
    <main className="mx-auto my-12 w-full max-w-2xl rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      <h1 className="text-3xl font-bold text-slate-900">Account</h1>
      <p className="mt-4 break-words text-lg text-slate-700">
        {user.email} · role: {user.role}
      </p>
      <form action={logout} className="mt-6">
        <button className="rounded-xl border border-slate-300 px-5 py-2 font-semibold text-slate-700 hover:bg-slate-100">Log out</button>
      </form>
    </main>
  );
}
