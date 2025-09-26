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
import { HeroGeometric } from "../components/ui/shape-landing-hero";
import { LogoCarousel } from "../components/ui/logo-carousel";
import { GlowingLineChart } from "../components/ui/glowing-line";
import { useState, useEffect } from "react";
import { SlidingNumber } from "../components/ui/sliding-number";
import { HoverEffect } from "../components/ui/hover-effect";
import FUITestimonialWithSlide from "../components/ui/sliding-testimonial";
import { Button } from "@/components/ui/button";
import { Footer7 } from "../components/ui/footer-7";

function Home() {
  const navigate = useNavigate();

  const [value1, setValue1] = useState(0);
  const [value2, setValue2] = useState(0);
  const [value3, setValue3] = useState(0);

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

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const projects = [
    {
      title: "Stripe",
      description:
        "A technology company that builds economic infrastructure for the internet.",
      link: "https://stripe.com",
    },
    {
      title: "Netflix",
      description:
        "A streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries, and more on thousands of internet-connected devices.",
      link: "https://netflix.com",
    },
    {
      title: "Google",
      description:
        "A multinational technology company that specializes in Internet-related services and products.",
      link: "https://google.com",
    },
    {
      title: "Meta",
      description:
        "A technology company that focuses on building products that advance Facebook's mission of bringing the world closer together.",
      link: "https://meta.com",
    },
    {
      title: "Amazon",
      description:
        "A multinational technology company focusing on e-commerce, cloud computing, digital streaming, and artificial intelligence.",
      link: "https://amazon.com",
    },
    {
      title: "Microsoft",
      description:
        "A multinational technology company that develops, manufactures, licenses, supports, and sells computer software, consumer electronics, personal computers, and related services.",
      link: "https://microsoft.com",
    },
  ];

  useEffect(() => {
    if (value1 === 85) return;

    const interval = setInterval(() => {
      setValue1(value1 + 1);
    }, 50);
    return () => clearInterval(interval);
  }, [value1]);

  useEffect(() => {
    if (value2 === 92) return;

    const interval = setInterval(() => {
      setValue2(value2 + 1);
    }, 40);
    return () => clearInterval(interval);
  }, [value2]);

  useEffect(() => {
    if (value3 === 67) return;

    const interval = setInterval(() => {
      setValue3(value3 + 1);
    }, 60);
    return () => clearInterval(interval);
  }, [value3]);

  return (
    <div className="bg-[#0A0A0A]">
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

      {/* Hero section */}
      <HeroGeometric />
      {/* Partners or Animated Logos */}
      <div className="pt-48 pb-16">
        <div className="text-center space-y-4 mb-12 ">
          <p className="text-lg font-medium tracking-widest text-muted-foreground bg-clip-text text-transparent tracking-tight bg-gradient-to-t from-muted-foreground to-muted-foreground/80">
            TRUSTED BY TEAMS FROM AROUND THE WORLD
          </p>
          <h2 className="text-[5rem] font-bold tracking-tight leading-none bg-clip-text px-1 pb-3 text-transparent tracking-tight bg-gradient-to-t from-neutral-600/90 to-neutral-200/80">
            The best are already here
          </h2>
        </div>
        <LogoCarousel columns={5} />
      </div>
      {/* Line Graph */}
      <div className="pt-48 pb-16 max-w-7xl mx-auto grid grid-cols-2 gap-4">
        <div className="justify-center h-[100%] flex flex-col">
          <div className="text-center space-y-4 mb-12">
            <p className="text-lg font-medium tracking-widest text-muted-foreground bg-clip-text text-transparent tracking-tight bg-gradient-to-t from-muted-foreground to-muted-foreground/80">
              TRUSTED BY TEAMS FROM AROUND THE WORLD
            </p>
            <h2 className="text-[5rem] font-bold tracking-tight leading-none bg-clip-text px-1 pb-3 text-transparent tracking-tight bg-gradient-to-t from-neutral-600/90 to-neutral-200/80">
              The best are already here
            </h2>
          </div>{" "}
          <div className="w-[100%] flex flex-row justify-center mt-6 text-4xl">
            <div className="m-10 flex flex-row">
              <SlidingNumber value={value1} />
              <span className="text-neutral-400">%</span>
            </div>
            <div className="m-10 flex flex-row">
              <SlidingNumber value={value2} />
              <span className="text-neutral-400">%</span>
            </div>
            <div className="m-10 flex flex-row">
              <SlidingNumber value={value3} />
              <span className="text-neutral-400">%</span>
            </div>
          </div>
        </div>
        <div>
          <div className="h-[100%] m-10 p-4">
            <GlowingLineChart />
          </div>
        </div>
      </div>
      {/* Process section */}
      <div className="max-w-7xl mx-auto px-8 pt-48 pb-16">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-[5rem] font-bold tracking-tight leading-none bg-clip-text px-1 pb-3 text-transparent tracking-tight bg-gradient-to-t from-neutral-600/90 to-neutral-200/80">
            The best are already here
          </h2>
        </div>{" "}
        <HoverEffect items={projects} />
      </div>
      {/* Testimonials Section */}
      <div className="px-8 pt-48 pb-16">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-[5rem] font-bold tracking-tight leading-none bg-clip-text px-1 pb-3 text-transparent tracking-tight bg-gradient-to-t from-neutral-600/90 to-neutral-200/80">
            What our clients say
          </h2>
        </div>{" "}
        <FUITestimonialWithSlide />
      </div>
      {/* Contact us section */}
      <div className="max-w-4xl mx-auto text-center mt-24">
        <div className="bg-neutral-800 rounded-2xl p-12">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-neutral-300 mb-8 max-w-2xl mx-auto">
            Let's discuss your project requirements and create a custom solution
            that fits your budget and timeline.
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
      <div className="pb-4">
        <Footer7 />
      </div>
    </div>
  );
}

export default Home;
