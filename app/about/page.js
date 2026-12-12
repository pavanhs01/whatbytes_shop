import Link from 'next/link';

export const metadata = { title: 'About us · Whatbytes Shop' };

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="text-3xl font-bold text-brand-dark">About Whatbytes Shop</h1>
      <div className="mt-6 space-y-4 leading-relaxed text-slate-700">
        <p>
          Whatbytes Shop is a small demonstration store built with Next.js, React and Tailwind CSS. It shows a complete
          shopping flow: browsing a catalogue, filtering and sorting it, managing a cart and placing an order.
        </p>
        <p>
          Everything runs in the browser. Products are stored in the project, and your cart is saved on this device, so
          nothing is sent to a server.
        </p>
      </div>
      <Link href="/" className="mt-8 inline-block text-sm font-medium text-brand hover:underline">
        Browse products
      </Link>
    </div>
  );
}
