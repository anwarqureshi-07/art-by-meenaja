import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-4">
      <h2 className="text-4xl font-serif mb-4">A Blank Canvas</h2>
      <p className="text-gray-400 mb-8 max-w-md">
        The page or artwork you are looking for does not exist in this gallery. 
        Perhaps it&apos;s a painting waiting to be discovered.
      </p>
      <Link href="/">
        <Button>Return Home</Button>
      </Link>
    </div>
  );
}
