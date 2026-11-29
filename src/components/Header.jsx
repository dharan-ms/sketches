import FitText from './FitText.jsx';
import LabelLink from './LabelLink.jsx';
import infoSrc from '../assets/svg/label-more-info.svg';
import emailSrc from '../assets/svg/label-email.svg';
import whatsappSrc from '../assets/svg/label-whatsapp.svg';
import linkedinSrc from '../assets/svg/label-linkedin.svg';
import letteristaSrc from '../assets/svg/label-letterista.svg';

function Row({ title, children }) {
  return (
    <div className="row">
      <p className="row__label">{title}</p>
      {children}
    </div>
  );
}

function Sep() {
  return <div className="sep" />;
}

function Box({ side, children }) {
  return <div className={`box box--${side}`}>{children}</div>;
}

/**
 * Top banner: headline, the two index-card style boxes and the logo block.
 * The label artwork is kept, but it no longer points at any external profile.
 */
export default function Header({ onOpenInfo }) {
  return (
    <header className="hdr hdr--top">
      <div className="hdr__inner">
        <div className="line1">
          <FitText vb={[1168, 40]} className="fit--title fit--title-wide">
            random sketches, lettering explorations and design experiments
          </FitText>
          <FitText
            vb={[342.4394176107297, 54]}
            className="fit--title fit--title-phone"
            lines={['random sketches, lettering', 'explorations and design experiments']}
          />
        </div>

        <div className="line2">
          <div className="center">
            <div className="center__title">
              <FitText vb={[572.97, 88]} className="fit--logo" label="TZ the DR">
                <>
                  TZ<span className="logo__the">the</span>DR
                </>
              </FitText>
            </div>
            <div className="center__rule" />
            <FitText vb={[584, 44]} className="fit--tag fit--tag-wide">
              Sign painting · lettering · typography design
            </FitText>
            <FitText vb={[300, 23]} className="fit--tag fit--tag-tablet">
              Sign painting · lettering · typography design
            </FitText>
          </div>

          <div className="boxes">
            <Box side="sx">
              <Row title="About:">
                <LabelLink as="button" name="info" src={infoSrc} label="More info" onClick={onOpenInfo} />
              </Row>
              <Sep />
              <Row title="Contact:">
                <LabelLink
                  as="a"
                  name="email"
                  src={emailSrc}
                  label="Email me"
                  href="mailto:dharanesh.rajms@gmail.com"
                />
              </Row>
              <Sep />
              <Row title="Phone:">
                <LabelLink name="whatsapp" src={whatsappSrc} label="Whatsapp" />
              </Row>
            </Box>
            <Box side="dx">
              <Row title="Social:">
                <LabelLink
                  as="a"
                  name="instagram"
                  glyph="x"
                  label="X (Twitter)"
                  href="https://x.com/shan_dharan"
                  target="_blank"
                  rel="noopener noreferrer"
                />
              </Row>
              <Sep />
              <Row title="Work:">
                <LabelLink
                  as="a"
                  name="linkedin"
                  src={linkedinSrc}
                  label="LinkedIn"
                  href="https://www.linkedin.com/in/dharanesh-raj-028142384/"
                  target="_blank"
                  rel="noopener noreferrer"
                />
              </Row>
              <Sep />
              <Row title="Website:">
                <LabelLink
                  as="a"
                  name="letterista"
                  src={letteristaSrc}
                  label="Website"
                  href="https://www.dharanshan.online/"
                  target="_blank"
                  rel="noopener noreferrer"
                />
              </Row>
            </Box>
          </div>
        </div>
      </div>
    </header>
  );
}
