import { Button } from "@/components/ui/button";

export const HandCraftedInfoSection = (): JSX.Element => {
  return (
    <section className="w-full relative mt-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[682px]">
        <div className="relative bg-[#002d69] flex items-center justify-center px-8 py-16 lg:px-24">
          <div className="max-w-[686px] space-y-8">
            <h2 className="[font-family:'Lato',Helvetica] font-black text-white text-[54px] tracking-[0] leading-tight">
              HAND CRAFTED <br />
              FINE PIECES.
            </h2>

            <p className="[font-family:'Lato',Helvetica] font-bold text-white text-[28px] tracking-[0] leading-normal">
              We also firmly believed that our customers <br />
              deserved more choices, straightforward <br />
              information and legendary service.
            </p>

            <Button className="bg-white text-[#002d69] hover:bg-white/90 [font-family:'Lato',Helvetica] font-bold text-base h-auto px-8 py-3 rounded shadow-[0px_4px_12px_#00000026]">
              LEARN MORE
            </Button>
          </div>
        </div>

        <div className="relative min-h-[682px]">
          <img
            className="absolute inset-0 w-full h-full object-cover"
            alt="Hand crafted jewelry"
            src="/figmaAssets/image.png"
          />
        </div>
      </div>
    </section>
  );
};
