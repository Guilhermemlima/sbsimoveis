import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // O plano do Vercel tem cota de transformacoes e, ao estourar, o
    // /_next/image passa a responder 402 e TODA foto some do site. As fotos
    // ja sobem reduzidas (ver src/lib/image-compress.ts), entao servimos o
    // arquivo do Supabase direto.
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.supabase.co',
        pathname: '/storage/v1/object/public/**',
      },
    ],
  },
};

export default nextConfig;
