import { Button } from "@/components/ui/button";

const jewelryItems = [
  {
    src: "/figmaAssets/item-1.png",
    alt: "Item 1",
    objectFit: "object-cover",
  },
  {
    src: "/figmaAssets/item-2.png",
    alt: "Item 2",
    objectFit: "",
  },
  {
    src: "/figmaAssets/item-3.png",
    alt: "Item 3",
    objectFit: "object-cover",
  },
];

export const LatestJewelrySection = (): JSX.Element => {
  return (
    <section className="w-full max-w-[1261px] mx-auto px-4 py-12 relative">
      <div className="mb-12">
        <h2 className="font-black text-4xl [font-family:'Lato',Helvetica] text-[#002d69] tracking-[0] leading-normal">
          OUR LATEST JEWELRY
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-[42px] mb-12">
        {jewelryItems.map((item, index) => (
          <div key={index} className="w-full aspect-square">
            <img
              className={`w-full h-full ${item.objectFit}`}
              alt={item.alt}
              src={item.src}
            />
          </div>
        ))}
      </div>

      <div className="flex justify-center">
        <Button className="bg-[#002d69] hover:bg-[#002d69]/90 text-white font-bold text-base [font-family:'Lato',Helvetica] px-8 h-auto py-3 rounded">
          VIEW GALLERY
        </Button>
      </div>
    </section>
  );
};
