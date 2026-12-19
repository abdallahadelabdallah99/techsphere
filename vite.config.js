
import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';

export default defineConfig({
    build: {
        rollupOptions: {
            input: {
                main: fileURLToPath(
                    new URL('./index.html', import.meta.url)
                ),
                comparison: fileURLToPath(
                    new URL('./comparison.html', import.meta.url)
                ),
                product: fileURLToPath(
                    new URL('./product.html', import.meta.url)
                )
            }
        }
    }
});
