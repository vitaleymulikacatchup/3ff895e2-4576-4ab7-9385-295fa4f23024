"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleMinimal from '@/components/navbar/NavbarStyleMinimal';
import HeroOverlay from '@/components/sections/hero/HeroOverlay';
import SplitAbout from '@/components/sections/about/SplitAbout';
import FeatureCardOne from '@/components/sections/feature/FeatureCardOne';
import PricingCardTwo from '@/components/sections/pricing/PricingCardTwo';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import FaqBase from '@/components/sections/faq/FaqBase';
import ContactCenterForm from '@/components/sections/contact/ContactCenterForm';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import { Award, CheckCircle, Clock, DollarSign, HelpCircle, Leaf, MapPin, MessageCircle, Shield, Star, Users, Wrench } from 'lucide-react';

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="icon-arrow"
      defaultTextAnimation="entrance-slide"
      borderRadius="soft"
      contentWidth="small"
      sizing="medium"
      background="dotGrid"
      cardStyle="glass-flat"
      primaryButtonStyle="gradient"
      secondaryButtonStyle="minimal"
      showBlurBottom={true}
    >
      <div id="nav" data-section="nav">
        <NavbarStyleMinimal
          logoSrc="https://pixabay.com/get/gf477b69f2ba424ee9afc0d61bc1005803c8e93d86f25a3d60f9d441b24a48003704b82734b496158d14bedd47d6ee1246a636eadd5c6211d2be97118d5be862e_1280.jpg"
          logoAlt="Crystal Clean Windows"
          brandName="Crystal Clean Windows"
          button={{
            text: "Book Now",
            href: "contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroOverlay
          title="Crystal Clear Views Every Time"
          description="Professional window washing services in San Clemente, CA. Book online, get instant quotes, and enjoy sparkling clean windows with our eco-friendly cleaning solutions."
          tag="Serving San Clemente"
          tagIcon={MapPin}
          imageSrc="https://pixabay.com/get/g82708a7f7041e8be3005e00f760861ccfc4cc28f3d9533abac451dffc6168711dcdc260a0c36d66f0204049bc78cbb6349bc07018683bc8e20c059a10e7e6bbe_1280.jpg"
          imageAlt="Professional window cleaning in San Clemente"
          textPosition="bottom-left"
          showBlur={true}
          showDimOverlay={true}
          buttons={[
            {
              text: "Get Quote",
              href: "contact"
            },
            {
              text: "Our Services",
              href: "services"
            }
          ]}
        />
      </div>

      <div id="about" data-section="about">
        <SplitAbout
          title="Why Choose Crystal Clean Windows"
          description="Family-owned and operated since 2015, we bring professional window cleaning services to homes and businesses throughout San Clemente. Our experienced team uses eco-friendly solutions and modern equipment to deliver spotless results every time."
          tag="About Us"
          tagIcon={Users}
          imagePosition="right"
          imageSrc="https://pixabay.com/get/g8e7df0aab5a3f3f253662c7ddc482c629d6af600cc3fac459a856da07a7e00f46b55c18e7176c4b1f0892e5223ddb040351ed080f8af4ebc98df84ef46d457fe_1280.jpg"
          imageAlt="Professional window cleaner at work"
          bulletPoints={[
            {
              title: "Licensed & Insured",
              description: "Fully licensed, bonded, and insured for your peace of mind",
              icon: Shield
            },
            {
              title: "Eco-Friendly Solutions",
              description: "Safe, biodegradable cleaning products that protect your family and environment",
              icon: Leaf
            },
            {
              title: "100% Satisfaction Guarantee",
              description: "Not happy with our work? We'll return within 24 hours to make it right",
              icon: CheckCircle
            },
            {
              title: "Flexible Scheduling",
              description: "Same-day service available with convenient online booking system",
              icon: Clock
            }
          ]}
          buttons={[
            {
              text: "Learn More",
              href: "about"
            }
          ]}
        />
      </div>

      <div id="services" data-section="services">
        <FeatureCardOne
          title="Our Professional Services"
          description="Comprehensive window cleaning and exterior maintenance services for residential and commercial properties in San Clemente"
          tag="Services"
          tagIcon={Wrench}
          features={[
            {
              title: "Residential Window Cleaning",
              description: "Interior and exterior window cleaning for homes, condos, and apartments. Includes screens, sills, and frames.",
              imageSrc: "https://pixabay.com/get/g07c5edbf73b80d62e106eba3968e8c5dead1d543a03c440bcd48fe4e42f8a0d0521335340821fb0fe3edefbf38f1f3a25bd6835712eb70cf720345044360f1dc_1280.jpg",
              imageAlt: "Residential window cleaning service",
              button: {
                text: "Book Service",
                href: "contact"
              }
            },
            {
              title: "Commercial Window Cleaning",
              description: "Professional storefront and office building window cleaning. Regular maintenance plans available.",
              imageSrc: "https://pixabay.com/get/gbac9242869bd7144c6a4eac1e0d02673444881445b8d20a46e169b90bcaf372a8cec0e63caeab1d6baa223340f48ae3105821635e0228b9003e0da1d990460e9_1280.jpg",
              imageAlt: "Commercial building window cleaning",
              button: {
                text: "Get Quote",
                href: "contact"
              }
            },
            {
              title: "Pressure Washing",
              description: "Driveways, walkways, patios, and building exteriors. Complete your property's clean appearance.",
              imageSrc: "https://pixabay.com/get/g40517e49bcb8ddd1487e5759717dec5ae3ffb4544207c54f19c85ef38219fea23d75cd0a39ca6aa847a125fe93675e3e552605ff26b8395cddb67defc175d46f_1280.jpg",
              imageAlt: "Pressure washing service",
              button: {
                text: "Learn More",
                href: "contact"
              }
            }
          ]}
        />
      </div>

      <div id="pricing" data-section="pricing">
        <PricingCardTwo
          title="Simple, Transparent Pricing"
          description="Choose the service that fits your needs. All prices include eco-friendly cleaning solutions and satisfaction guarantee."
          tag="Pricing"
          tagIcon={DollarSign}
          plans={[
            {
              id: "residential-basic",
              badge: "Most Popular",
              badgeIcon: Star,
              price: "Starting at $89",
              subtitle: "Perfect for single-family homes",
              buttons: [
                {
                  text: "Book Now",
                  href: "contact"
                },
                {
                  text: "Get Custom Quote",
                  href: "contact"
                }
              ],
              features: [
                "Exterior window cleaning",
                "Screen cleaning included",
                "Sill and frame cleaning",
                "Satisfaction guarantee",
                "Same-day booking available"
              ]
            },
            {
              id: "residential-premium",
              badge: "Best Value",
              badgeIcon: Award,
              price: "Starting at $149",
              subtitle: "Complete interior & exterior service",
              buttons: [
                {
                  text: "Book Now",
                  href: "contact"
                },
                {
                  text: "Get Custom Quote",
                  href: "contact"
                }
              ],
              features: [
                "Interior & exterior cleaning",
                "Screen removal & cleaning",
                "Window track cleaning",
                "Mirror cleaning included",
                "Monthly maintenance discounts"
              ]
            }
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardOne
          title="What Our Customers Say"
          description="Don't just take our word for it. See what San Clemente residents and businesses say about our window cleaning services."
          tag="Reviews"
          tagIcon={MessageCircle}
          testimonials={[
            {
              id: "1",
              name: "Sarah Martinez",
              role: "Homeowner",
              company: "San Clemente Resident",
              rating: 5,
              imageSrc: "https://pixabay.com/get/g47c8899a512e32cabd37fdb68b15fd08ffa72e47fcc6a58f564d15dc44e7c784dec9417f44ac9ae0de67e31b36b7196ba8b530d3b1d81e46b044838533cb9f5d_1280.jpg",
              imageAlt: "Sarah Martinez testimonial",
              text: "Crystal Clean Windows exceeded our expectations! They transformed our home's windows and the results are amazing. Professional, reliable, and eco-friendly service."
            },
            {
              id: "2",
              name: "Mike Johnson",
              role: "Store Manager",
              company: "Downtown Boutique",
              rating: 5,
              imageSrc: "https://pixabay.com/get/gc60da790b03608626b5e6f5d44d24c3a74778e71d3e703ea4f286eac87dd81e07557f9b403ecb636d33c7b3701e1d11ecf2e2c9f329062dcf0833a724662130e_1280.jpg",
              imageAlt: "Mike Johnson testimonial",
              text: "As a business owner, first impressions matter. Crystal Clean Windows keeps our storefront sparkling and our customers notice the difference. Highly recommend!"
            },
            {
              id: "3",
              name: "Lisa Chen",
              role: "Property Manager",
              company: "Coastal Properties",
              rating: 5,
              imageSrc: "https://pixabay.com/get/g159ef94e402891ec49031adc6cbf23ce3dfea0f501768239bcdd2cf5499fc41067b758ce09205778f7e1618bc624bb9f70354ad266471ba61c7145057622b959_1280.jpg",
              imageAlt: "Lisa Chen testimonial",
              text: "Managing multiple properties means I need reliable service providers. Crystal Clean Windows delivers consistent quality and their maintenance plans save us time and money."
            },
            {
              id: "4",
              name: "Robert Davis",
              role: "Homeowner",
              company: "San Clemente Hills",
              rating: 5,
              imageSrc: "https://pixabay.com/get/g5984227f90430c9621f3375a9d265e6e0350b49daecf1dec86fee011b7b51e431c719df9b8dd54bcea342b11b551e884438f1e694252ebfd911961d4f9411fc7_1280.jpg",
              imageAlt: "Robert Davis testimonial",
              text: "The team at Crystal Clean Windows is fantastic! Same-day service, eco-friendly products, and our windows have never looked better. Worth every penny!"
            }
          ]}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqBase
          title="Frequently Asked Questions"
          description="Find answers to common questions about our window cleaning services, pricing, and scheduling."
          tag="FAQ"
          tagIcon={HelpCircle}
          faqs={[
            {
              id: "1",
              title: "How do I book an appointment?",
              content: "Simply fill out our online booking form or call us directly. We offer same-day service and flexible scheduling to fit your needs."
            },
            {
              id: "2",
              title: "Do you provide free estimates?",
              content: "Yes! We provide free, no-obligation quotes for all residential and commercial properties. Contact us today for your personalized estimate."
            },
            {
              id: "3",
              title: "Are you licensed and insured?",
              content: "Absolutely. We are fully licensed, bonded, and insured. Our insurance covers both general liability and workers' compensation for your complete peace of mind."
            },
            {
              id: "4",
              title: "What cleaning products do you use?",
              content: "We use eco-friendly, biodegradable cleaning solutions that are safe for your family, pets, and the environment while delivering streak-free results."
            },
            {
              id: "5",
              title: "How often should I have my windows cleaned?",
              content: "For residential properties, we recommend every 2-3 months. Commercial properties typically benefit from monthly cleaning. We offer maintenance plans with discounted rates."
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCenterForm
          title="Get Your Free Quote Today"
          description="Ready for sparkling clean windows? Fill out the form below and we'll get back to you within 2 hours with a personalized quote."
          inputs={[
            {
              name: "name",
              type: "text",
              placeholder: "Your Name",
              required: true
            },
            {
              name: "email",
              type: "email",
              placeholder: "Email Address",
              required: true
            },
            {
              name: "phone",
              type: "tel",
              placeholder: "Phone Number",
              required: true
            },
            {
              name: "address",
              type: "text",
              placeholder: "Property Address",
              required: true
            },
            {
              name: "serviceType",
              type: "text",
              placeholder: "Service Type (Residential/Commercial)",
              required: true
            }
          ]}
          textarea={{
            name: "message",
            placeholder: "Tell us about your window cleaning needs, number of windows, special requirements, etc.",
            rows: 5,
            required: false
          }}
          buttonText="Get My Quote"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoEmphasis
          logoText="Crystal Clean Windows"
          columns={[
            {
              items: [
                {
                  label: "Home",
                  href: "hero"
                },
                {
                  label: "About",
                  href: "about"
                },
                {
                  label: "Services",
                  href: "services"
                }
              ]
            },
            {
              items: [
                {
                  label: "Pricing",
                  href: "pricing"
                },
                {
                  label: "Contact",
                  href: "contact"
                },
                {
                  label: "Get Quote",
                  href: "contact"
                }
              ]
            },
            {
              items: [
                {
                  label: "FAQ",
                  href: "faq"
                },
                {
                  label: "Reviews",
                  href: "testimonials"
                },
                {
                  label: "Book Now",
                  href: "contact"
                }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}