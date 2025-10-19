"use client";
import React, { useState } from "react";
import Link from "next/link";
import Container from "../ui/Container";
import Image from "next/image";
import LogoLight from "../../../public/assets/icon/BrandLogoLight.svg";
import LogoDark from "../../../public/assets/icon/BrandLogoDark.svg";
import { useTheme } from "next-themes";
import { ModeToggle } from "../ui/ModeToggle";
import { Button } from "../ui/button";
import { ChevronDown, Menu, X } from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "../ui/navigation-menu";
import { Icons } from "../ui/icon";

const Header = () => {
  const { theme } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const isDark = theme === "dark";

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  const menuLinks = [
    {
      url: "#",
      title: "Solutions",
      icon: <Icons.solutions />,
      hasDropdown: true,
      children: [
        {
          icon: isDark ? <Icons.developersDark /> : <Icons.developers />,
          title: "Developers",
        },
        {
          icon: isDark ? <Icons.exchangesDark /> : <Icons.exchanges />,
          title: "Exchanges",
        },
        {
          icon: isDark ? <Icons.merchantsDark /> : <Icons.merchants />,
          title: "Merchants",
        },
        {
          icon: isDark ? <Icons.fintechDark /> : <Icons.fintech />,
          title: "Fintech",
        },
      ],
    },
    {
      url: "/transparency",
      title: "Transparency",
      icon: <Icons.transparency />,
    },
    {
      url: "#",
      title: "Resource",
      icon: <Icons.resource />,
    },
    {
      url: "/what-you-need-to-know",
      title: "What you need to know",
      icon: <Icons.whatyouneed />,
    },
  ];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-brand-primary-dark2 backdrop-blur-sm TTHoves nav-shadow">
      <Container className="top-nav flex items-center justify-center gap-2">
        <span>
          <Icons.stars />
        </span>
        <p className="text-white py-1 font-medium text-xs text-center">
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry. Lorem Ipsum has been the industry&apos;s standard dummy text
          ever since the 1500s, 
        </p>
        <span>
          <Icons.rightCorner />
        </span>
      </Container>
      <Container className="flex justify-between items-center py-5">
        <Link href={"/"}>
          <Image src={isDark ? LogoDark : LogoLight} alt="logo" />
        </Link>

        {/* Desktop Navigation */}
        <NavigationMenu className="hidden lg:block">
          <NavigationMenuList>
            {menuLinks.map((link, index) => (
              <NavigationMenuItem key={index}>
                <Link
                  href={link.url}
                  className="text-sm font-medium text-neutral-tertiary-text dark:text-gray-200 transition-colors"
                >
                  <NavigationMenuTrigger
                    className={`flex items-center gap-2 ${
                      index !== 0 ? "[&>svg]:hidden" : ""
                    }`}
                  >
                    <span>{link.icon}</span>
                    <span>{link.title}</span>
                  </NavigationMenuTrigger>
                  {link?.children?.length && (
                    <NavigationMenuContent className="bg-white dark:bg-foundation-alternate px-2.5 py-[15px]">
                      <ul className="w-[350px] h-[212px] grid grid-cols-2 gap-2.5">
                        {link?.children.map((it, i) => (
                          <li
                            key={i}
                            className="bg-gray-background-primary dark:bg-gray-background-primary/5 px-5 py-[14px] rounded-[5px] space-y-[14px] w-[170px] h-[101px]"
                          >
                            <span>{it.icon}</span>
                            <NavigationMenuLink className="text-gray-text-primary-text dark:text-white text-sm font-medium">
                              {it.title}
                            </NavigationMenuLink>
                          </li>
                        ))}
                      </ul>
                    </NavigationMenuContent>
                  )}
                </Link>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="hidden lg:flex gap-5 items-center">
          <ModeToggle />
          <Button className="btn-shadow text-white text-sm rounded-[64px] w-[152px] h-[39px]">
            GET STARTED
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex lg:hidden items-center gap-3">
          <ModeToggle />
          <button
            onClick={toggleMobileMenu}
            className="p-2 text-gray-700 dark:text-gray-200 hover:text-brand-primary dark:hover:text-brand-primary transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </Container>

      {/* Mobile Navigation Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
          <Container className="py-4">
            <nav>
              <ul className="flex flex-col gap-4">
                {menuLinks.map((link, index) => (
                  <li key={index}>
                    <Link
                      href={link.url}
                      onClick={closeMobileMenu}
                      className="flex items-center gap-3 text-base font-medium text-gray-700 dark:text-gray-200 hover:text-brand-primary dark:hover:text-brand-primary transition-colors py-2"
                    >
                      <span>{link.icon}</span>

                      <span>{link.title}</span>

                      {link.hasDropdown && (
                        <ChevronDown size={16} className="opacity-70 ml-auto" />
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-800">
              <Button className="btn-shadow text-white text-sm rounded-[64px] w-full h-[44px]">
                GET STARTED
              </Button>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
};

export default Header;
