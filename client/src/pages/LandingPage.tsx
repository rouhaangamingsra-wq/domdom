import { CustomerReviewsSection } from "./sections/CustomerReviewsSection";
import { FooterSection } from "./sections/FooterSection";
import { HandCraftedInfoSection } from "./sections/HandCraftedInfoSection";
import { LatestJewelrySection } from "./sections/LatestJewelrySection";
import { NavigationBarSection } from "./sections/NavigationBarSection";
import { ShopByJewelryTypeSection } from "./sections/ShopByJewelryTypeSection";

export const LandingPage = (): JSX.Element => {
  return (
    <div className="bg-white overflow-hidden w-full flex flex-col">
      <NavigationBarSection />

      <section className="w-full relative">
        <img
          className="w-full h-auto object-cover"
          alt="Module hero"
          src="/figmaAssets/module-1--hero.png"
        />
      </section>

      <ShopByJewelryTypeSection />

      <HandCraftedInfoSection />

      <LatestJewelrySection />

      <CustomerReviewsSection />

      <section className="w-full flex justify-center px-[90px] mt-[78px]">
        <img
          className="w-full max-w-[1261.19px] h-auto object-contain"
          alt="Module our services"
          src="/figmaAssets/module-6--our-services.png"
        />
      </section>

      <FooterSection />
    </div>
  );
};
