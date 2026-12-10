import { readFileSync } from "node:fs";

const redirectsData = JSON.parse(
  readFileSync(new URL("./content/data/redirects.json", import.meta.url), "utf8"),
);

const allowIndexing = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";
const intlHost = "(www\\.)?stevechuaintl\\.com";

function clean(rule) {
  return {
    source: rule.source,
    destination: rule.destination,
    permanent: Boolean(rule.permanent),
  };
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    const sameDomain = redirectsData["stevechua.net_same_domain"].map(clean);
    const intl = redirectsData["stevechuaintl.com_to_stevechua.net"].rules.map((rule) => ({
      ...clean(rule),
      has: [{ type: "host", value: intlHost }],
    }));
    return [...sameDomain, ...intl];
  },
  async headers() {
    if (allowIndexing) return [];
    return [
      {
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "storage.buzzsprout.com" },
      { protocol: "https", hostname: "www.buzzsprout.com" },
    ],
  },
};

export default nextConfig;
