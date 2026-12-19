import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { viteSingleFile } from "vite-plugin-singlefile";

// singlefile: build natijasi bitta index.html bo'ladi (JS va CSS ichiga joylanadi)
export default defineConfig({ plugins: [react(), viteSingleFile()] });
