import React from "react";
import { Twitter, Youtube, Linkedin, Facebook, Instagram } from "lucide-react";
import Container from "@/components/ui/Container";
import { footerLinks, legalNotices } from "@/app/utils";
import Image from "next/image";
import Link from "next/link";

const Footer = () => {
  const socialLinks = [
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Youtube, href: "#", label: "YouTube" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Instagram, href: "#", label: "Instagram" },
  ];

  return (
    <footer className="bg-neutral-secondary dark:bg-brand-primary-dark/20 pb-20">
      <Container>
        <div className="py-16 sm:py-20">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 mb-16">
            <div>
              <div className="mb-6">
                <Image
                  src="/assets/icon/brandLogoLight.svg"
                  alt=""
                  width={110}
                  height={80}
                  className="w-28 h-20 object-contain"
                />
              </div>

              <p className="text-muted-foreground dark:text-white  leading-relaxed mb-8 max-w-md">
                cNGN Offers A Seamless, Cost-Effective, And Adaptable Solution
                For Global Finance. It&apos;s More Than Just A Virtual
                Asset—It&apos;s A Gateway To Faster, More Affordable, And
                Flexible Financial Operations Worldwide.
              </p>

              <div className="flex items-center gap-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 rounded-lg bg-neutral-secondary hover:bg-brand-primary dark:bg-neutral-inverse-primary dark:hover:bg-brand-primary flex items-center justify-center transition-colors duration-300 group"
                  >
                    <social.icon className="w-5 h-5 text-muted-foreground dark:text-white group-hover:text-white transition-colors duration-300" />
                  </a>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {Object.entries(footerLinks).map(([category, links]) => (
                <div key={category}>
                  <h3 className="text-brand-primary font-semibold mb-4">
                    {category}
                  </h3>
                  <ul className="space-y-3">
                    {links.map((link, index) => (
                      <li key={index}>
                        <Link
                          href={link.href}
                          className="text-muted-foreground dark:text-white hover:text-brand-primary transition-colors duration-300 text-sm"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-brand-primary rounded-t-2xl">
          <div className="px-6 sm:px-8 lg:px-12 py-12">
            <div className="text-center mb-12">
              <p className="text-white font-medium">
                © All rights reserved by cNGN.
              </p>
            </div>

            <div className="mb-12 w-full h-0.5 bg-gray-300" />

            <div className="grid md:grid-cols-2 gap-8 text-white/90">
              <div className="space-y-6">
                {legalNotices.slice(0, 4).map((notice, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <span className="text-white font-bold mt-1 flex-shrink-0">
                      {index + 1}.
                    </span>
                    <p className="text-sm leading-relaxed">{notice}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-6">
                {legalNotices.slice(4).map((notice, index) => (
                  <div key={index + 4} className="flex items-start gap-3">
                    <span className="text-white font-bold mt-1 flex-shrink-0">
                      {index + 5}.
                    </span>
                    <p className="text-sm leading-relaxed">{notice}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
