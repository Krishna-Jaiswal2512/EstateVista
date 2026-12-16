import React, { useMemo, useState } from 'react';
import { Calendar, Check, MapPin, MessageCircle } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { CityLocation, ProjectPhase } from '../types/realEstate';
import { buildWhatsAppUrl, useDocumentMeta } from '../utils/formatters';
import { usePropertyContext } from '../context/PropertyContext';
import { SafeImage } from '../components/SafeImage';

const PHASES: ('All' | ProjectPhase)[] = ['All', 'Upcoming', 'Ongoing', 'Completed'];
const CITIES: ('All' | CityLocation)[] = [
  'All',
  'Mumbai',
  'Thane',
  'Navi Mumbai',
  'Pune',
  'Bengaluru',
];

export const ProjectsPage: React.FC = () => {
  useDocumentMeta(
    'Residential & Commercial Projects — EstateVista',
    'Explore upcoming, ongoing, and completed luxury residential communities and Grade-A developments across Mumbai, Thane, Navi Mumbai, Pune, and Bengaluru.'
  );

  const [phaseFilter, setPhaseFilter] = useState<'All' | ProjectPhase>('All');
  const [cityFilter, setCityFilter] = useState<'All' | CityLocation>('All');
  const { openVisitModal } = usePropertyContext();

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((proj) => {
      if (phaseFilter !== 'All' && proj.phase !== phaseFilter) return false;
      if (cityFilter !== 'All' && proj.city !== cityFilter) return false;
      return true;
    });
  }, [phaseFilter, cityFilter]);

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
      {/* Header */}
      <div className="border-b border-[#E5E0D8] pb-10">
        <p className="text-xs font-medium tracking-[0.12em] text-[#8C6D46]">
          Developments Portfolio · Sample Showcase
        </p>
        <h1 className="mt-2.5 font-display text-4xl sm:text-5xl lg:text-[3.25rem] font-semibold text-[#0F172A]">
          Upcoming, Ongoing &amp; Completed Projects
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#525B6B] max-w-2xl leading-relaxed">
          Inspect architectural masterplans, residence configurations, indicative pricing bands, and target possession milestones across five Indian cities.
        </p>
      </div>

      {/* Filter Controls */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <div
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F2EFE9] border border-[#E5E0D8]"
          role="tablist"
          aria-label="Project phase filter"
        >
          {PHASES.map((phase) => (
            <button
              key={phase}
              type="button"
              role="tab"
              aria-selected={phaseFilter === phase}
              onClick={() => setPhaseFilter(phase)}
              className={`px-4 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                phaseFilter === phase
                  ? 'bg-[#0F172A] text-white'
                  : 'text-[#525B6B] hover:text-[#0F172A]'
              }`}
            >
              {phase}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <label htmlFor="project-city-filter" className="text-xs font-medium text-[#525B6B]">
            City:
          </label>
          <select
            id="project-city-filter"
            value={cityFilter}
            onChange={(e) => setCityFilter(e.target.value as 'All' | CityLocation)}
            className="h-10 px-3 text-sm bg-white border border-[#E5E0D8] focus:border-[#0F172A] focus:outline-none"
          >
            {CITIES.map((c) => (
              <option key={c} value={c}>
                {c === 'All' ? 'All Cities' : c}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Project Showcases */}
      {filteredProjects.length === 0 ? (
        <div className="mt-10 bg-white border border-[#E5E0D8] p-12 text-center">
          <h2 className="font-display text-3xl font-semibold text-[#0F172A]">
            No Projects Match This Selection
          </h2>
          <p className="mt-2 text-sm text-[#525B6B]">
            Reset your phase or city filter to explore all developments.
          </p>
          <button
            type="button"
            onClick={() => {
              setPhaseFilter('All');
              setCityFilter('All');
            }}
            className="mt-6 px-6 py-2.5 text-sm font-medium text-white bg-[#0F172A] hover:bg-[#1E293B] cursor-pointer"
          >
            View All Projects
          </button>
        </div>
      ) : (
        <div key={`${phaseFilter}-${cityFilter}`} className="mt-10 space-y-10 page-transition-enter">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="bg-white border border-[#E5E0D8] grid grid-cols-1 lg:grid-cols-12 items-stretch"
            >
              <div className="lg:col-span-5 aspect-[4/3] lg:aspect-auto bg-[#F2EFE9] overflow-hidden">
                <SafeImage
                  src={project.image}
                  alt={`${project.name} development in ${project.city}`}
                  className="w-full h-full object-cover"
                  fallbackTitle={project.name}
                />
              </div>

              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#525B6B]">
                    <span className="font-semibold text-[#8C6D46]">{project.phase}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#8C6D46]" />
                      {project.microMarket}, {project.city}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{project.landParcelAcres}</span>
                  </div>

                  <h2 className="mt-2 font-display text-3xl font-semibold text-[#0F172A]">
                    {project.name}
                  </h2>
                  <p className="mt-1 text-sm font-medium text-[#1E293B]">{project.tagline}</p>
                  <p className="mt-3 text-sm text-[#525B6B] leading-relaxed">
                    {project.description}
                  </p>

                  {/* Key Metrics */}
                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 py-4 border-y border-[#E5E0D8] text-xs">
                    <div>
                      <span className="text-[#525B6B] block">Configurations</span>
                      <span className="mt-1 font-semibold text-[#0F172A] block">
                        {project.configurations}
                      </span>
                    </div>
                    <div>
                      <span className="text-[#525B6B] block">Indicative Price Band</span>
                      <span className="mt-1 font-semibold text-[#0F172A] tabular-nums block">
                        {project.priceRangeLabel}
                      </span>
                    </div>
                    <div>
                      <span className="text-[#525B6B] block">Possession Status</span>
                      <span className="mt-1 font-semibold text-[#0F172A] block">
                        {project.possessionLabel}
                      </span>
                    </div>
                  </div>

                  {/* Highlights */}
                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {project.highlights.map((hl) => (
                      <div key={hl} className="flex items-start gap-2 text-xs text-[#1E293B]">
                        <Check className="w-3.5 h-3.5 text-[#8C6D46] shrink-0 mt-0.5" />
                        <span>{hl}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-[#E5E0D8] flex flex-wrap items-center justify-between gap-4">
                  <span className="font-mono text-[11px] text-[#525B6B]">
                    {project.reraReference}
                  </span>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={buildWhatsAppUrl(
                        `Hello EstateVista, please share the brochure for ${project.name} (${project.city}).`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 text-xs font-medium text-[#0F172A] border border-[#E5E0D8] hover:border-[#0F172A] inline-flex items-center gap-1.5"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-[#8C6D46]" />
                      <span>WhatsApp Desk</span>
                    </a>
                    <button
                      type="button"
                      onClick={() =>
                        openVisitModal({
                          title: `${project.name} (${project.phase})`,
                          location: `${project.microMarket}, ${project.city}`,
                          referenceId: project.id,
                        })
                      }
                      className="px-4 py-2 text-xs font-medium text-white bg-[#0F172A] hover:bg-[#1E293B] inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      <span>Book Site Preview</span>
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
