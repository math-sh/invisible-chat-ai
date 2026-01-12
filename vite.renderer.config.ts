import { defineConfig } from 'vite';

// Configuração simples do Vite para o renderer
// (sem @vitejs/plugin-react para evitar o problema de ESM no build do Forge)
export default defineConfig({
	server: {
		port: 5173,
	},
	build: {
		rollupOptions: {
			input: 'index.html',
		},
	},
});
