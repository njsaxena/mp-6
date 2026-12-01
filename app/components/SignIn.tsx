import { signIn } from "@/auth";

export default function SignIn() {
    return (
        <main className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-sm border p-8">
                <h1 className="text-2xl font-bold text-gray-900 text-center">
                    Profile
                </h1>

                <p className="text-gray-500 mt-2 mb-8 text-center">
                    Sign in to view your Google account information.
                </p>

                <form
                    action={async () => {
                        "use server";
                        await signIn("google");
                    }}
                >
                    <button className="w-full bg-gray-900 text-white py-3 rounded-lg hover:bg-gray-700">
                        Sign in with Google
                    </button>
                </form>
            </div>
        </main>
    );
}
