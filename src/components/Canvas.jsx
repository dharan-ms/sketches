import Pic from './Pic.jsx';
import Sketch from './Sketch.jsx';

import gridDesktop from '../assets/svg/grid-desktop.svg';
import gridTablet from '../assets/svg/grid-tablet.svg';
import gridPhone from '../assets/svg/grid-phone.svg';
import ampersand from '../assets/svg/ampersand.svg';
import flower from '../assets/svg/flower.svg';
import pastille from '../assets/svg/pastille.svg';
import glyphBox from '../assets/svg/glyph-box.svg';
import opentypeBox from '../assets/svg/opentype-box.svg';

import tra from '../assets/img/tra.png';
import giudizio from '../assets/img/giudizio.png';
import planet from '../assets/img/planet.png';
import flyerDeco from '../assets/img/flyer-deco.png';
import casual from '../assets/img/casual.png';
import stoneCarving from '../assets/img/stone-carving.png';
import cardColors from '../assets/img/card-colors.png';
import competizione from '../assets/img/competizione.png';
import riots from '../assets/img/riots.png';
import apparenze from '../assets/img/apparenze.png';
import lapide from '../assets/img/lapide.png';
import glyphset from '../assets/img/glyphset.png';
import template from '../assets/img/template.png';
import bloodAndSoul from '../assets/img/blood-and-soul.png';
import stellare from '../assets/img/stellare.png';
import hello from '../assets/img/hello.png';
import acquastroke from '../assets/img/acquastroke.png';
import listening from '../assets/img/listening.png';

/** Black "tape" strips holding the alphabet card down. Sizes are % of the card. */
const TAPES = ['tl', 'tr', 'bl', 'br'];

/** Inline-SVG-like picture: width fills the box, height follows the artwork. */
function Art({ src, ar, className = '', alt = '' }) {
  return (
    <div className={`art ${className}`} style={{ aspectRatio: ar }}>
      <img src={src} alt={alt} loading="lazy" decoding="async" draggable="false" />
    </div>
  );
}

function Block01() {
  return (
    <section className="block b1" aria-label="Lettering sketches">
      <div className="b1__a">
        <Sketch id="ampersand" className="b1__amp z4">
          <img src={ampersand} alt="Ampersand lettering with halftone shading" draggable="false" />
        </Sketch>
        <Pic sketch="tra" className="z10" ar={2.37937} src={tra} alt="Blackletter style lettering" priority />
      </div>

      <div className="b1__b">
        <Pic sketch="giudizio" className="z3" ar={5.63043} src={giudizio} alt="Giudizio display lettering" priority />
        <div className="b1__row">
          <div className="b1__planet">
            <Pic className="z5" ar={1.28058} src={planet} alt="Cartoon planet with the word Toxic" priority />
            <div className="b1__flower">
              <img src={flower} alt="" draggable="false" />
            </div>
          </div>
          <Pic sketch="flyer" className="z2 on-sage" ar={1.88737} src={flyerDeco} alt="Il Letterista insegne dipinte flyer" priority />
        </div>
      </div>
    </section>
  );
}

function Block02() {
  return (
    <section className="block b2" aria-label="Alphabets and cards">
      <div className="b2__left z7">
        <Sketch id="casual" className="alpha">
          {TAPES.map((t) => (
            <span key={t} className={`tape tape--${t}`} />
          ))}
          <Pic className="alpha__img" ar={2.80571} src={casual} alt="Casual brush script alphabet" />
        </Sketch>
        <Pic sketch="stone" ar={1.50623} src={stoneCarving} alt="Stone carving lettering sketch" />
      </div>
      <Pic sketch="card" className="b2__card z2 on-sage" ar={0.807702} src={cardColors} alt="Il Letterista poster in colour" />
    </section>
  );
}

function Block03() {
  return (
    <section className="block b3" aria-label="Posters and flourishes">
      <Pic sketch="compet" className="b3__compet z2 on-sage" ar={0.741654} src={competizione} alt="Competizione poster" />
      <div className="b3__retro z4">
        <Sketch id="riots" className="b3__riots">
          <Pic ar={5.32836} src={riots} alt="Riots decorative lettering" />
        </Sketch>
        <Pic sketch="apparenze" className="b3__app z7" ar={1.19394} src={apparenze} alt="Salvare le apparenze flourished script" />
      </div>
    </section>
  );
}

function Block04() {
  return (
    <section className="block b4" aria-label="Type specimens">
      <div className="b4__top">
        <div className="b4__left">
          <Pic sketch="lapide" className="b4__lapide z2" ar={1.94155} src={lapide} alt="GBRS carved gravestone lettering" />
          <Pic sketch="glyphset" className="b4__glyphs z1 on-sage" ar={1} src={glyphset} alt="Bestiale glyph set" />
        </div>
        <div className="b4__right">
          <Pic sketch="template" className="z2 on-sage" ar={1.01194} src={template} alt="Shapere matchbox label" />
          <Pic sketch="blood" className="z2" ar={1.40416} src={bloodAndSoul} alt="Blood and Soul illustration" />
        </div>
      </div>
      <Pic sketch="stellare" className="b4__stellare z4" ar={7.48961} src={stellare} alt="Stellare display lettering" />
    </section>
  );
}

function Block05() {
  return (
    <section className="block b5" aria-label="Brushes, alternates and scripts">
      <div className="b5__r1">
        <Sketch id="pastille" className="b5__pastille">
          <img src={pastille} alt="Pastiglie Leone label lettering" loading="lazy" draggable="false" />
        </Sketch>
        <Pic sketch="hello" className="b5__hello z1" ar={0.902091} src={hello} alt="Hello dinosaur with Japanese characters" />
      </div>

      <div className="b5__r2">
        <div className="b5__r2a">
          <Pic sketch="acquastroke" className="b5__acqua z2" ar={1.55466} src={acquastroke} alt="Aquastroke flat brushes" />
          <Sketch id="glyphbox" className="b5__black b5__black--card z2">
            <Art src={glyphBox} ar={806.72 / 830.25} alt="Alternate glyphs on black" />
          </Sketch>
        </div>
        <div className="b5__r2b">
          <Sketch id="opentype" className="b5__black b5__black--wide z2">
            <Art src={opentypeBox} ar={1335.71 / 627.51} alt="OpenType alternates specimen" />
          </Sketch>
          <Pic sketch="listening" className="b5__listen z5" ar={1.63671} src={listening} alt="Listening script lettering" />
        </div>
      </div>
    </section>
  );
}

export default function Canvas() {
  return (
    <main className="canvas">
      <div className="canvas__grid" aria-hidden="true">
        <picture className="canvas__paper">
          <source media="(max-width: 809px)" srcSet={gridPhone} />
          <source media="(max-width: 1169px)" srcSet={gridTablet} />
          <img src={gridDesktop} alt="" draggable="false" />
        </picture>
      </div>
      <Block01 />
      <Block02 />
      <Block03 />
      <Block04 />
      <Block05 />
    </main>
  );
}
