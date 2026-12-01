import { Link } from "react-router-dom";

const Home = () => {
  return (
    <section className="rounded-2xl bg-slate-900 px-8 py-16 text-center md:py-24">
      <h1 className="text-4xl font-bold tracking-tight text-white md:text-5xl">
        Your next car or bike, ready to ride.
      </h1>
      <p className="mx-auto mt-4 max-w-xl text-slate-300">
        Suzuki Alto, Toyota Corolla, Honda Civic, Honda CG 125, Yamaha YBR and
        more.
      </p>
      <Link
        to="/products"
        className="mt-8 inline-block rounded-lg bg-red-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-red-500"
      >
        Browse products
      </Link>
    </section>
  );
};

export default Home;