// app/about/page.tsx
export default function About() {
  return (
    <section className="space-y-6 text-center">
      <h2 className="text-4xl font-bold text-pink-600">About StyleHub</h2>
      <p className="text-gray-700 max-w-2xl mx-auto">
        At StyleHub, we believe fashion is more than clothing — it’s a lifestyle. 
        Our mission is to make trendsetting fashion accessible to everyone. 
        We carefully curate our collections to ensure quality, comfort, and elegance in every piece.
      </p>
      <img
        src="/about.jpg"
        alt="About StyleHub"
        className="rounded-2xl shadow-lg mx-auto"
      />
    </section>
  );
}
