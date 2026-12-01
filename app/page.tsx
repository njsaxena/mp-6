import { auth } from "@/auth";
import SignIn from "./components/SignIn";
import Profile from "./components/Profile";

export const instant = false;

export default async function Home() {
    const session = await auth();

    if (!session?.user) {
        return <SignIn />;
    }

    return <Profile user={session.user} />;
}

