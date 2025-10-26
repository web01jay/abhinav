import HomeDSA from "@/components/homeDSA";

export default function Home() {
  
  return (
    <div className="min-h-screen bg-zinc-50 font-sans dark:bg-black">
      <main className="min-h-screen bg-white h-100 w-full dark:bg-black flex flex-col">
        <div className="text-center poiret-one-regular py-30 min-h-screen sm:min-h-0 flex flex-col justify-center items-center flex-grow">
          <h1 className="text-4xl">
            Hi there!
          </h1>
          <h2 className="text-6xl lg:text-8xl lexend-900">
            I'm Jay Panchal
          </h2>
          {/* <p className="poiret-one-regular text-center text-lg mt-4 font-bold">
            Making it simple for everyone
          </p> */}
        </div>
        <HomeDSA />
      </main>
    </div>
  );
}
