import ProfileForm from "../_compoents/ProfileForm";
import { getUserData } from "@/lib/cookie";

export default async function UserProfilePage() {
  const user = await getUserData();

  return (
    <div className="mx-auto w-full max-w-4xl space-y-8 py-8">
      <div className="rounded-3xl border border-blue-100 bg-[radial-gradient(circle_at_top,_#eff6ff,_#ffffff_55%,_#e0f2fe_100%)] px-6 py-7 shadow-[0_22px_45px_-32px_rgba(30,64,175,0.5)] dark:border-slate-800 dark:bg-slate-900/90">
        <p className="text-xs uppercase tracking-[0.35em] text-blue-500">
          User profile
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
          Update your account
        </h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-300">
          Keep your details current so you can submit and track complaints.
        </p>
      </div>

      <div className="rounded-3xl border border-blue-100 bg-white p-6 shadow-[0_22px_45px_-32px_rgba(30,64,175,0.45)] dark:border-slate-800 dark:bg-slate-900/90">
        <ProfileForm
          user={{
            id: user?._id,
            firstName: user?.firstName,
            lastName: user?.lastName,
            email: user?.email,
            username: user?.username,
            role: user?.role,
          }}
        />
      </div>
    </div>
  );
}
