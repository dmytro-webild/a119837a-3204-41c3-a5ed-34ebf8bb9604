"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import HeroBillboardScroll from '@/components/sections/hero/HeroBillboardScroll';
import TextAbout from '@/components/sections/about/TextAbout';
import FeatureCardTwentySix from '@/components/sections/feature/FeatureCardTwentySix';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import ContactFaq from '@/components/sections/contact/ContactFaq';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import { ArrowRight, MapPin } from 'lucide-react';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="bounce-effect"
      defaultTextAnimation="reveal-blur"
      borderRadius="pill"
      contentWidth="mediumSmall"
      sizing="largeSmallSizeMediumTitles"
      background="grid"
      cardStyle="glass-depth"
      primaryButtonStyle="radial-glow"
      secondaryButtonStyle="radial-glow"
      headingFontWeight="extrabold"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleFullscreen
          brandName="Riyansh Cafe"
          navItems={[
            { name: "Home", id: "hero" },
            { name: "About", id: "about" },
            { name: "Menu", id: "features" },
            { name: "Testimonials", id: "testimonials" },
            { name: "Contact", id: "contact" }
          ]}
          bottomLeftText="Open Daily 7AM - 9PM"
          bottomRightText="hello@riyanshcafe.com"
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardScroll
          tag="Welcome to Riyansh Cafe"
          tagAnimation="slide-up"
          title="Artisanal Coffee & Crafted Moments"
          description="Experience the finest specialty coffee and freshly baked pastries in a welcoming atmosphere designed for coffee lovers and community seekers."
          background={{ variant: "canvas-reveal" }}
          imageSrc="http://img.b2bpic.net/free-photo/young-woman-wearing-embroidered-shirt_23-2149394271.jpg"
          imageAlt="Artisanal coffee setup at Riyansh Cafe"
          buttons={[
            { text: "Explore Menu", href: "#features" },
            { text: "Visit Us", href: "#contact" }
          ]}
          buttonAnimation="slide-up"
          className="hero-section-riyansh"
        />
      </div>

      <div id="about" data-section="about">
        <TextAbout
          tag="About Riyansh Cafe"
          tagAnimation="slide-up"
          title="Celebrating the Art of Coffee Since Day One. We source premium beans from ethical farms worldwide and roast them fresh to bring out their unique character. Our baristas are passionate craftspeople dedicated to creating the perfect cup for every visitor."
          useInvertedBackground={false}
          buttons={[
            { text: "Learn Our Story", href: "#contact" },
            { text: "Meet the Team", href: "#testimonials" }
          ]}
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardTwentySix
          title="Our Signature Offerings"
          description="From single-origin espressos to handcrafted pastries, discover what makes Riyansh Cafe special"
          tag="Menu Highlights"
          tagAnimation="slide-up"
          features={[
            {
              title: "Premium Espresso",              description: "Single-origin espresso shots from micro-roasted beans, perfectly pulled by our expert baristas",              imageSrc: "http://img.b2bpic.net/free-photo/cookies-fresh-coffee-made-from-coffee-beans_23-2148326705.jpg",              imageAlt: "Premium espresso preparation",              buttonIcon: ArrowRight,
              buttonHref: "#contact"
            },
            {
              title: "Artisan Pastries",              description: "Freshly baked croissants, sourdough, and seasonal treats made with the finest ingredients daily",              imageSrc: "http://img.b2bpic.net/free-photo/strawberry-smoothie-with-two-fresh-pastries-placed-stone-table_2831-8226.jpg",              imageAlt: "Fresh artisan pastries",              buttonIcon: ArrowRight,
              buttonHref: "#contact"
            },
            {
              title: "Cozy Ambiance",              description: "A warm, welcoming space designed for coffee lovers to relax, work, or connect with friends",              imageSrc: "http://img.b2bpic.net/free-photo/best-friends-coffee-shop_329181-8510.jpg",              imageAlt: "Cafe ambiance and seating",              buttonIcon: ArrowRight,
              buttonHref: "#contact"
            },
            {
              title: "Perfect for Work",              description: "High-speed WiFi, comfortable seating, and excellent coffee make us the ideal remote work spot",              imageSrc: "http://img.b2bpic.net/free-photo/person-using-laptop-near-coffee-tablet_23-2147768825.jpg",              imageAlt: "Cafe workspace setup",              buttonIcon: ArrowRight,
              buttonHref: "#contact"
            }
          ]}
          textboxLayout="default"
          useInvertedBackground={false}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardThirteen
          title="What Our Customers Say"
          description="Join hundreds of satisfied coffee enthusiasts who have made Riyansh Cafe their favorite destination"
          tag="Customer Stories"
          tagAnimation="slide-up"
          testimonials={[
            {
              id: "1",              name: "Priya Sharma",              handle: "@priya_coffee_lover",              testimonial: "The best espresso in the city! The baristas really know their craft. I come here every morning and never miss a day.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/portrait-waitress-standing-counter_1170-668.jpg",              imageAlt: "Priya Sharma"
            },
            {
              id: "2",              name: "Arjun Patel",              handle: "@remote_worker_arjun",              testimonial: "Perfect workspace with excellent WiFi and amazing coffee. I get more done here than anywhere else!",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/face-happy-male-executive-looking-camera-smiling_1262-14920.jpg",              imageAlt: "Arjun Patel"
            },
            {
              id: "3",              name: "Neha Gupta",              handle: "@neha_baker",              testimonial: "The pastries are absolutely divine! Fresh every morning and pairs perfectly with their specialty lattes.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/brunette-girl-giving-thumb-up_23-2147650951.jpg",              imageAlt: "Neha Gupta"
            },
            {
              id: "4",              name: "Rahul Verma",              handle: "@rahul_entrepreneur",              testimonial: "Great atmosphere, friendly staff, and consistently excellent coffee. This is my go-to cafe for meetings!",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/girl-coffee-room_1398-784.jpg",              imageAlt: "Rahul Verma"
            },
            {
              id: "5",              name: "Anjali Khanna",              handle: "@anjali_student",              testimonial: "The ambiance is so welcoming and the coffee keeps me energized during study sessions. Highly recommend!",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/happy-pretty-young-woman-showing-thumb-up-park_1262-20240.jpg",              imageAlt: "Anjali Khanna"
            },
            {
              id: "6",              name: "Vikram Singh",              handle: "@vikram_creative",              testimonial: "A hidden gem! The baristas understand coffee culture and always surprise me with their drink recommendations.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/real-professional-smiling-businesswoman-looking-confident-determined-face-expression-standing-suit-white-background_1258-123234.jpg",              imageAlt: "Vikram Singh"
            }
          ]}
          showRating={true}
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
          carouselMode="buttons"
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqDouble
          title="Frequently Asked Questions"
          description="Find answers to common questions about Riyansh Cafe"
          tag="FAQ"
          tagAnimation="slide-up"
          faqs={[
            {
              id: "1",              title: "What are your operating hours?",              content: "We're open daily from 7:00 AM to 9:00 PM. We're closed only on major national holidays. Come by any time to enjoy our premium coffee and pastries!"
            },
            {
              id: "2",              title: "Do you offer WiFi for remote work?",              content: "Absolutely! We offer high-speed WiFi and comfortable seating perfect for remote work. We also have charging outlets at most tables. Feel free to settle in with your laptop!"
            },
            {
              id: "3",              title: "Are your pastries vegan-friendly?",              content: "We offer several vegan pastry options daily. Please ask our staff about vegan choices or check our menu board for daily selections with vegan indicators."
            },
            {
              id: "4",              title: "Can I order coffee in bulk for events?",              content: "Yes! We offer catering services for events and corporate orders. Please contact us at least 48 hours in advance to discuss your requirements."
            },
            {
              id: "5",              title: "Do you have a loyalty program?",              content: "We're launching our loyalty program soon! Sign up for our email list to be notified when it's available. Members will enjoy exclusive discounts and special offerings."
            },
            {
              id: "6",              title: "What coffee beans do you use?",              content: "We source premium, ethically-sourced beans from specialty farms worldwide. We rotate our single-origin selections seasonally to bring you the best flavors year-round."
            }
          ]}
          textboxLayout="default"
          useInvertedBackground={false}
          faqsAnimation="slide-up"
          animationType="smooth"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactFaq
          ctaTitle="Ready for Your Perfect Cup?"
          ctaDescription="Visit Riyansh Cafe today and discover why we're the favorite destination for coffee lovers and community seekers."
          ctaButton={{ text: "Get Directions", href: "https://maps.google.com" }}
          ctaIcon={MapPin}
          useInvertedBackground={false}
          animationType="slide-up"
          faqs={[
            {
              id: "1",              title: "Where is Riyansh Cafe located?",              content: "We're centrally located in the heart of the city, easily accessible by public transport. Visit our contact section for exact address and directions."
            },
            {
              id: "2",              title: "Do you accept card payments?",              content: "Yes, we accept all major credit and debit cards, UPI payments, and digital wallets. We also accept cash. Payment is quick and secure."
            },
            {
              id: "3",              title: "Can I reserve seating in advance?",              content: "We operate on a first-come, first-served basis for regular customers. For large groups or special events, please contact us at hello@riyanshcafe.com."
            },
            {
              id: "4",              title: "Do you have outdoor seating?",              content: "Yes! We have a beautiful outdoor patio with comfortable seating. Perfect for enjoying our coffee with a view, especially during pleasant weather."
            }
          ]}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoEmphasis
          logoText="Riyansh Cafe"
          columns={[
            {
              items: [
                { label: "Home", href: "#hero" },
                { label: "About", href: "#about" },
                { label: "Menu", href: "#features" }
              ]
            },
            {
              items: [
                { label: "Testimonials", href: "#testimonials" },
                { label: "FAQ", href: "#faq" },
                { label: "Contact", href: "#contact" }
              ]
            },
            {
              items: [
                { label: "Instagram", href: "https://instagram.com" },
                { label: "Facebook", href: "https://facebook.com" },
                { label: "Twitter", href: "https://twitter.com" }
              ]
            },
            {
              items: [
                { label: "Privacy Policy", href: "#" },
                { label: "Terms of Service", href: "#" },
                { label: "Cookie Policy", href: "#" }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}
