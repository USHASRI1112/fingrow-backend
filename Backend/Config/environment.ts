import { resolve } from "node:path";
import { loadEnvFile } from "node:process";

const backendDirectory = resolve(__dirname, "../..");

for (const path of [resolve(backendDirectory, ".env"), resolve(backendDirectory, "../.env")]) {
    try {
        loadEnvFile(path);
    } catch (error) {
        if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
    }
}
