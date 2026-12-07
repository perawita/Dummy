import React, { useEffect, useRef, useState } from 'react';
import { MapPin, Calendar, ArrowUpRight, Check, X } from 'lucide-react';
import {
  PORTFOLIO_PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/projects';

const PROJECT_CATEGORIES: ProjectCategory[] = [
  'Semua',
  'Build & Renovasi',
  'Canopy & Las',
  'Interior',
  'Bor Sumur & Teknis',
];

export const ProjectsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] =
    useState<ProjectCategory>('Semua');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  const filteredProjects =
    activeCategory === 'Semua'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === activeCategory);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selectedProject) {
      if (!dialog.open) dialog.showModal();
      document.body.style.overflow = 'hidden';
    } else {
      if (dialog.open) dialog.close();
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  const gridClass =
    filteredProjects.length === 1
      ? 'grid max-w-md grid-cols-1 gap-6'
      : filteredProjects.length === 2
        ? 'grid max-w-3xl grid-cols-1 gap-6 md:grid-cols-2'
        : 'grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3';

  return (
    <section
      id="portofolio"
      className="border-t border-[#102438]/10 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-extrabold tracking-tight text-[#102438] sm:text-4xl">
            Portofolio Proyek
          </h2>
          <p className="mt-2.5 text-base leading-[1.55] text-[#667085]">
            Ringkasan proyek konstruksi, sipil, dan pengadaan teknis (data contoh mockup sebelum konfirmasi proyek resmi).
          </p>
        </div>

        {/* Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter kategori proyek"
          className="mt-6 flex flex-wrap gap-2"
        >
          {PROJECT_CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveCategory(cat)}
                className={`min-h-[40px] rounded-lg px-4 py-1.5 text-xs font-bold transition cursor-pointer sm:text-sm ${
                  active
                    ? 'bg-[#102438] text-white'
                    : 'border border-[#102438]/15 bg-[#F4F6F8] text-[#202832] hover:border-[#F28C28]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className={`mt-8 ${gridClass}`}>
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-lg border border-[#102438]/12 bg-white transition hover:border-[#F28C28]"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#102438]">
                <img
                  src={project.image}
                  alt={project.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <span
                  className={`absolute left-3 top-3 rounded-md px-2.5 py-1 text-[11px] font-bold ${
                    project.status === 'Selesai'
                      ? 'bg-[#102438]/90 text-white'
                      : 'bg-[#F28C28] text-white'
                  }`}
                >
                  {project.status}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <span className="text-xs font-bold text-[#F28C28]">
                  {project.category}
                </span>
                <h3 className="mt-1 text-lg font-extrabold text-[#102438] group-hover:text-[#F28C28]">
                  {project.name}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#667085] sm:text-sm">
                  {project.shortDesc}
                </p>

                <div className="mt-auto flex items-center justify-between border-t border-[#102438]/10 pt-4 mt-4 text-xs text-[#667085]">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-[#F28C28]" />
                      <span className="truncate max-w-[140px]">
                        {project.location}
                      </span>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-[#F28C28]" />
                      <span>{project.year}</span>
                    </span>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#102438] group-hover:text-[#F28C28]" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* L / r-Shaped Editorial Project Detail Modal */}
      <dialog
        ref={dialogRef}
        onClose={() => setSelectedProject(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setSelectedProject(null);
        }}
        className="custom-scrollbar m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-xl border border-[#102438]/15 bg-white p-0 text-[#202832] shadow-2xl"
      >
        {selectedProject && (
          <div className="relative p-5 sm:p-7">
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Tutup detail proyek"
              className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-lg border border-[#102438]/15 bg-white text-[#667085] transition hover:bg-[#F4F6F8] hover:text-[#102438] focus:outline-none cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Floated Full-Left Image (forms r / L wrap-around with text) */}
            <div className="relative mb-5 overflow-hidden rounded-lg bg-[#102438] md:float-left md:mb-4 md:mr-6 md:w-[46%]">
              <img
                src={selectedProject.image}
                alt={selectedProject.name}
                className="aspect-[16/10] w-full object-cover md:aspect-[4/3]"
              />
              <span
                className={`absolute left-3 top-3 rounded-md px-2.5 py-1 text-xs font-bold ${
                  selectedProject.status === 'Selesai'
                    ? 'bg-[#0B1929]/90 text-white'
                    : 'bg-[#F28C28] text-white'
                }`}
              >
                {selectedProject.status}
              </span>
            </div>

            {/* Text beside image, flowing freely underneath across full width */}
            <div className="pr-8">
              <span className="text-xs font-bold text-[#F28C28]">
                {selectedProject.category}
              </span>
              <h3 className="mt-1 text-xl font-extrabold text-[#102438] sm:text-2xl">
                {selectedProject.name}
              </h3>

              <div className="mt-2.5 flex flex-wrap gap-4 text-xs font-semibold text-[#667085]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#F28C28]" />
                  {selectedProject.location}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-[#F28C28]" />
                  Tahun {selectedProject.year}
                </span>
              </div>

              <p className="mt-3.5 text-sm leading-relaxed text-[#667085]">
                {selectedProject.details}
              </p>
            </div>

            {/* Full-Width Section Flowing Under the Image */}
            <div className="clear-both mt-5 border-t border-[#102438]/10 pt-5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#102438]">
                Pekerjaan Utama
              </h4>
              <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {selectedProject.deliverables.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-[#202832]"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F28C28]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex justify-end border-t border-[#102438]/10 pt-4">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="min-h-[42px] rounded-lg bg-[#102438] px-6 py-2 text-sm font-bold text-white transition hover:bg-[#0B1929] cursor-pointer"
                >
                  Tutup Detail
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
};
