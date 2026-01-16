/** @type {import('next').NextConfig} */
const config = {
  output: "standalone",
  swcMinify: true,
  images: {
    domains: [
      "lh3.googleusercontent.com",
      "ui-avatars.com",
      "auth.ech-ry.com",
      "cdn.ech-ry.com", 
      "s3.amazonaws.com" 
    ],
  },
};

module.exports = config;
