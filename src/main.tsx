import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import NovedadesContables from './NovedadesContables.tsx';
import './index.css';

const isNovedadesRoute = window.location.pathname.replace(/\\/$/, '') === '/novedades-contables';

createRoot(document.getElementById('root')!).render(
  isNovedadesRoute ? <NovedadesContables /> : <App />,
);
