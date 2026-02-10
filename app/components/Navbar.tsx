import {
    SignedIn,
    SignedOut,
    SignInButton,
    SignUpButton,
    UserButton,
} from "@clerk/clerk-react";

export function Navbar() {
    return (
        <nav className="bg-gray-900 text-white p-4">
            <div className="container mx-auto flex items-center justify-between">
                <div className="container mx-auto flex items-center">
                    <h1 className="text-xl font-bold">D&D Companion App</h1>
                </div>
                <ul className="flex items-center space-x-4">
                    <li>
                        <a href="/" className="hover:underline">
                            Home
                        </a>
                    </li>

                    <SignedOut>
                        <li>
                            <SignInButton>
                                <button className="bg-transparent border border-white text-white rounded-full font-medium text-sm h-10 px-4 hover:bg-white/10">
                                    Sign In
                                </button>
                            </SignInButton>
                        </li>
                        <li>
                            <SignUpButton>
                                <button className="bg-[#6c47ff] text-white rounded-full font-medium text-sm h-10 px-4 cursor-pointer">
                                    Sign Up
                                </button>
                            </SignUpButton>
                        </li>
                    </SignedOut>

                    <SignedIn>
                        <li>
                            <UserButton />
                        </li>
                    </SignedIn>
                </ul>
            </div>
        </nav>
    );
}