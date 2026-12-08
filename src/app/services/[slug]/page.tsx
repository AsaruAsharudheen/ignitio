import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ArrowRight, ArrowLeft, ShieldCheck, Zap, Sparkles } from "lucide-react";
import BackgroundAnimation from "@/components/BackgroundAnimation";
import { servicesData, ServiceItem } from "@/lib/data";

interface ServiceDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return servicesData.map((service) => ({
    slug: service.slug,
  }));
}

export default async function ServiceDetailPage({ params }: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  return (
    <div className="relative min-h-screen bg-[#F8FBFB] py-20 px-6 md:px-12 overflow-hidden">
      <BackgroundAnimation />
      <div className="max-w-7xl mx-auto relative z-10">

        {/* Back navigation */}
        <div className="mb-10">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs font-bold text-gray-500 hover:text-[#008D9B] uppercase tracking-wider transition-colors"
          >
            <ArrowLeft size={14} /> Back to All Services
          </Link>
        </div>

        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          <div className="lg:col-span-7">
            <div className="inline-block text-[#008D9B] text-xs font-bold tracking-widest uppercase mb-4">
              Division {service.num} &bull; IGNITIO Solutions
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-[#07171C] leading-[1.15] mb-6">
              {service.category}
            </h1>
            <p className="text-lg font-semibold text-[#008D9B] mb-4">
              {service.tagline}
            </p>
            <p className="text-base text-gray-600 leading-relaxed mb-8">
              {service.fullDesc}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#008D9B] text-white font-bold text-xs tracking-wider uppercase rounded-full hover:bg-[#07171C] transition-all shadow-md shadow-[#008D9B]/20"
              >
                Inquire For This Service <ArrowRight size={14} />
              </Link>
              <a
                href="tel:+918606006909"
                className="inline-flex items-center gap-2 px-6 py-3.5 border border-gray-200 text-[#07171C] font-bold text-xs tracking-wider uppercase rounded-full hover:bg-gray-100 transition-all"
              >
                Call +91 8606 006 909
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative h-[360px] sm:h-[440px] rounded-3xl overflow-hidden shadow-2xl border border-gray-100">
              <Image
                src={service.heroImage}
                alt={service.category}
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07171C]/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="text-xs font-bold text-[#FDB813] uppercase tracking-wider">
                  Guaranteed Execution
                </span>
                <p className="text-lg font-bold">Driven by data, creativity, and industry standards.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Sections Breakdown */}
        <div className="mb-24">
          <div className="max-w-2xl mb-12">
            <div className="text-xs font-bold text-[#008D9B] uppercase tracking-widest mb-2">
              Capabilities Breakdown
            </div>
            <h2 className="text-3xl font-black text-[#07171C]">
              What We Deliver In {service.category}
            </h2>
          </div>

          <div className={`grid grid-cols-1 md:grid-cols-2 ${service.detailedSections.length === 4 ? "" : "lg:grid-cols-3"} gap-8`}>
            {service.detailedSections.map((sec, i) => (
              <div
                key={i}
                className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-lg transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#008D9B]/10 text-[#008D9B] font-black text-sm flex items-center justify-center mb-6">
                    0{i + 1}
                  </div>
                  <h3 className="text-xl font-bold text-[#07171C] mb-4">
                    {sec.heading}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-6">
                    {sec.content}
                  </p>
                </div>

                <div className="border-t border-gray-100 pt-5">
                  <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">
                    Key Deliverables
                  </div>
                  <ul className="space-y-2">
                    {sec.points.map((pt, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-2 text-xs font-medium text-[#07171C]">
                        <CheckCircle2 size={13} className="text-[#008D9B] shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Deliverables & Business Benefits (2 columns) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-24">
          {/* Deliverables */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-gray-100 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-teal-50 text-[#008D9B] flex items-center justify-center">
                <ShieldCheck size={20} />
              </div>
              <h3 className="text-xl font-bold text-[#07171C]">Tangible Deliverables</h3>
            </div>
            <p className="text-xs sm:text-sm text-gray-600 mb-6 leading-relaxed">
              Every client engagement has clearly documented assets and deliverables with transparent tracking.
            </p>
            <div className="space-y-3">
              {service.deliverables.map((d, idx) => (
                <div key={idx} className="flex items-center gap-3 p-3.5 bg-gray-50 rounded-2xl">
                  <CheckCircle2 size={16} className="text-[#008D9B] shrink-0" />
                  <span className="text-xs sm:text-sm font-semibold text-[#07171C]">{d}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Benefits */}
          <div className="bg-[#07171C] rounded-3xl p-8 sm:p-10 text-white relative overflow-hidden">
            <div className="flex items-center gap-3 mb-6 relative z-10">
              <div className="w-10 h-10 rounded-xl bg-white/10 text-[#FDB813] flex items-center justify-center">
                <Zap size={20} />
              </div>
              <h3 className="text-xl font-bold text-white">Strategic Business Value</h3>
            </div>
            <p className="text-xs sm:text-sm text-gray-300 mb-6 leading-relaxed relative z-10">
              Why leading enterprises partner with IGNITIO for this specific domain.
            </p>
            <div className="space-y-3 relative z-10">
              {service.benefits.map((b, idx) => (
                <div key={idx} className="flex items-center gap-3 p-3.5 bg-white/[0.05] border border-white/10 rounded-2xl">
                  <CheckCircle2 size={16} className="text-[#FDB813] shrink-0" />
                  <span className="text-xs sm:text-sm font-semibold text-gray-200">{b}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Specialized Areas List */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-gray-100 shadow-sm mb-20">
          <div className="text-xs font-bold text-[#008D9B] uppercase tracking-widest mb-3">
            Full Service Catalogue
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-[#07171C] mb-6">
            Everything Included Under {service.category}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {service.items.map((item, i) => (
              <div key={i} className="flex items-center gap-3 p-4 bg-[#F8FBFB] rounded-2xl border border-gray-100">
                <span className="w-6 h-6 rounded-full bg-[#008D9B]/10 text-[#008D9B] text-xs font-bold flex items-center justify-center shrink-0">
                  {i + 1}
                </span>
                <span className="text-xs sm:text-sm font-semibold text-[#07171C]">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="bg-gradient-to-r from-[#008D9B] to-[#05606a] rounded-3xl p-8 sm:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
          <div>
            <h3 className="text-2xl sm:text-3xl font-black mb-2">
              Start Your {service.category} Project
            </h3>
            <p className="text-sm text-teal-100 max-w-xl">
              Get an actionable scope, transparent budget estimate, and execution timeline from our core team within 24 hours.
            </p>
          </div>
          <Link
            href="/contact"
            className="shrink-0 px-8 py-4 bg-white text-[#008D9B] font-bold text-xs tracking-wider uppercase rounded-full hover:bg-[#07171C] hover:text-white transition-all shadow-lg"
          >
            Request Free Consultation
          </Link>
        </div>

      </div>
    </div>
  );
}
