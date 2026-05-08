"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureBento from '@/components/sections/feature/FeatureBento';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroLogo from '@/components/sections/hero/HeroLogo';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';
import { AlertTriangle, Building, Droplets, Grid } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="elastic-effect"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
        contentWidth="smallMedium"
        sizing="large"
        background="blurBottom"
        cardStyle="outline"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="glass"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Services",
          id: "services",
        },
        {
          name: "Reviews",
          id: "reviews",
        },
        {
          name: "Gallery",
          id: "gallery",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="JM Roofing"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroLogo
      logoText="JM Roofing"
      description="Providing top-tier professional roofing services in Los Angeles with unmatched quality and dedication."
      buttons={[
        {
          text: "Get Free Estimate",
          href: "#contact",
        },
        {
          text: "Call Now",
          href: "tel:+13232459154",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/full-shot-roofers-working-together-with-helmets_23-2149343707.jpg?_wi=1"
      imageAlt="Professional Roofing Services in LA"
    />
  </div>

  <div id="services" data-section="services">
      <FeatureBento
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Roof Repair",
          description: "Expert repair services for all types of residential roofing issues.",
          bentoComponent: "reveal-icon",
          icon: Building,
          imageSrc: "http://img.b2bpic.net/free-vector/roof-flat-set-isolated-icons-with-views-sloping-house-roofs-with-characters-workers-vector-illustration_1284-81311.jpg",
          imageAlt: "roof repair icon",
        },
        {
          title: "Leak Detection",
          description: "Advanced diagnostics to identify and fix hidden water leaks quickly.",
          bentoComponent: "reveal-icon",
          icon: Droplets,
          imageSrc: "http://img.b2bpic.net/free-photo/full-shot-roofers-working-together-with-helmets_23-2149343707.jpg?_wi=2",
          imageAlt: "roof repair icon",
        },
        {
          title: "Shingle Installation",
          description: "High-quality shingle installation with a focus on durability and aesthetics.",
          bentoComponent: "reveal-icon",
          icon: Grid,
          imageSrc: "http://img.b2bpic.net/free-photo/home-icon-right-side-with-white-background_187299-40061.jpg",
          imageAlt: "roof repair icon",
        },
        {
          title: "Emergency Roofing",
          description: "24/7 emergency response for critical roof damage situations.",
          bentoComponent: "reveal-icon",
          icon: AlertTriangle,
          imageSrc: "http://img.b2bpic.net/free-photo/tiler-working-renovation-apartment_23-2149278625.jpg",
          imageAlt: "roof repair icon",
        },
      ]}
      title="Our Professional Services"
      description="Comprehensive roofing solutions tailored to protect your home and investment."
    />
  </div>

  <div id="reviews" data-section="reviews">
      <TestimonialCardSixteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah Miller",
          role: "Homeowner",
          company: "Los Angeles",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/cheerful-attractive-dark-haired-latin-man-posing-kitchen_74855-7991.jpg",
        },
        {
          id: "2",
          name: "James Wilson",
          role: "Property Manager",
          company: "LA County",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-man-working-roof_23-2149343701.jpg",
        },
        {
          id: "3",
          name: "Emily Chen",
          role: "Homeowner",
          company: "Downtown LA",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiley-people-chatting-work-break-time_23-2149308482.jpg",
        },
        {
          id: "4",
          name: "Robert Davis",
          role: "Homeowner",
          company: "Hollywood",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/blond-businessman-happy-expression_1194-3863.jpg",
        },
        {
          id: "5",
          name: "Lisa Garcia",
          role: "Homeowner",
          company: "Santa Monica",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/stylish-woman-wearing-yellow-bandana_273609-13337.jpg",
        },
      ]}
      kpiItems={[
        {
          value: "5.0",
          label: "Google Rating",
        },
        {
          value: "100+",
          label: "Projects Completed",
        },
        {
          value: "10+",
          label: "Years Experience",
        },
      ]}
      title="Customer Reviews"
      description="Trusted by hundreds of homeowners in Los Angeles with a 5.0-star average rating."
    />
  </div>

  <div id="gallery" data-section="gallery">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "g1",
          name: "Project 01",
          price: "Modern Shingles",
          imageSrc: "http://img.b2bpic.net/free-photo/metal-structure-with-sky-background_1127-2073.jpg",
        },
        {
          id: "g2",
          name: "Project 02",
          price: "Tile Roof",
          imageSrc: "http://img.b2bpic.net/free-photo/man-with-helmet-working-roof-full-shot_23-2149343662.jpg",
        },
        {
          id: "g3",
          name: "Project 03",
          price: "Renovation",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-nature-aerial-view_23-2151912659.jpg",
        },
        {
          id: "g4",
          name: "Project 04",
          price: "Repair Work",
          imageSrc: "http://img.b2bpic.net/free-photo/back-view-male-musician-roof-top-holding-electric-guitar_23-2148680355.jpg",
        },
        {
          id: "g5",
          name: "Project 05",
          price: "Exterior View",
          imageSrc: "http://img.b2bpic.net/free-photo/full-shot-man-with-paper-bag-bottle_23-2148773372.jpg",
        },
        {
          id: "g6",
          name: "Project 06",
          price: "Final Inspection",
          imageSrc: "http://img.b2bpic.net/free-photo/man-working-roof-with-drill_23-2148748774.jpg",
        },
      ]}
      title="Photo Gallery"
      description="Showcasing our recent high-quality roofing projects."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "Do you provide emergency service?",
          content: "Yes, we provide 24/7 emergency roofing support for urgent needs.",
        },
        {
          id: "f2",
          title: "Are you licensed and insured?",
          content: "Yes, we are fully licensed, bonded, and insured in California.",
        },
        {
          id: "f3",
          title: "How long does a roof installation take?",
          content: "Most residential roof replacements are completed within 2-3 business days.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/medium-shot-people-wearing-helmets_23-2149343655.jpg"
      mediaAnimation="slide-up"
      title="Frequently Asked Questions"
      description="Common questions about our roofing services."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardSeven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "500+",
          title: "Roofs Repaired",
          items: [
            "Residential",
            "Commercial",
          ],
        },
        {
          id: "m2",
          value: "15+",
          title: "Years Active",
          items: [
            "Expertise",
            "Reliability",
          ],
        },
        {
          id: "m3",
          value: "100%",
          title: "Satisfaction Rate",
          items: [
            "Guarantee",
            "Support",
          ],
        },
      ]}
      title="Our Impact"
      description="Proven performance for homeowners in LA."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Get a Free Estimate"
      description="JM Roofing: 1242 E 59th St, Los Angeles, CA 90001 | Phone: +1 323-245-9154"
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Full Name",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Email Address",
          required: true,
        },
        {
          name: "phone",
          type: "tel",
          placeholder: "Phone Number",
          required: true,
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "Details about your roofing request...",
        rows: 4,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/medium-shot-smiley-man-working-roof_23-2149343654.jpg"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        {
          title: "Contact Info",
          items: [
            {
              label: "1242 E 59th St, Los Angeles, CA 90001",
            },
            {
              label: "+1 323-245-9154",
              href: "tel:+13232459154",
            },
            {
              label: "info@jmroofing.com",
              href: "mailto:info@jmroofing.com",
            },
          ],
        },
        {
          title: "Quick Links",
          items: [
            {
              label: "Home",
              href: "#hero",
            },
            {
              label: "Services",
              href: "#services",
            },
            {
              label: "Reviews",
              href: "#reviews",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
      ]}
      bottomLeftText="© 2024 JM Roofing. All rights reserved."
      bottomRightText="Opens 5 AM"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
