import {
    SignedIn,
    SignedOut,
    SignInButton,
    SignUpButton,
    UserButton,
} from "@clerk/react-router";

export function Navbar() {
    return (
        <nav className="bg-gray-950 text-white p-4">
            <div className="container mx-auto flex items-center justify-between">
                <div className="container mx-auto flex items-center">
                    <h1 className="text-xl font-bold">D&D Companion App</h1>
                </div>
                <ul className="flex items-center space-x-6 flex-nowrap whitespace-nowrap">
                    <li>
                        <a href="/" className="hover:underline">
                            Home
                        </a>
                    </li>
                    <SignedOut>
                        <li>
                            <SignInButton>
                                <button className="h-10 px-4 hover:underline whitespace-nowrap cursor-pointer">
                                    Sign In
                                </button>
                            </SignInButton>
                        </li>
                        <li>
                            <SignUpButton>
                                <button className="h-10 px-4 hover:underline whitespace-nowrap cursor-pointer">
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