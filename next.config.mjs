/** @type {import('next').NextConfig} */
const nextConfig = {
  // the first version of the site had a separate About page
  async redirects() {
    return [{ source: "/about", destination: "/#about", permanent: true }];
  },
};

export default nextConfig;
