import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { contact } from "@/content/site";
import { getIndustry, getProduct, industries, industryHref, productHref } from "@/content/catalogue";
import { PageTitle } from "@/components/sections/page-title";
import { ListRows } from "@/components/sections/list-rows";
import { ImageBand } from "@/components/sections/image-band";
import { CtaBand } from "@/components/sections/cta-band";
import { ChecklistPanel, PageFaqs, RelatedCards, SectionIntro, TileList, type RelatedCard } from "@/components/detail/detail-sections";
import { Breadcrumbs } from "@/components/detail/breadcrumbs";
import { JsonLd, breadcrumbLd, faqLd } from "@/components/detail/json-ld";
import { QuoteAside } from "@/components/detail/quote-aside";
import { pagePhotos } from "@/content/images";

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: PageProps<"/industries/[slug]">): Promise<Metadata> {
  const industry = getIndustry((await params).slug);
  if (!industry) return {};
  const title = `${industry.name} Insurance`;
  return {
    title,
    description: industry.metaDescription,
    alternates: { canonical: industryHref(industry.slug) },
    openGraph: { title: `${title} | Kooo Insurance`, description: industry.metaDescription, images: [industry.image] },
  };
}

export default async function IndustryPage({ params }: PageProps<"/industries/[slug]">) {
  const industry = getIndustry((await params).slug);
  if (!industry) notFound();

  const crumbs = [
    { label: "Industries", href: "/industries" },
    { label: industry.name, href: industryHref(industry.slug) },
  ];

  const transportOptionImages = [
    "/images/photos/transport-opt-1.jpg",
    "/images/photos/transport-opt-2.jpg",
    "/images/photos/transport-opt-3.jpg",
    "/images/photos/transport-opt-4.jpg",
    "/images/photos/transport-opt-5.jpg",
    "/images/photos/transport-opt-6.jpg",
    "/images/photos/transport-opt-7.jpg",
    "/images/photos/transport-opt-8.jpg",
  ];
  const tradesOptionImages = [
    "/images/photos/trades-opt-1.jpg",
    "/images/photos/trades-opt-2.jpg",
    "/images/photos/trades-opt-3.jpg",
    "/images/photos/trades-opt-4.jpg",
    "/images/photos/trades-opt-5.jpg",
    "/images/photos/trades-opt-6.jpg",
    "/images/photos/trades-opt-7.jpg",
    "/images/photos/trades-opt-8.jpg",
  ];
  const professionalOptionImages = [
    "/images/photos/professional-opt-1.jpg",
    "/images/photos/professional-opt-2.jpg",
    "/images/photos/professional-opt-3.jpg",
    "/images/photos/professional-opt-4.jpg",
    "/images/photos/professional-opt-5.jpg",
    "/images/photos/professional-opt-6.jpg",
    "/images/photos/professional-opt-7.jpg",
  ];
  const foodHospitalityOptionImages = [
    "/images/photos/food-hospitality-opt-1.jpg",
    "/images/photos/food-hospitality-opt-2.jpg",
    "/images/photos/food-hospitality-opt-3.jpg",
    "/images/photos/food-hospitality-opt-4.jpg",
    "/images/photos/food-hospitality-opt-5.jpg",
    "/images/photos/food-hospitality-opt-6.jpg",
    "/images/photos/food-hospitality-opt-7.jpg",
  ];
  const groceryRetailOptionImages = [
    "/images/photos/grocery-retail-opt-1.jpg",
    "/images/photos/grocery-retail-opt-2.jpg",
    "/images/photos/grocery-retail-opt-3.jpg",
    "/images/photos/grocery-retail-opt-4.jpg",
    "/images/photos/grocery-retail-opt-5.jpg",
    "/images/photos/grocery-retail-opt-6.jpg",
    "/images/photos/grocery-retail-opt-7.jpg",
    "/images/photos/grocery-retail-opt-8.jpg",
  ];
  const fuelAutomotiveOptionImages = [
    "/images/photos/fuel-automotive-opt-1.jpg",
    "/images/photos/fuel-automotive-opt-2.jpg",
    "/images/photos/fuel-automotive-opt-3.jpg",
    "/images/photos/fuel-automotive-opt-4.jpg",
    "/images/photos/fuel-automotive-opt-5.jpg",
    "/images/photos/fuel-automotive-opt-6.jpg",
    "/images/photos/fuel-automotive-opt-7.jpg",
    "/images/photos/fuel-automotive-opt-8.jpg",
  ];
  const educationOptionImages = [
    "/images/photos/education-opt-1.jpg",
    "/images/photos/education-opt-2.jpg",
    "/images/photos/education-opt-3.jpg",
    "/images/photos/education-opt-4.jpg",
    "/images/photos/education-opt-5.jpg",
  ];
  const insuranceRows = industry.insurance.map((item, i) => ({
    title: item.title,
    description: item.text,
    href: item.product ? productHref(item.product) : undefined,
    image:
      industry.slug === "transport-and-logistics" && transportOptionImages[i]
        ? transportOptionImages[i]
        : industry.slug === "trades-and-construction" && tradesOptionImages[i]
          ? tradesOptionImages[i]
          : industry.slug === "professional-services" && professionalOptionImages[i]
            ? professionalOptionImages[i]
            : industry.slug === "food-and-hospitality" && foodHospitalityOptionImages[i]
              ? foodHospitalityOptionImages[i]
              : industry.slug === "grocery-and-retail" && groceryRetailOptionImages[i]
                ? groceryRetailOptionImages[i]
                : industry.slug === "fuel-and-automotive" && fuelAutomotiveOptionImages[i]
                  ? fuelAutomotiveOptionImages[i]
                  : industry.slug === "education" && educationOptionImages[i]
                    ? educationOptionImages[i]
                    : item.product
                ? getProduct(item.product)?.image
                : undefined,
  }));
  const [whoImg, panelImg, helpImg, faqImg] = pagePhotos(industry.slug, 4, [industry.image]);

  const productCards: RelatedCard[] = [...new Set(industry.insurance.flatMap((i) => (i.product ? [i.product] : [])))]
    .slice(0, 4)
    .flatMap((slug, idx) => {
      const p = getProduct(slug);
      const image =
        industry.slug === "transport-and-logistics" && transportOptionImages[idx]
          ? transportOptionImages[idx]
          : industry.slug === "trades-and-construction" && tradesOptionImages[idx]
            ? tradesOptionImages[idx]
            : industry.slug === "professional-services" && professionalOptionImages[idx]
              ? professionalOptionImages[idx]
              : industry.slug === "food-and-hospitality" && foodHospitalityOptionImages[idx]
                ? foodHospitalityOptionImages[idx]
                : industry.slug === "grocery-and-retail" && groceryRetailOptionImages[idx]
                  ? groceryRetailOptionImages[idx]
                  : industry.slug === "fuel-and-automotive" && fuelAutomotiveOptionImages[idx]
                    ? fuelAutomotiveOptionImages[idx]
                    : industry.slug === "education" && educationOptionImages[idx]
                      ? educationOptionImages[idx]
                      : p?.image;
      return p && image ? [{ title: p.name, text: p.summary, href: productHref(p.slug), image, tag: "Insurance" }] : [];
    });
  const industryCards: RelatedCard[] = industry.relatedIndustries.flatMap((slug) => {
    const i = getIndustry(slug);
    return i ? [{ title: i.name, text: i.summary, href: industryHref(i.slug), image: i.image, tag: "Industry" }] : [];
  });

  return (
    <>
      <JsonLd data={[breadcrumbLd(crumbs), ...(industry.faqs.length ? [faqLd(industry.faqs)] : [])]} />
      <Breadcrumbs items={crumbs} />
      <PageTitle
        words={industry.titleWords}
        heading={`${industry.name} Insurance`}
        intro={industry.intro}
        image={
          industry.slug === "trades-and-construction"
            ? "/images/photos/trades-hero.jpg"
            : industry.slug === "professional-services"
              ? "/images/photos/professional-hero.jpg"
              : industry.slug === "food-and-hospitality"
                ? "/images/photos/food-hospitality-hero.jpg"
                : industry.slug === "grocery-and-retail"
                  ? "/images/photos/grocery-retail-hero.jpg"
                  : industry.slug === "education"
                    ? "/images/photos/education-training-hero.jpg"
                    : industry.image
        }
        tags={["Industry insurance", "Australia-wide", "General advice and broking"]}
      />

      <TileList
        title="Who this page is for"
        text="Businesses and organisations we work with in this industry include:"
        items={industry.audiences}
        image={
          industry.slug === "transport-and-logistics"
            ? "/images/photos/transport-who-main.jpg"
            : industry.slug === "trades-and-construction"
              ? "/images/photos/trades-who-main.jpg"
              : industry.slug === "professional-services"
                ? "/images/photos/professional-who-main.jpg"
                : industry.slug === "food-and-hospitality"
                  ? "/images/photos/food-hospitality-who-main.jpg"
                  : industry.slug === "grocery-and-retail"
                    ? "/images/photos/grocery-retail-who-main.jpg"
                    : industry.slug === "fuel-and-automotive"
                      ? "/images/photos/fuel-automotive-who-main.jpg"
                      : industry.slug === "education"
                        ? "/images/photos/education-training-who-main.jpg"
                        : whoImg
        }
        itemImages={
          industry.slug === "transport-and-logistics"
            ? [
              "/images/photos/transport-who-1.jpg",
              "/images/photos/transport-who-2.jpg",
              "/images/photos/transport-who-3.jpg",
              "/images/photos/transport-who-4.jpg",
              "/images/photos/transport-who-5.jpg",
            ]
            : industry.slug === "trades-and-construction"
              ? [
                "/images/photos/trades-who-1.jpg",
                "/images/photos/trades-who-2.jpg",
                "/images/photos/trades-who-3.jpg",
                "/images/photos/trades-who-4.jpg",
                "/images/photos/trades-who-5.jpg",
                "/images/photos/trades-who-6.jpg",
              ]
              : industry.slug === "professional-services"
                ? [
                  "/images/photos/professional-who-1.jpg",
                  "/images/photos/professional-who-2.jpg",
                  "/images/photos/professional-who-3.jpg",
                  "/images/photos/professional-who-4.jpg",
                  "/images/photos/professional-who-5.jpg",
                ]
                : industry.slug === "food-and-hospitality"
                  ? [
                    "/images/photos/food-hospitality-who-1.jpg",
                    "/images/photos/food-hospitality-who-2.jpg",
                    "/images/photos/food-hospitality-who-3.jpg",
                    "/images/photos/food-hospitality-who-4.jpg",
                    "/images/photos/food-hospitality-who-5.jpg",
                    "/images/photos/food-hospitality-who-6.jpg",
                  ]
                  : industry.slug === "grocery-and-retail"
                    ? [
                      "/images/photos/grocery-retail-who-1.jpg",
                      "/images/photos/grocery-retail-who-2.jpg",
                      "/images/photos/grocery-retail-who-3.jpg",
                      "/images/photos/grocery-retail-who-4.jpg",
                      "/images/photos/grocery-retail-who-5.jpg",
                    ]
                    : industry.slug === "fuel-and-automotive"
                      ? [
                        "/images/photos/fuel-automotive-who-1.jpg",
                        "/images/photos/fuel-automotive-who-2.jpg",
                        "/images/photos/fuel-automotive-who-3.jpg",
                        "/images/photos/fuel-automotive-who-4.jpg",
                        "/images/photos/fuel-automotive-who-5.jpg",
                        "/images/photos/fuel-automotive-who-6.jpg",
                      ]
                      : industry.slug === "education"
                        ? [
                          "/images/photos/education-training-who-1.jpg",
                          "/images/photos/education-training-who-2.jpg",
                          "/images/photos/education-training-who-3.jpg",
                          "/images/photos/education-training-who-4.jpg",
                        ]
                        : undefined
        }
        itemDetails={
          industry.slug === "transport-and-logistics"
            ? [
              "Single-truck operators protecting their prime mover, trailer, income downtime, and public liability on Australian roads.",
              "Multi-vehicle transport companies managing commercial motor fleets, driver cover, and streamlined single-policy renewals.",
              "Parcel, express, and last-mile delivery operators covered for vans, goods in transit, and third-party liability.",
              "Freight forwarders and supply-chain operators safeguarding cargo, warehousing, and contractual transit risks.",
              "Regional and interstate carriers protected against cargo loss, vehicle damage, and loading-bay incidents.",
            ]
            : industry.slug === "trades-and-construction"
              ? [
                "Licensed electricians and sparkies covered for public liability, tools, test equipment, and commercial utes.",
                "Plumbers, gasfitters, and drainers protected against accidental property damage, faulty workmanship, and tool theft.",
                "Carpenters, joiners, and cabinetmakers insuring workshops, portable power tools, and on-site liability.",
                "Residential and commercial builders managing contract works, builders warranty, plant, and subcontractor risks.",
                "Scaffolders, roofers, and height-access specialists covered for structural assembly, fall risks, and public liability.",
                "Project managers and site supervisors protecting multi-trade builds, compliance, and principal-controlled contracts.",
              ]
                : industry.slug === "professional-services"
                  ? [
                    "Management, business, and strategy consultants covered for professional indemnity, advice errors, and client claims.",
                    "Engineers, architects, and project designers protected for design liability, site inspections, and contract requirements.",
                    "Accountants, bookkeepers, and financial advisers safeguarding client records, tax advice, and statutory compliance.",
                    "IT consultants, software developers, and tech agencies covered for cyber risks, data breaches, and service delivery.",
                    "Legal, marketing, HR, and specialist advisory firms protected against client disputes, office risks, and liability.",
                  ]
                  : industry.slug === "grocery-and-retail"
                    ? [
                      "Independent grocers and fresh food stores protecting stock, refrigeration, shopfronts, and customer liability.",
                      "Supermarkets managing high foot traffic, cold-chain spoilage, glass breakage, and multi-aisle property risks.",
                      "Convenience stores and corner shops covered for extended trading hours, theft, cash, and everyday liability.",
                      "Specialty retail shops safeguarding fit-outs, display stock, point-of-sale equipment, and product liability.",
                      "Shopping centres and retail landlords insuring shared buildings, common areas, and public liability.",
                    ]
                    : industry.slug === "fuel-and-automotive"
                      ? [
                        "Service stations and fuel forecourts protecting pumps, canopies, convenience stock, and environmental risks.",
                        "Independent mechanics covered for vehicles in care, faulty workmanship, tools, and workshop liability.",
                        "Automotive repair and service workshops insuring hoists, diagnostic gear, customer vehicles, and premises.",
                        "New and used car dealerships safeguarding showroom stock, test drives, transit, and statutory liability.",
                        "Automatic and hand car washes covered for equipment breakdown, water damage, and customer vehicle claims.",
                        "Car detailing and paint-protection specialists protected against surface damage, chemicals, and liability.",
                      ]
                      : undefined
        }
      />


      <section className="relative z-10 px-6 pb-24 md:px-8 md:pb-32">
        <SectionIntro title="Activities and risks" text="Everyday activities in this industry and the risks that can come with them." className="mb-10" />
        <ListRows items={industry.risks.map((r) => ({ title: r.title, description: r.text }))} />
      </section>

      <ImageBand
        image={
          industry.slug === "transport-and-logistics"
            ? "/images/photos/transport-how-kooo-helps.jpg"
            : industry.slug === "trades-and-construction"
              ? "/images/photos/trades-how-kooo-helps.jpg"
              : industry.slug === "professional-services"
                ? "/images/photos/professional-how-kooo-helps.jpg"
                : industry.slug === "food-and-hospitality"
                  ? "/images/photos/food-hospitality-how-kooo-helps.jpg"
                  : industry.slug === "grocery-and-retail"
                    ? "/images/photos/grocery-retail-how-kooo-helps.jpg"
                    : industry.slug === "fuel-and-automotive"
                      ? "/images/photos/fuel-automotive-how-kooo-helps.jpg"
                      : industry.slug === "education"
                        ? "/images/photos/education-training-how-kooo-helps.jpg"
                        : helpImg
        }
        title="How Kooo helps"
        text={industry.howWeHelp}
        link={{ label: "Claims support", href: "/claims" }}
      />

      <section className="relative z-10 px-6 py-24 md:px-8 md:py-32">
        <SectionIntro
          title="Insurance options"
          text="Cover commonly considered in this industry. Select an option to read more about the insurance itself."
          className="mb-10"
        />
        <ListRows items={insuranceRows} />
      </section>

      <ChecklistPanel
        image={panelImg}
        columns={[
          { title: "Things to consider", items: industry.considerations },
          { title: "Information for a quote", intro: "It helps to have these ready. If you don’t have everything, contact us anyway.", items: industry.quoteInfo },
        ]}
      />

      <PageFaqs
        items={industry.faqs}
        image={
          industry.slug === "transport-and-logistics"
            ? "/images/photos/transport-faqs.jpg"
            : industry.slug === "trades-and-construction"
              ? "/images/photos/trades-faqs.jpg"
              : industry.slug === "professional-services"
                ? "/images/photos/professional-faq.jpg"
                : industry.slug === "food-and-hospitality"
                  ? "/images/photos/food-hospitality-faq.jpg"
                  : industry.slug === "grocery-and-retail"
                    ? "/images/photos/grocery-retail-faq.jpg"
                    : industry.slug === "fuel-and-automotive"
                      ? "/images/photos/fuel-automotive-faq.jpg"
                      : faqImg
        }
      />

      <RelatedCards title="Insurance for this industry" cards={productCards} />
      <RelatedCards title="Related industries" cards={industryCards} />

      <CtaBand
        title={`Talk to us about ${industry.name.toLowerCase()} insurance`}
        text="Tell us about your business and what you’d like to insure. We’ll talk through the options available. Information on this page is general in nature and doesn’t take your objectives, financial situation or needs into account."
        label={`Call ${contact.phone}`}
        href={contact.phoneHref}
        aside={<QuoteAside insuranceType={`${industry.name} insurance`} />}
      />
    </>
  );
}
