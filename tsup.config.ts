import { defineConfig } from "tsup";

export default defineConfig({
  minify: true,
  dts: true,
  format: ["cjs", "esm"],
  clean: true,
  sourcemap: true,
  outExtension({ format }) {
    return { js: format === "cjs" ? ".cjs" : ".js" };
  },
  entryPoints: ["src/index.ts"],
});
