export const ShopByJewelryTypeSection = (): JSX.Element => {
  const jewelryTypes = [
    {
      label: "EARRINGS",
      image: "/figmaAssets/item-1-1.png",
      alt: "Earrings",
    },
    {
      label: "NECKLACES",
      image: "/figmaAssets/item-2-1.png",
      alt: "Necklaces",
    },
    {
      label: "BRACELETS",
      image: "/figmaAssets/item-3-1.png",
      alt: "Bracelets",
    },
    {
      label: "ALL RINGS",
      image: "/figmaAssets/item-4.png",
      alt: "All Rings",
    },
    {
      label: "ENGAGEMENT RINGS",
      image: "/figmaAssets/item-5.png",
      alt: "Engagement Rings",
    },
  ];

  return (
    <section className="w-full px-4 py-12 md:px-8 lg:px-[93px]">
      <div className="max-w-[1245px] mx-auto">
        <h2 className="font-black text-4xl [font-family:'Lato',Helvetica] text-[#002d69] tracking-[0] leading-normal mb-12">
          SHOP BY JEWELRY TYPE
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-[35px]">
          {jewelryTypes.map((item, index) => (
            <div
              key={index}
              className="flex flex-col items-center cursor-pointer group"
            >
              <div className="w-full aspect-square mb-4 overflow-hidden">
                <img
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  alt={item.alt}
                  src={item.image}
                />
              </div>
              <p className="font-medium text-lg text-center [font-family:'Lato',Helvetica] text-[#002d69] tracking-[0] leading-normal">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
