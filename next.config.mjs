/** @type {import('next').NextConfig} */
const nextConfig = {
  // Genera un sitio estático (carpeta /out) que se puede subir a cualquier hosting.
  output: "export",
  images: { unoptimized: true },
};
export default nextConfig;
