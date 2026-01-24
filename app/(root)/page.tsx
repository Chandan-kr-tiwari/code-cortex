import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
    return (
        <div className="flex flex-col items-center justify-center px-4 w-full">
            <div className="flex flex-col justify-center items-center space-y-3 max-w-4xl">
                <Image 
                    src="/hero.jpg" 
                    alt="Hero-Section" 
                    height={150}  
                    width={150}
                    className="rounded-lg"
                />
                
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-center bg-clip-text text-transparent bg-gradient-to-r from-rose-500 via-red-500 to-pink-500 dark:from-rose-400 dark:via-red-400 dark:to-pink-400 tracking-tight leading-tight">
                    Vibe Code With Intelligence
                </h1>
                
                <p className="text-xs sm:text-sm text-center text-gray-600 dark:text-gray-400 max-w-2xl px-4 leading-relaxed">
                    VibeCode Editor is a powerful and intelligent code editor that enhances
                    your coding experience with advanced features and seamless integration.
                </p>
                
                <Link href="/dashboard">
                    <Button variant="brand" size="lg" className="mt-1">
                        Get Started
                        <ArrowUpRight className="w-3.5 h-3.5 ml-2" />
                    </Button>
                </Link>
            </div>
        </div>
    );
}
