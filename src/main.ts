import { ViteSSG } from 'vite-ssg/single-page';
import '@fontsource/jersey-10';
import '@fontsource/pixelify-sans/700.css';
import '@fontsource/vt323';
import './styles/tokens.css';
import './styles/base.css';
import App from './App.vue';

// Pré-renderiza a página inteira em HTML no build (bom para SEO e prévia de link).
export const createApp = ViteSSG(App);
