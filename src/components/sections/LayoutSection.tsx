import { layoutSectionData } from '../../data/landingData';

export function LayoutSection() {
  return (
    <div id="layout" className="layout-area overflow-hidden default-padding">
      <div className="container">
        <div className="row align-center">
          <div className="layout-style-one col-lg-6">
            <div className="thumb">
              <img src={layoutSectionData.image} alt="Responsive layout" />
            </div>
          </div>
          <div className="layout-style-one col-lg-6 pl-60 pl-md-15 pl-xs-15">
            <h2>
              {layoutSectionData.title.split('\n').map((line, i) => (
                <span key={i}>
                  {line}
                  {i === 0 && <br />}
                </span>
              ))}
            </h2>
            <p>{layoutSectionData.description}</p>
            <a className="btn circle btn-theme animation btn-md mt-30" href={layoutSectionData.ctaHref}>
              {layoutSectionData.ctaLabel}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
