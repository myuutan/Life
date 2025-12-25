
import Weather from "@/components/weather";
import Link from "next/link";
import Image from "next/image";

export default function Home() {

  return (
        <>
    <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        {/*
        <div className = "top-4 left-4">
          <Image
            className=""
            src="/weather-app-icon.svg"
            alt="logo"
            width={128}
            height={128}
            priority
          />
        */}
        <Link
          href="/tasks"
          className="px-6 py-3 text-lg font-bold text-cyan-900 bg-orange-50 hover:bg-orange-100 rounded-lg shadow-md hover:shadow-lg border-2 border-cyan-900 transition-all duration-300 flex items-center gap-2"
        >
          <Image
            src="/tasks_image.svg"
            alt="Tasks"
            width={52}
            height={52}
            className="w-14 h-14"
          />
          Tasks
        </Link>


        <Weather />
      </main>
    </div>
        </>
  );
}
