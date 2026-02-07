import { ShoppingCartIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

const navigationItems = [
  { label: "Home", href: "#home" },
  { label: "Shop", href: "#shop" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const NavigationBarSection = (): JSX.Element => {
  return (
    <nav className="w-full h-[88px] bg-white relative">
      <div className="flex items-center justify-between h-full px-20">
        <div className="flex-shrink-0">
          <img
            className="h-[43px] w-auto"
            alt="Bayside fine jewelry"
            src="/figmaAssets/bayside-fine-jewelry.png"
          />
        </div>

        <div className="flex items-center gap-12">
          {navigationItems.map((item, index) => (
            <Button
              key={index}
              variant="ghost"
              className="h-auto p-0 [font-family:'Lato',Helvetica] font-bold text-[#343434] text-base tracking-[0] leading-[normal] hover:bg-transparent hover:text-[#343434]/80"
            >
              {item.label}
            </Button>
          ))}
        </div>

        <div className="flex-shrink-0">
          <Button variant="ghost" size="icon" className="h-auto w-auto p-0">
            <ShoppingCartIcon className="w-6 h-6 text-[#343434]" />
          </Button>
        </div>
      </div>
    </nav>
  );
};
