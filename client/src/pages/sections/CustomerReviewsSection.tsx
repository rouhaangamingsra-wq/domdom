import { Card, CardContent } from "@/components/ui/card";

export const CustomerReviewsSection = (): JSX.Element => {
  const reviews = [
    {
      text: "Great variety of cuts and amazing customer service. Helped to find the perfect ring and helped me to personalize it a little more.",
      author: "Nico Jones",
    },
    {
      text: "What an amazing shopping experience! I tried other jewelers and didn't find anything I liked. Thank you so much.",
      author: "Tracy Willis",
    },
    {
      text: "Great quality, and showed they can work through a problem and maintain excellent customer service!!",
      author: "Susana Santos",
    },
  ];

  return (
    <section className="w-full px-4 py-12 md:px-[90px] md:py-[50px]">
      <div className="max-w-[1261px] mx-auto">
        <h2 className="[font-family:'Lato',Helvetica] font-black text-4xl text-[#002d69] mb-[44px]">
          CUSTOMER REVIEWS
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-[44px]">
          {reviews.map((review, index) => (
            <Card key={index} className="bg-white border-[#dadada]">
              <CardContent className="p-6 flex flex-col h-full min-h-[206px]">
                <img
                  className="w-7 h-[21px] mb-4"
                  alt="Quote"
                  src="/figmaAssets/-.svg"
                />

                <p className="[font-family:'Open_Sans',Helvetica] font-normal italic text-[#343434] text-lg text-center flex-grow flex items-center justify-center mb-4">
                  {review.text}
                </p>

                <div className="[font-family:'Open_Sans',Helvetica] font-normal italic text-black text-lg text-center">
                  - {review.author}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
