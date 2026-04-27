import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    // يتجاهل أخطاء الـ TypeScript وقت الرفع
    ignoreBuildErrors: true,
  },
  eslint: {
    // يتجاهل أخطاء الـ ESLint (إذا كنت تستخدم نسخة تدعمه)
    ignoreDuringBuilds: true,
  }
};

export default nextConfig;