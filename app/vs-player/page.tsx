import Link from 'next/link';

export default function VsPlayer() {

    return(
        <main className="min-h-screen w-full bg-[url('/images/background.svg')] bg-cover bg-center bg-no-repeat">
            <div className="flex flex-col items-center gap-4 mt-3">
                <h1 className="w-52 text-4xl border-4 border-black text-black text-center py-2">
                    VS Player
                </h1>

                <div className="grid grid-cols-3 color-black gap-2">
                    
                </div>    
            </div>

            <div className="flex justify-end pr-6 mt-4">
                <Link href="/" className="ml-270 px-6 py-3 text-red-600 border-2 border-black">
                    Return Home
                </Link>
            </div>

        </main>
    )
}