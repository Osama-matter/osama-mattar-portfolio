import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig(({ ssrBuild }) => {
  const isSsr = Boolean(ssrBuild) || process.argv.includes("--ssr");

  return {
    plugins: [react()],
    ssr: {
      noExternal: ["react-vertical-timeline-component", "react-tilt"],
    },
    build: isSsr
      ? {}
      : {
          rollupOptions: {
            output: {
              manualChunks: {
                "vendor-react": ["react", "react-dom", "react-router-dom"],
                "vendor-motion": ["framer-motion"],
                "vendor-three": [
                  "three",
                  "@react-three/fiber",
                  "@react-three/drei",
                  "maath",
                ],
              },
            },
          },
        },
  };
});
