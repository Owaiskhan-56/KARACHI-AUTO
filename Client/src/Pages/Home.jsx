import { useEffect, useState } from "react";
import api from "../services/api";

const Home = () => {
  const [status, setStatus] = useState("Checking server...");

  useEffect(() => {
    api
      .get("/health")
      .then((res) => setStatus(`Server is ${res.data.status}`))
      .catch(() => setStatus("Server is not reachable"));
  }, []);

  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold text-primary">
        Welcome to Sindhi Dress Store
      </h1>
      <p className="mt-3 text-gray-600">
        Ajrak, Sindhi Topi, embroidered dresses and more.
      </p>
      <p className="mt-6 inline-block rounded bg-gold/20 px-4 py-2 text-sm">
        {status}
      </p>
    </div>
  );
};

export default Home;