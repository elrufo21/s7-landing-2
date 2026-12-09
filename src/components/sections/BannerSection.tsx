import { bannerData } from '../../data/landingData';
import { useTypedText } from '../../hooks/useTypedText';
import { RevealOnScroll } from '../common/RevealOnScroll';

export function BannerSection() {
  const typedText = useTypedText(bannerData.typedWords);

  return (
    <div
      className="demo-banner text-center bg-gray bg-cover"
      style={{ backgroundImage: `url(${bannerData.backgroundImage})` }}
    >
      <div className="box-table">
        <div className="box-cell">
          <div className="container">
            <div className="content">
              <div className="row">
                <div className="col-lg-12">
                  <h2>
                    {bannerData.headingPrefix} <br />
                    <span className="element">{typedText}</span>
                    <span className="typed-cursor">|</span>
                  </h2>
                  <p>{bannerData.description}</p>
                  <div className="features">
                    <ul>
                      {bannerData.badges.map((badge) => (
                        <li key={badge.icon}>
                          <RevealOnScroll delay={badge.delay}>
                            <img src={badge.icon} alt={badge.alt} />
                          </RevealOnScroll>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="demo-images">
                    {bannerData.previewImages.map((img, idx) => (
                      <img key={img} src={img} alt={`Demo preview ${idx + 1}`} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
