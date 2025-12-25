import Image from "next/image";
import TaskList from "@/components/taskList";
import InputTask from "@/components/inputTask";
import Link from "next/link";

export default function Home() {

  return (
    <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        <Link
          href="/"
          className="px-6 py-3 text-lg font-bold text-cyan-900 bg-orange-50 hover:bg-orange-100 rounded-lg shadow-md hover:shadow-lg border-2 border-cyan-900 transition-all duration-300 flex items-center gap-2"
        >
          ↩︎ Return
        </Link> 
        <InputTask />
        <TaskList /> 
      </main>

    </div>
  );
}
