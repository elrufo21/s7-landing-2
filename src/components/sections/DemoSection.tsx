import { demoSectionData } from '../../data/landingData';
import { RevealOnScroll } from '../common/RevealOnScroll';

export function DemoSection() {
  return (
    <div
      id="demo"
      className="demo-area default-padding bottom-less overflow-hidden text-center demo-conten"
    >
      <div className="container">
        <div className="row">
          <div className="col-lg-8 offset-lg-2">
            <div className="site-heading mb-60 text-center">
              <h1>{demoSectionData.count}</h1>
              <h2>{demoSectionData.title}</h2>
              <ul>
                {demoSectionData.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="row">
          {demoSectionData.demos.map((demo, idx) => (
            <div key={demo.title} className="col-lg-6 mb-50">
              <RevealOnScroll delay={(idx % 2) * 120} className="single-item">
                <div className="item">
                  <div className="thumb">
                    <img src={demo.image} alt={demo.title} />
                    <div className="button">
                      <a href={demo.multipageUrl}>Multipage</a>
                      <a href={demo.onepageUrl}>One Page</a>
                    </div>
                  </div>
                  <div className="info">
                    <h4>
                      <a href={demo.multipageUrl}>{demo.title}</a>
                    </h4>
                  </div>
                </div>
              </RevealOnScroll>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
