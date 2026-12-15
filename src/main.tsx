import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import NovedadesContables from './NovedadesContables.tsx';
import './index.css';

const pathname = window.location.pathname;
const normalizedPathname = pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
const isNovedadesRoute = normalizedPathname === '/novedades-contables';

createRoot(document.getElementById('root')!).render(
  isNovedadesRoute ? <NovedadesContables /> : <App />,
);
