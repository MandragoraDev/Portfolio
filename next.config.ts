import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // El sitio pasó a ser de una sola página: los enlaces antiguos siguen funcionando.
  async redirects() {
    return ["proyectos", "sobre-mi", "contacto"].map((section) => ({
      source: `/${section}`,
      destination: `/#${section}`,
      permanent: false,
    }));
  },
};

export default nextConfig;
