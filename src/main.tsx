import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import Contacto from './Contacto.tsx';
import NovedadesContables from './NovedadesContables.tsx';
import LocalSeoPage from './LocalSeoPage.tsx';
import WhatsAppWidget from './components/WhatsAppWidget.tsx';
import './index.css';

const pathname = window.location.pathname.replace(/\/$/, '') || '/';
const localPages: Record<string, 'lujan' | 'mendoza' | 'las-heras'> = {
  '/contadores-lujan': 'lujan',
  '/estudio-contable-mendoza': 'mendoza',
  '/servicios-contables-lasheras': 'las-heras',
};

const publicPage = pathname === '/novedades-contables'
  ? <NovedadesContables />
  : localPages[pathname]
    ? <LocalSeoPage page={localPages[pathname]} />
    : <App />;

createRoot(document.getElementById('root')!).render(
  pathname === '/contacto'
    ? <Contacto />
    : <>
        <WhatsAppWidget />
        {publicPage}
      </>,
);
