import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "D&D Companion App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  return (
    <div className="container">
      <h1 className="text-4xl font-bold mb-4">Welcome to D&D Companion App!</h1>
      <p className="text-lg text-white/80">
        This is a simple application built with React Router and TypeScript.
      </p>
    </div>
  );
}
