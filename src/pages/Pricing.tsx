import React from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Navbar,
  NavBody,
  NavItems,
  MobileNav,
  NavbarLogo,
  NavbarButton,
  MobileNavHeader,
  MobileNavToggle,
  MobileNavMenu,
} from "@/components/ui/resizable-navbar";
import { Button } from "@/components/ui/button";
import { Footer7 } from "../components/ui/footer-7";

function Pricing() {
  const navItems = [
    {
      name: "Home",
      link: "/",
    },
    {
      name: "Services",
      link: "/services",
    },
    {
      name: "Pricing",
      link: "/pricing",
    },
    {
      name: "Contact Us",
      link: "/contact",
    },
  ];

  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const navigate = useNavigate();

  const pricingFeatures = [
    {
      title: "Custom Solutions",
      description:
        "Every project is unique. We create tailored solutions that fit your specific needs and budget.",
      icon: "🎯",
    },
    {
      title: "Transparent Pricing",
      description:
        "No hidden fees or surprises. We provide clear, upfront pricing based on your requirements.",
      icon: "💎",
    },
    {
      title: "Flexible Payment",
      description:
        "Choose from milestone-based payments or other arrangements that work for your business.",
      icon: "⚡",
    },
  ];

  return (
    <div className="bg-[#0A0A0A] min-h-screen">
      <Navbar>
        {/* Desktop Navigation */}
        <NavBody>
          <NavbarLogo />
          <NavItems items={navItems} />
          <div className="flex items-center gap-4">
            <NavbarButton variant="primary">Get quotation</NavbarButton>
          </div>
        </NavBody>

        {/* Mobile Navigation */}
        <MobileNav>
          <MobileNavHeader>
            <NavbarLogo />
            <MobileNavToggle
              isOpen={isMobileMenuOpen}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            />
          </MobileNavHeader>

          <MobileNavMenu
            isOpen={isMobileMenuOpen}
            onClose={() => setIsMobileMenuOpen(false)}
          >
            {navItems.map((item, idx) => (
              <Link
                key={`mobile-link-${idx}`}
                to={item.link}
                onClick={() => setIsMobileMenuOpen(false)}
                className="relative text-neutral-600 dark:text-neutral-300"
              >
                <span className="block">{item.name}</span>
              </Link>
            ))}
            <div className="flex w-full flex-col gap-4">
              <NavbarButton
                onClick={() => setIsMobileMenuOpen(false)}
                variant="primary"
                className="w-full"
              >
                Book a call
              </NavbarButton>
            </div>
          </MobileNavMenu>
        </MobileNav>
      </Navbar>

      {/* Pricing Content */}
      <div className="pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center space-y-4 mb-16">
            <h1 className="text-[5rem] font-bold tracking-tight leading-none bg-clip-text px-1 pb-3 text-transparent tracking-tight bg-gradient-to-t from-neutral-600/90 to-neutral-200/80">
              Pricing
            </h1>
            <p className="text-lg text-neutral-400 max-w-2xl mx-auto">
              Every project is unique. Contact us for a personalized quote
              tailored to your specific needs.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {pricingFeatures.map((feature, index) => (
              <div
                key={index}
                className="bg-neutral-900/50 p-8 rounded-lg border border-neutral-800 text-center"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-bold text-white mb-4">
                  {feature.title}
                </h3>
                <p className="text-neutral-400">{feature.description}</p>
              </div>
            ))}
          </div>

          {/* Contact Information */}
          <div className="text-center">
            <h3 className="text-2xl font-bold text-white mb-6">
              Why Choose Custom Pricing?
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <div className="text-left">
                <h4 className="text-lg font-semibold text-white mb-3">
                  ✓ No Overpaying
                </h4>
                <p className="text-neutral-400 mb-6">
                  Pay only for what you need. No unnecessary features or bloated
                  packages.
                </p>

                <h4 className="text-lg font-semibold text-white mb-3">
                  ✓ Scalable Solutions
                </h4>
                <p className="text-neutral-400 mb-6">
                  Start small and grow. Our solutions scale with your business.
                </p>
              </div>

              <div className="text-left">
                <h4 className="text-lg font-semibold text-white mb-3">
                  ✓ Transparent Process
                </h4>
                <p className="text-neutral-400 mb-6">
                  Clear communication throughout the project with regular
                  updates.
                </p>

                <h4 className="text-lg font-semibold text-white mb-3">
                  ✓ Ongoing Support
                </h4>
                <p className="text-neutral-400 mb-6">
                  We're here for the long term, not just the initial build.
                </p>
              </div>
            </div>
          </div>

          {/* Main CTA Section */}
          <div className="max-w-4xl mx-auto text-center mt-24">
            <div className="bg-neutral-800 rounded-2xl p-12">
              <h2 className="text-4xl font-bold text-white mb-6">
                Ready to Get Started?
              </h2>
              <p className="text-xl text-neutral-300 mb-8 max-w-2xl mx-auto">
                Let's discuss your project requirements and create a custom
                solution that fits your budget and timeline.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-neutral-600 text-neutral-600 hover:bg-neutral-400 px-8 py-4 text-lg"
                  onClick={() => navigate("/contact")}
                >
                  Schedule a Call
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="pb-4">
        <Footer7 />
      </div>
    </div>
  );
}

export default Pricing;
