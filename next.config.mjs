/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.supabase.co",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          // Empêche le site d'être affiché dans une <iframe> sur un autre
          // domaine (protection contre le clickjacking).
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          // Empêche le navigateur de deviner le type d'un fichier autrement
          // que par son en-tête Content-Type déclaré.
          { key: "X-Content-Type-Options", value: "nosniff" },
          // Limite les informations envoyées aux sites externes via le
          // referrer lors d'un clic sur un lien sortant.
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          // Désactive l'accès caméra/micro/géolocalisation, inutiles ici.
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;