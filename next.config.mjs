/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    serverComponentsExternalPackages: ["sequelize", "pg", "pg-hstore"]
  }
};

export default nextConfig;
