import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 페이지 이미지는 하루 동안 캐시한다. (파일 이름이 같은 채로 다시 변환할 수 있어서 영구 캐시는 하지 않는다)
  async headers() {
    return [
      {
        source: "/:group(home|projects)/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
    ];
  },
};

export default nextConfig;
