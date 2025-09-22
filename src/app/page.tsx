// app/card-grid/page.tsx
import Head from 'next/head';

const features = [
  { title: "Blazing Fast", description: "Optimized for speed and performance." },
  { title: "Responsive Design", description: "Looks great on any device, big or small." },
  { title: "Easy to Customize", description: "Tailor it to your needs with ease." },
  { title: "Modern Stack", description: "Built with the latest and greatest technologies." },
];

export default function CardGridPage() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-8">
      <Head>
        <title>Card Grid</title>
      </Head>

      <main className="max-w-5xl text-center mb-12">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">
          Features That Empower You
        </h1>
        <p className="text-xl text-gray-600">
          Explore the core capabilities that make our platform stand out.
        </p>
      </main>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
        {features.map((feature, index) => (
          <div
            key={index}
            className="bg-white rounded-lg shadow-xl p-6 flex flex-col items-center text-center transition-transform hover:scale-105 duration-300"
          >
            <h2 className="text-2xl font-semibold text-gray-800 mb-3">{feature.title}</h2>
            <p className="text-gray-600">{feature.description}</p>
          </div>
        ))}
      </section>
    </div>
  );
}