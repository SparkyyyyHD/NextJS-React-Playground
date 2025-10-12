import Link from "next/link";
import Dropdown from "./dropdown";

export default function NavBar() {
    return (
        <nav className="bg-gray-800 p-4">
            <div className="container mx-auto">
                <div className="flex items-center justify-between">
                    <h1 className="text-white text-2xl font-bold">Quote App</h1>
                    <div className="flex items-center justify-center gap-10">
                        <Link href="/" className="text-white">Home</Link>
                        <Link href="/quotes" className="text-white">Random</Link>
                        <Dropdown label="Category" options={["Happiness", "Humor", "Inspirational", "Life", "Love", "Philosophy"]} color="white" backgroundColor="gray-800" />
                    </div>
                </div>
            </div>
        </nav>
    )
}