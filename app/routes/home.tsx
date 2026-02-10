import type { Route } from "./+types/home";
import { useAuth, useUser } from "@clerk/react-router";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "D&D Companion App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  const { isSignedIn, orgRole } = useAuth();
  const { user } = useUser();

  console.log("User:", user);

  return (
    <div className="container">
      <h1 className="text-4xl font-bold mb-4">Welcome to D&D Companion App!</h1>
      <p className="text-lg text-white/80">
        {isSignedIn ? `You are signed in: ${user?.username}` : "You are not signed in."}
        {orgRole && <span> Your organization role is: {orgRole}.</span>}
      </p>
    
    </div>
  );
}
