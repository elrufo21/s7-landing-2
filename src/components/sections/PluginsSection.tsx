import { Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import { pluginsSectionData } from '../../data/landingData';

export function PluginsSection() {
  return (
    <div className="plugins-uses overflow-hidden bg-gray default-padding">
      <div className="container">
        <div className="row item-flex center">
          <div className="col-lg-4 left-info">
            <h5>{pluginsSectionData.subtitle}</h5>
            <h2>{pluginsSectionData.title}</h2>
          </div>
          <div className="col-lg-8 right-info">
            <Swiper
              className="plugins-carousel"
              modules={[Autoplay]}
              slidesPerView={3}
              spaceBetween={24}
              loop
              autoplay={{ delay: 2800, disableOnInteraction: false }}
              breakpoints={{
                0: { slidesPerView: 1, spaceBetween: 16 },
                576: { slidesPerView: 2, spaceBetween: 20 },
                992: { slidesPerView: 3, spaceBetween: 24 },
              }}
            >
              {pluginsSectionData.items.map((plugin) => (
                <SwiperSlide key={plugin.title}>
                  <div className="item">
                    <img src={plugin.icon} alt={plugin.title} />
                    <h5>{plugin.title}</h5>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </div>
  );
}
