import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const footerColumns = [
  {
    title: "Product",
    links: ["Privacy Policy", "Terms of Service", "FAQ"],
  },
  {
    title: "Resources",
    links: ["Documentation", "Case Studies"],
  },
  {
    title: "Company",
    links: ["About Us", "Contact Us"],
  },
];

export const FooterSection = (): JSX.Element => {
  return (
    <footer className="relative w-full mt-[111px] bg-transparent">
      <div className="relative w-full min-h-[800px] bg-[#b8e0ef] px-4 py-16">
        <div className="container mx-auto max-w-[1440px] relative">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            {footerColumns.map((column, index) => (
              <div key={index} className="flex flex-col">
                <h3 className="[font-family:'Lato',Helvetica] font-bold text-[#343434] text-[21px] tracking-[0] leading-normal mb-6">
                  {column.title}
                </h3>
                <nav className="flex flex-col gap-2">
                  {column.links.map((link, linkIndex) => (
                    <a
                      key={linkIndex}
                      href="#"
                      className="[font-family:'Lato',Helvetica] font-bold text-[#53585f] text-base tracking-[0] leading-8 hover:text-[#343434] transition-colors"
                    >
                      {link}
                    </a>
                  ))}
                </nav>
              </div>
            ))}
          </div>

          <Card className="absolute top-[59px] left-1/2 -translate-x-1/2 w-full max-w-[943px] shadow-[0px_20px_30px_#0000001a] overflow-hidden">
            <CardContent className="p-0 relative h-[401px]">
              <div className="grid grid-cols-1 md:grid-cols-2 h-full">
                <div className="relative h-full">
                  <img
                    className="w-full h-full object-cover"
                    alt="Rectangle"
                    src="/figmaAssets/rectangle-31.png"
                  />
                </div>
                <div className="flex flex-col items-center justify-center p-8 text-center">
                  <h2 className="[font-family:'Lato',Helvetica] font-bold text-[#002d69] text-[35px] tracking-[0] leading-normal mb-4">
                    STAY IN TOUCH?
                  </h2>
                  <p className="[font-family:'Open_Sans',Helvetica] font-normal text-[#343434] text-base tracking-[0] leading-normal mb-6">
                    Subscribe to get special offers, free giveaways, and
                    once-in-a-lifetime deals.
                  </p>
                  <Button className="bg-[#002d69] hover:bg-[#002d69]/90 text-white [font-family:'Lato',Helvetica] font-bold text-base h-auto px-8 py-3 rounded">
                    SUBSCRIBE
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="mt-[500px]">
            <Separator className="mb-8 bg-[#53585f]/20" />
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="[font-family:'Lato',Helvetica] font-bold text-[#53585f] text-base tracking-[0] leading-8">
                © Blue Diamond Jewelry™&nbsp;&nbsp;2021
              </p>
              <img
                className="w-[220px] h-8"
                alt="Social media links"
                src="/figmaAssets/social-media-links.png"
              />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
