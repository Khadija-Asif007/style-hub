// app/contact/page.tsx
export default function Contact() {
  return (
    <section className="space-y-6 text-center">
      <h2 className="text-4xl font-bold text-pink-600">Get in Touch</h2>
      <p className="text-gray-700 max-w-2xl mx-auto">
        Have questions or need styling advice? Our team is here to help. 
        Reach out to us via email or phone, and we’ll make sure your shopping 
        experience is smooth and delightful.
      </p>
      <img
        src="/contact.jpg"
        alt="StyleHub Support"
        className="rounded-2xl shadow-lg mx-auto"
      />
    </section>
  );
}
