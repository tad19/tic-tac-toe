import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen w-full bg-[url('/images/background.svg')] bg-cover bg-center bg-no-repeat">
      <h1 className="mt-10 text-center text-black text-4xl font-bold">TIC TAC TOE</h1>

      <div className="flex flex-col items-center">
        <Link href="/vs-player" className="mt-18 w-40 text-center px-6 py-3 bg-green-500 text-black rounded-lg">
          VS Player
        </Link>

        <Link href="/vs-computer" className="mt-18 w-40 text-center px-6 py-3 bg-red-500 text-black rounded-lg">
          VS Computer
        </Link>
      </div>
    </main>
  );
}
