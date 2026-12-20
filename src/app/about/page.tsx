"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, PlayCircle, X } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

import { translations } from "@/data/translations";
import { useLanguage } from "@/components/language-context";

const galleryPhotos = [
  "guruji-traditional-prayer-attire.jpg",
  "guruji-portrait-introduction.jpg",
  "guruji-traditional-prayer-practice.jpg",
  "guruji-homam-puja-preparation.jpg",
  "guruji-sacred-lamp-prayer.jpg",
  "guruji-worship-reflection.jpg",
  "guruji-personal-interaction.jpg",
  "guruji-at-consultation-location.jpg",
];

export default function AboutPage() {
  const { language } = useLanguage();
  const copy = translations[language];
  const [activePhoto, setActivePhoto] = useState<number | null>(null);

  useEffect(() => {
    if (activePhoto === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActivePhoto(null);
      if (event.key === "ArrowLeft") {
        setActivePhoto((current) =>
          current === null ? null : (current - 1 + galleryPhotos.length) % galleryPhotos.length,
        );
      }
      if (event.key === "ArrowRight") {
        setActivePhoto((current) =>
          current === null ? null : (current + 1) % galleryPhotos.length,
        );
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activePhoto]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-10">
      <motion.section
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="grid items-start gap-6 lg:grid-cols-[1.55fr_0.45fr]"
      >
        <div className="grid items-start gap-6 md:grid-cols-[250px_1fr]">
          <div className="mx-auto w-full max-w-[250px]">
            <div className="relative overflow-hidden rounded-[1.5rem] border border-amber-500/25 bg-slate-950 p-2 shadow-[0_20px_45px_rgba(15,23,42,0.18)]">
              <Image
                src="/guruji.jpg"
                alt="Sri Vinjamuri Rajendra Prasad garu"
                width={900}
                height={1050}
                priority
                className="h-[270px] w-full rounded-[1.15rem] object-cover object-top"
                sizes="(max-width: 768px) 250px, 250px"
              />
              <div className="absolute inset-x-2 bottom-2 rounded-b-[1.5rem] bg-gradient-to-t from-slate-950 via-slate-950/90 to-transparent px-3 pb-3 pt-10 text-center">
                <p className="font-['Cinzel'] text-xs font-semibold text-amber-200">
                  Sri Vinjamuri Rajendra Prasad Garu
                </p>
              </div>
            </div>
          </div>

          <div>
            <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-amber-700">
              <PlayCircle className="h-3.5 w-3.5" />
              {copy.about.eyebrow}
            </p>
            <h1 className="font-['Cinzel'] text-3xl text-slate-900 sm:text-4xl">
              {copy.about.heading}
            </h1>
            <p className="mt-4 text-base leading-7 text-slate-700">
              {copy.about.intro}
            </p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              {copy.about.bioOne}
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              {copy.about.bioTwo}
            </p>
          </div>
        </div>

        <div className="rounded-3xl border border-amber-500/20 bg-gradient-to-br from-slate-900 to-slate-950 p-6 lg:self-start lg:h-fit">
          <p className="font-['Cinzel'] text-2xl text-amber-300">
            {copy.about.legacyTitle}
          </p>
          <ul className="mt-6 space-y-4 text-slate-300">
            {copy.about.legacyList.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
          <a
            href="/contact"
            className="mt-8 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 px-5 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-amber-950/30 transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
          >
            {copy.about.bookSession} <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </motion.section>

      <section className="mt-10 rounded-3xl border border-amber-500/20 bg-white/75 p-6 sm:p-8">
        <div className="mb-6 max-w-3xl">
          <h2 className="font-['Cinzel'] text-3xl text-slate-900">
            {copy.about.galleryTitle}
          </h2>
          <p className="mt-3 text-base leading-7 text-slate-700">
            {copy.about.galleryIntro}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {galleryPhotos.map((photo, index) => (
            <button
              type="button"
              key={photo}
              onClick={() => setActivePhoto(index)}
              className="group overflow-hidden rounded-2xl border border-amber-500/20 bg-slate-900 text-left shadow-sm transition hover:border-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
              aria-label={`Open image: ${copy.about.galleryCaptions[index]}`}
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={`/guruji-gallery/${photo}`}
                  alt={copy.about.galleryCaptions[index]}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover transition duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <p className="min-h-14 px-3 py-3 text-xs leading-5 text-slate-200">
                {copy.about.galleryCaptions[index]}
              </p>
            </button>
          ))}
        </div>
      </section>

      <section className="mt-10 rounded-3xl border border-amber-500/20 bg-gradient-to-br from-amber-50/90 to-white p-6 sm:p-8">
        <h2 className="font-['Cinzel'] text-3xl text-slate-900">
          {copy.about.vastuRealityTitle}
        </h2>
        <p className="mt-4 max-w-4xl text-base leading-8 text-slate-700">
          {copy.about.vastuRealityIntro}
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {copy.about.vastuRealityPoints.map((point) => (
            <article
              key={point.title}
              className="rounded-2xl border border-amber-500/20 bg-white/80 p-5 shadow-sm"
            >
              <h3 className="font-['Cinzel'] text-xl font-semibold text-slate-900">
                {point.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-700">
                {point.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-10 rounded-3xl border border-amber-500/20 bg-slate-900/70 p-6 sm:p-8">
        <h2 className="font-['Cinzel'] text-2xl text-amber-200">
          {copy.about.practicalDetailsTitle}
        </h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {copy.about.practicalDetails.map((detail) => (
            <article
              key={detail.title}
              className="rounded-2xl border border-slate-700 bg-slate-950/60 p-5"
            >
              <h3 className="font-semibold text-white">{detail.title}</h3>
              <p className="mt-2 text-sm leading-7 text-slate-300">
                {detail.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="mb-10 grid gap-6 overflow-hidden rounded-3xl border border-red-500/20 bg-gradient-to-br from-slate-950 to-slate-900 p-6 md:grid-cols-[0.7fr_1.3fr] md:items-center md:p-8"
        >
          <a
            href="https://www.youtube.com/@SudarshanBhaktivlogs"
            target="_blank"
            rel="noreferrer"
            aria-label="Open Sudarshan Bhakti Vlogs YouTube channel"
            className="group flex h-44 items-center justify-center rounded-2xl border border-red-500/25 bg-gradient-to-br from-red-600/30 via-slate-900 to-amber-500/10 outline-none transition duration-300 hover:-translate-y-1 hover:border-red-400/60 hover:shadow-[0_12px_35px_rgba(220,38,38,0.18)] focus-visible:ring-2 focus-visible:ring-red-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 md:h-32"
          >
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-600 text-white shadow-[0_12px_30px_rgba(220,38,38,0.35)] transition duration-300 group-hover:scale-110">
                <PlayCircle className="h-9 w-9" />
              </div>
              <p className="mt-3 text-xs font-semibold uppercase tracking-[0.18em] text-red-200">
                {copy.about.youtubeChannelLabel}
              </p>
              <p className="mt-1 text-[11px] font-medium text-slate-300">
                {language === "te" ? "చానెల్‌ను తెరవండి" : "Open Channel"}
              </p>
            </div>
          </a>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">
              YouTube
            </p>
            <h2 className="mt-2 font-['Cinzel'] text-3xl text-white">
              {copy.about.youtubeChannelTitle}
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-300">
              {copy.about.youtubeChannelDescription}
            </p>
            <a
              href="https://www.youtube.com/@SudarshanBhaktivlogs"
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-red-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-red-950/30 transition hover:bg-red-500"
            >
              <PlayCircle className="h-4 w-4" />
              {copy.about.youtubeSubscribe}
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </motion.div>

        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-amber-700">
              {copy.about.videoSectionLabel}
            </p>
            <h2 className="mt-2 font-['Cinzel'] text-3xl text-slate-900">
              {copy.about.videoSectionTitle}
            </h2>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {copy.about.videos.map((video) => (
            <div
              key={video.title}
              className="overflow-hidden rounded-3xl border border-amber-500/20 bg-slate-900/70"
            >
              <div className="relative aspect-video w-full overflow-hidden bg-slate-950">
                <iframe
                  src={video.url}
                  title={video.title}
                  className="absolute inset-0 h-full w-full"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
              <div className="p-4">
                <h3 className="font-['Cinzel'] text-xl text-white">
                  {video.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  {video.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {activePhoto !== null ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={copy.about.galleryCaptions[activePhoto]}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setActivePhoto(null);
          }}
        >
          <button
            type="button"
            onClick={() => setActivePhoto(null)}
            className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-slate-950/70 text-white transition hover:bg-amber-500 hover:text-slate-950"
            aria-label="Close image"
          >
            <X className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => setActivePhoto((current) => current === null ? null : (current - 1 + galleryPhotos.length) % galleryPhotos.length)}
            className="absolute left-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-slate-950/70 text-white transition hover:bg-amber-500 hover:text-slate-950 sm:left-6"
            aria-label="Previous image"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <div className="mx-auto flex max-h-[88vh] w-full max-w-5xl flex-col items-center">
            <div className="relative h-[72vh] w-full">
              <Image
                src={`/guruji-gallery/${galleryPhotos[activePhoto]}`}
                alt={copy.about.galleryCaptions[activePhoto]}
                fill
                sizes="100vw"
                className="object-contain"
                priority
              />
            </div>
            <p className="mt-3 rounded-full bg-slate-950/75 px-4 py-2 text-center text-sm text-white">
              {copy.about.galleryCaptions[activePhoto]}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setActivePhoto((current) => current === null ? null : (current + 1) % galleryPhotos.length)}
            className="absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-slate-950/70 text-white transition hover:bg-amber-500 hover:text-slate-950 sm:right-6"
            aria-label="Next image"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      ) : null}
    </div>
  );
}
