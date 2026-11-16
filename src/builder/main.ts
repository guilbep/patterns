import { createApp } from 'vue';
import '@/css/app.css';
import '@/css/controls.css';
import '@/css/builder.css';
import BuilderApp from './BuilderApp.vue';

void import('@/fractal.ts').then((f) => f.loadStars()).then(() => createApp(BuilderApp).mount('#app'));
