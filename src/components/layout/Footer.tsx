import { tekniSiteConfig } from '../../data/landingData';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="text-light demo default-padding centered bg-dark text-center">
      <div className="container">
        <div className="row">
          <div className="col-md-12">
            <div className="logo">
              <img src={tekniSiteConfig.logoLight} alt={tekniSiteConfig.brandName} />
            </div>
            <div className="copyright">
              <p>
                &copy; Copyright {currentYear}. {tekniSiteConfig.brandName} Template.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
