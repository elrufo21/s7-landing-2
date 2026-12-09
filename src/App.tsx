import { CustomCursor } from './components/common/CustomCursor';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { AllPagesSection } from './components/sections/AllPagesSection';
import { BannerSection } from './components/sections/BannerSection';
import { DemoSection } from './components/sections/DemoSection';
import { FeaturesSection } from './components/sections/FeaturesSection';
import { LayoutSection } from './components/sections/LayoutSection';
import { PluginsSection } from './components/sections/PluginsSection';
import { ReviewsSection } from './components/sections/ReviewsSection';

export function App() {
  return (
    <>
      <CustomCursor />
      <Header />
      <main>
        <BannerSection />
        <DemoSection />
        <PluginsSection />
        <LayoutSection />
        <AllPagesSection />
        <ReviewsSection />
        <FeaturesSection />
      </main>
      <Footer />
    </>
  );
}

export default App;
