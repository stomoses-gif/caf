import { ArrowRight } from 'lucide-react';
import {
  LEADERSHIP_TEAM,
  ORG_INFO,
  PARTNER_LOGOS,
  RoutePath,
  SDG_PILLARS,
  TIMELINE_MILESTONES,
} from '../data/claireAidData';
import { MediaFrame } from '../components/MediaFrame';

interface AboutPageProps {
  onNavigate: (path: RoutePath) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="bg-white">
      {/* Page Header */}
      <section className="border-b border-[#E5E6E1] bg-[#F6F6F4]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 lg:py-20">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#0B6E4F]">
              About Us · {ORG_INFO.rcNumber}
            </p>
            <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-semibold text-[#111312] tracking-tight">
              A grassroots promise that grew into an institutional beacon across Plateau State.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#4A504D] leading-relaxed">
              Claire Aid Foundation is a non-governmental organization headquartered in Jos, Plateau
              State, Nigeria. Rooted in the rural community of Jebbu Miango since 2019 and
              formally registered in early 2022, we equip vulnerable children and families to build
              resilient futures.
            </p>
          </div>
        </div>
      </section>

      {/* Mission, Vision & Landscape Feature */}
      <section className="py-16 lg:py-20 border-b border-[#E5E6E1]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-6 space-y-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#575E5A]">
                  Our Mission
                </p>
                <p className="mt-2 font-serif text-2xl sm:text-3xl font-medium text-[#111312] leading-snug">
                  {ORG_INFO.mission}
                </p>
              </div>
              <div className="pt-6 border-t border-[#E5E6E1]">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#575E5A]">
                  Our Vision
                </p>
                <p className="mt-2 text-base text-[#4A504D] leading-relaxed">{ORG_INFO.vision}</p>
              </div>
              <div className="pt-6 border-t border-[#E5E6E1]">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#575E5A]">
                  Collaborative Partnerships
                </p>
                <p className="mt-2 text-base text-[#4A504D] leading-relaxed">
                  Claire Aid Foundation collaborates closely with allied nonprofits and social
                  welfare networks—including joint multi-week summer camps with{' '}
                  <span className="font-semibold text-[#111312]">Arm The Child Foundation</span>{' '}
                  (ATCF) and local Child Protection Networks—to multiply impact across rural wards.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-xl overflow-hidden border border-[#E5E6E1]">
                <MediaFrame
                  src="https://claireaid.org/wp-content/uploads/2023/01/gildachomo23-51673989482707-1536x1253.jpg"
                  fallbackSrc="/src/assets/images/about_plateau_landscape_1796870491136.jpg"
                  alt="Claire Aid Foundation community work in Bassa LGA, Plateau State"
                  className="aspect-[4/3]"
                  fallbackTitle="Jebbu Miango, Plateau State"
                />
              </div>
              <p className="mt-3 text-xs font-serif italic text-[#575E5A]">
                Fig. 1 — Headquartered along Jebbu Miango Reads Drive, Kpachudu, Bassa LGA.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* UN SDG Framework */}
      <section className="py-16 lg:py-20 bg-[#F6F6F4] border-b border-[#E5E6E1]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#0B6E4F]">
              Global Alignment
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#111312]">
              Three United Nations Sustainable Development Goals guiding every project.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SDG_PILLARS.map((pillar) => (
              <div
                key={pillar.code}
                className="bg-white border border-[#E5E6E1] rounded-xl p-6 sm:p-7"
              >
                <p className="font-mono text-xs font-medium text-[#0B6E4F]">{pillar.code}</p>
                <h3 className="mt-2 font-serif text-xl font-semibold text-[#111312]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm text-[#4A504D] leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Institutional Timeline */}
      <section className="py-16 lg:py-20 border-b border-[#E5E6E1]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#0B6E4F]">
              Our Chronicle
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#111312]">
              Milestones from 2019 to today
            </h2>
          </div>

          <div className="divide-y divide-[#E5E6E1] border-t border-b border-[#E5E6E1]">
            {TIMELINE_MILESTONES.map((item) => (
              <div
                key={item.year}
                className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline"
              >
                <div className="md:col-span-3">
                  <span className="font-mono text-sm font-semibold text-[#0B6E4F] tabular-nums">
                    {item.year}
                  </span>
                </div>
                <div className="md:col-span-4">
                  <h3 className="font-serif text-xl font-semibold text-[#111312]">{item.title}</h3>
                </div>
                <div className="md:col-span-5">
                  <p className="text-sm text-[#4A504D] leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership & Team Directory */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0B6E4F]">
                Leadership & Stewardship
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#111312]">
                The people guiding Claire Aid Foundation
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/get-involved')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B6E4F] hover:text-[#08533B] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              Join as a Field Volunteer
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {LEADERSHIP_TEAM.map((member) => (
              <div
                key={member.name}
                className="border border-[#E5E6E1] rounded-xl p-5 sm:p-6 bg-[#FAFBF9] flex items-start gap-5"
              >
                {/* Passport-Size Portrait Frame (35x45mm / ~4:5 ratio) */}
                <div className="w-[88px] h-[112px] shrink-0 p-1 bg-white border border-[#D8DBD4] rounded-md overflow-hidden">
                  <MediaFrame
                    src={member.image}
                    fallbackSrc={member.fallbackImage}
                    alt={`${member.name} — ${member.role}`}
                    className="w-full h-full rounded-[3px]"
                    imgClassName="object-cover object-top"
                    fallbackTitle={member.initials}
                    fallbackSubtitle={member.role}
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#111312]">
                    {member.name}
                  </h3>
                  <p className="mt-0.5 text-xs font-semibold text-[#0B6E4F]">{member.role}</p>
                  <p className="mt-3 pt-3 border-t border-[#E5E6E1] text-xs sm:text-sm text-[#4A504D] leading-relaxed">
                    {member.focus}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners Directory */}
      <section className="py-14 lg:py-16 bg-[#F6F6F4] border-t border-[#E5E6E1]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#0B6E4F]">
              Our Partners
            </p>
            <h2 className="mt-1.5 font-serif text-2xl sm:text-3xl font-semibold text-[#111312]">
              Organizations advancing community impact alongside us
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {PARTNER_LOGOS.map((partner) => (
              <div
                key={partner.logo}
                className="bg-white border border-[#E0E2DC] rounded-xl p-4 flex items-center justify-center aspect-square"
              >
                <img
                  src={partner.logo}
                  alt={partner.name}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="max-h-24 w-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
