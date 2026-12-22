import { fileURLToPath } from "node:url";

// Keep Turbopack inside this project, even if a parent folder has a lockfile.
const projectRoot = fileURLToPath(new URL(".", import.meta.url));

const nextConfig = {
  turbopack: { root: projectRoot },
};

export default nextConfig;
