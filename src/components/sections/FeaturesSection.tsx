import { featuresSectionData } from '../../data/landingData';

export function FeaturesSection() {
  return (
    <div id="features" className="full-features-area text-center overflow-hidden default-padding bottom-less">
      <div className="container">
        <div className="row">
          <div className="col-lg-8 offset-lg-2">
            <div className="site-heading mb-60 text-center">
              <h4 className="sub-title">{featuresSectionData.subtitle}</h4>
              <h2 className="title">{featuresSectionData.title}</h2>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="row">
          {featuresSectionData.items.map((item) => (
            <div key={item.title} className="col-md-4 col-lg-3">
              <div className="feature-single-item">
                <div className="thumb">
                  <img src={item.icon} alt={item.title} />
                </div>
                <h6>{item.title}</h6>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
