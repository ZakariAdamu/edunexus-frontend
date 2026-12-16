const authImageRemotePatterns = [
  process.env.NEXT_PUBLIC_AUTH_LOGIN_IMAGE_URL,
  process.env.NEXT_PUBLIC_AUTH_REGISTER_IMAGE_URL,
].flatMap((imageUrl) => {
  if (!imageUrl) return [];

  const { protocol, hostname, port, pathname, search } = new URL(imageUrl);
  return [
    {
      protocol: protocol.slice(0, -1),
      hostname,
      port,
      pathname,
      search,
    },
  ];
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: authImageRemotePatterns,
  },
  reactCompiler: true,
  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },
};

export default nextConfig;
