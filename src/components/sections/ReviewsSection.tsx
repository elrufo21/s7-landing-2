import { reviewsSectionData } from '../../data/landingData';

export function ReviewsSection() {
  return (
    <div
      id="review"
      className="customer-review-area bg-fixed default-padding bg-gray"
      style={{ backgroundImage: `url(${reviewsSectionData.backgroundImage})` }}
    >
      <div className="container">
        <div className="row">
          <div className="col-lg-8 offset-lg-2">
            <div className="heading mb-60 text-center">
              <h2>
                {reviewsSectionData.headingPrefix}
                <a href="#review">{reviewsSectionData.headingBrand}</a>
                {reviewsSectionData.headingSuffix}
              </h2>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="row">
          <div className="col-md-12 masonary">
            <div id="review-grid" className="review-items colums-3">
              {reviewsSectionData.items.map((review) => (
                <div key={review.author} className="single-item">
                  <div className="item">
                    <div className="top">
                      <div className="provider">
                        <div className="thumb">
                          <img src={review.avatar} alt={review.author} />
                        </div>
                        <div className="info">
                          <h5>{review.author}</h5>
                          <span>{review.country}</span>
                        </div>
                      </div>
                      <div className="rating">
                        {Array.from({ length: review.rating }).map((_, idx) => (
                          <i key={idx} className="fas fa-star" />
                        ))}
                      </div>
                    </div>
                    <p>{review.comment}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
