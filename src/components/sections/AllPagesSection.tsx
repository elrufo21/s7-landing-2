import { allPagesSectionData } from '../../data/landingData';

export function AllPagesSection() {
  return (
    <div className="all-pages-area overflow-hidden default-padding-top bg-gray">
      <div className="container">
        <div className="row">
          <div className="col-lg-8 offset-lg-2">
            <div className="site-heading mb-60 text-center">
              <h1>{allPagesSectionData.count}</h1>
              <h2>{allPagesSectionData.title}</h2>
            </div>
          </div>
        </div>
      </div>
      <div id="gallery">
        {allPagesSectionData.gallery.map((img, idx) => (
          <img key={img} src={img} alt={`Inner page ${idx + 1}`} />
        ))}
      </div>
    </div>
  );
}
