import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-amber-50 flex flex-col items-center justify-center p-6">
      <h1 className="text-4xl font-extrabold text-amber-900 mb-6">
        Welcome to Coffee Haven ☕
      </h1>

      <Image
        src="/qqq.jfif" // Add coffee.jpg inside /public
        alt="Coffee Shop"
        width={500}
        height={350}
        className="rounded-xl shadow-lg mb-6"
        priority
      />

      <p className="text-lg text-amber-800 max-w-xl text-center">
        Freshly brewed coffee, cozy atmosphere, and a perfect spot for your
        everyday breaks. Come taste happiness in every cup.
      </p>

      <button className="mt-6 bg-amber-900 text-white px-6 py-2 rounded-lg hover:bg-amber-700 transition">
        Order Now
      </button>
    </div>
  );
}
