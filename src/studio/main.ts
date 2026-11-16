import { createApp } from 'vue';
import '@/css/app.css';
import '@/css/controls.css';
import '@/css/studio.css';
import StudioApp from './StudioApp.vue';

void import('@/fractal.ts').then((f) => f.loadStars()).then(() => createApp(StudioApp).mount('#app'));
