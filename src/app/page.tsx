// app/page.tsx
export default function Home() {
  return (
    <section className="text-center space-y-6">
      <h2 className="text-5xl font-extrabold text-pink-600">Welcome to StyleHub</h2>
      <p className="text-lg max-w-2xl mx-auto text-gray-600">
        Discover the latest trends in fashion at StyleHub. From chic outfits to everyday 
        essentials, we bring you stylish collections that define your personality.
      </p>
      <img
        src="/home.jpg"
        alt="Fashion Banner"
        className="rounded-2xl shadow-xl mx-auto mt-6"
      />
    </section>
  );
}
