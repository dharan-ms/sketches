import { useCallback, useState } from 'react';
import Header from './components/Header.jsx';
import Canvas from './components/Canvas.jsx';
import Footer from './components/Footer.jsx';
import Holes from './components/Holes.jsx';
import Cursor from './components/Cursor.jsx';
import InfoOverlay from './components/InfoOverlay.jsx';

export default function App() {
  const [infoOpen, setInfoOpen] = useState(false);
  const open = useCallback(() => setInfoOpen(true), []);
  const close = useCallback(() => setInfoOpen(false), []);

  return (
    <>
      <div className="page" data-cursor="brush">
        <div className="sheet">
          <Holes />
          <div className="content">
            <Header onOpenInfo={open} />
            <Canvas />
            <Footer />
          </div>
        </div>
      </div>
      <InfoOverlay open={infoOpen} onClose={close} />
      <Cursor />
    </>
  );
}
