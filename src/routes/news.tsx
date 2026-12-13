import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/page-shell";
import { Calendar } from "lucide-react";
import type { ReactNode } from "react";
import posterLeonor from "@/assets/PosterLeonor.jpeg";
import posterOhbm from "@/assets/PosterOHBM.jpeg";
import brainWaterImg from "@/assets/BrainWaterMentalHealth.jpg";
import braveModesImg from "@/assets/BraVeModes.png";
import dbeDayImg from "@/assets/DBE_day.jpg";
import gradients2026Img from "@/assets/Gradients2026.jpeg";
import groupMriImg from "@/assets/GroupMRI.jpeg";
import anniversaryWorkshopImg from "@/assets/Anniversary_Workshop.png";
import anniversaryDrawingImg from "@/assets/Anniversary_Drawing1.jpeg";
import anniversaryGroupImg from "@/assets/Anniversary_Group.jpeg";
import anniversaryCakeImg from "@/assets/Anniversary_Cake.jpeg";
import anniversaryCandleImg from "@/assets/Anniversary_Candle.jpeg";
import brainPrintPrinterImg from "@/assets/BrainPrint_Printer.jpg";
import brainPrintHoldingImg from "@/assets/BrainPrint_Holding.jpg";
import brainPrintHatImg from "@/assets/BrainPrint_Hat.jpg";
import brainPrintHalvesImg from "@/assets/BrainPrint_Halves.jpg";
import brainPrintSideImg from "@/assets/BrainPrint_Side.jpg";

export const Route = createFileRoute("/news")({
  head: () => ({
    meta: [
      { title: "News — BrainWaves Group" },
      { name: "description", content: "Latest news, conferences and announcements from the BrainWaves Group." },
      { property: "og:title", content: "News — BrainWaves Group" },
      { property: "og:description", content: "Latest news from the BrainWaves Group." },
    ],
  }),
  component: NewsPage,
});

type News = { date: string; tag: string; title: string; body: ReactNode; bullets?: string[]; note?: string; url?: string; images?: string[]; imagesFit?: "cover" | "contain"; youtubeId?: string };

const items: News[] = [
  {
    date: "13 December 2026",
    tag: "Milestone",
    title: "Vivek defends his PhD viva — and his paper is published!",
    body: "Vivek Sharma successfully defended his PhD viva in Nijmegen, the Netherlands — and the very next day, our paper with Paul Tiesinga was published in Scientific Reports! We first discussed this project at the Brain Modes conference in Hamburg in 2023, talking about how even the shape of the waveform used in brain stimulation could make a difference, and have been working on it together ever since. Using a whole-brain model of delay-coupled oscillators constrained by human structural connectivity, we show that waveform shape — sinusoidal, square, triangular, sawtooth or pulsed — systematically modulates how rhythmic brain stimulation affects large-scale alpha-band dynamics, even when frequency and peak amplitude are held constant. So glad to see it out!",
    url: "https://doi.org/10.1038/s41598-026-83322-8",
  },
  {
    date: "9 December 2026",
    tag: "Milestone",
    title: "Joana's brain, 3D printed!",
    body: "Great work by Haeun Sun, who used our new 3D printer at LaSEEB/ISR to print a life-size model of Joana's own brain, reconstructed directly from her own MRI scans — a fun, tangible demonstration of turning neuroimaging data into a physical object the team could hold, split open and explore.",
    images: [brainPrintHalvesImg, brainPrintPrinterImg, brainPrintHoldingImg, brainPrintHatImg, brainPrintSideImg],
  },
  {
    date: "14 October 2026",
    tag: "Milestone",
    title: "BrainWaves Lab's 1st Anniversary!",
    body: (
      <>
        I started the BrainWaves Lab on 1 October 2025. One year later, I'm surrounded by a{" "}
        <Link to="/team" className="text-primary hover:underline">team</Link> of amazing human beings who share my
        passion about understanding the mechanisms of oscillatory phenomena in the brain. We celebrated with a
        creative drawing workshop guided by my artist friend{" "}
        <a href="https://eadesenho.pt/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
          Joana Rebelo de Andrade
        </a>{" "}
        at her new Arts School, and a cake carrying the lab's logo.
      </>
    ),
    images: [anniversaryWorkshopImg, anniversaryDrawingImg, anniversaryCakeImg, anniversaryCandleImg, anniversaryGroupImg],
  },
  {
    date: "31 July 2026",
    tag: "Award",
    title: "3 PhD grants awarded by FCT to the BrainWaves team!",
    body: "Congratulations to Afonso, Leonor and Beatriz, who each received a fully funded 4-year PhD scholarship from the Portuguese Foundation for Science and Technology (FCT) to pursue their research projects:",
    bullets: [
      "Brain Dynamical Complexity in Early Psychosis: Toward Biomarkers of Clinical Outcome (Afonso Fernandes)",
      "WOMBRAIN – Women's Brain Dynamics and Menstrual-Cycle Mood Vulnerability: From Neurobiology to Clinical Protocol Development (Leonor Abreu)",
      "Personalized Circuit-Based Transcranial Magnetic Stimulation in Obsessive-Compulsive Disorder: A Scalable Framework for Precision Neuromodulation (Beatriz Santos)",
    ],
    note: "I deeply acknowledge the Portuguese Foundation for Science and Technology (FCT) for funding me throughout my career, starting with a Scientific Initiation Grant when I was 22 years old (2006–2007), my own PhD grant to go to Barcelona (2008–2012), an independent postdoc grant (2019–2022), and now counting 5 grants for my PhD students. This has been crucial for the development of the BrainWaves research team!",
  },
  {
    date: "July 2026",
    tag: "Team",
    title: "Seven BrainWaves brains, scanned!",
    body: "In July, seven members of the BrainWaves team — including Joana! — had their brains scanned on a 3 Tesla MRI scanner, acquiring T1-weighted (MPRAGE) and T2-weighted (SPACE) images across sagittal, axial and coronal planes.",
    images: [groupMriImg],
    imagesFit: "contain",
  },
  {
    date: "July 2026",
    tag: "Outreach",
    title: "DBE Day 2026 — Convento da Arrábida",
    body: (
      <>
        Joana attended DBE Day 2026, the{" "}
        <a href="https://dbe.tecnico.ulisboa.pt/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
          Department of Bioengineering
        </a>
        's fourth retreat, held on 14 July at the Convento da Arrábida. The day brought faculty and staff together
        for team-building activities and discussions on the department's future and the use of AI in academia.
        Together with other new professors, Joana was part of the social committee organising team-building games
        about Evolution, Transcription Errors, and Recognition.
      </>
    ),
    images: [dbeDayImg],
  },
  {
    date: "June 2026",
    tag: "Conference",
    title: "OHBM Annual Meeting — Bordeaux, France",
    body: "Joana, Haeun, Giulia and Leonor attended the Annual Meeting of the Organization for Human Brain Mapping (OHBM) in Bordeaux, France.",
    images: [posterLeonor, posterOhbm],
  },
  {
    date: "June 2026",
    tag: "Workshop",
    title: "Gradients in Brain Organization",
    body: "Joana attended the Gradients in Brain Organization workshop, where she gave a talk and participated in a round table about structure-function relationships in the brain, at Château du Feÿ, France.",
    images: [gradients2026Img],
  },
  {
    date: "June 2026",
    tag: "Preprint",
    title: "Cognitive function linked to temporal occupancy of Brain-Ventricle (BraVe) modes",
    body: "We've revised our bioRxiv preprint! It's the fruit of a collaboration with a visiting PhD student from the University of Bari, linking how much time the brain spends in distinct Brain-Ventricle (BraVe) coupling modes to cognitive function across the Alzheimer's disease spectrum.",
    url: "https://doi.org/10.1101/2025.01.04.631289",
    images: [braveModesImg],
    imagesFit: "contain",
  },
  {
    date: "May 2026",
    tag: "Grant",
    title: "New research grant: CSF-MIND",
    body: "We received a research grant from Braga's Clinical Academic Center to kick off the project CSF-MIND, where we explore the link between cerebrospinal fluid dynamics and resting-state fluctuations in fMRI signals relating with mental function!",
  },
  {
    date: "April 2026",
    tag: "Milestone",
    title: "Marta Xavier submitted her PhD thesis!",
    body: "Our PhD student Marta Xavier submitted her PhD thesis!",
  },
  {
    date: "February 2026",
    tag: "Outreach",
    title: "\"The Brain's Water and Mental Health\" — Alto Minho Science Fest",
    body: "Our image \"The Brain's Water and Mental Health\" featured in the science exhibition \"Brain, Health and Well-Being,\" organised by ICVS/School of Medicine of the University of Minho as part of the Alto Minho Science Fest. This mid-sagittal image was acquired on the 3 Tesla MRI scanner at Hospital de Braga by Celina Gomes (Radiologist at Braga Academic Clinical Centre, 2CA) and processed by Joana Cabral. Aimed at the general public, it highlights in blue the spaces filled by cerebrospinal fluid, illustrating the growing recognition of this fluid's dynamics in brain health — from clearing metabolic waste during sleep to its links with neurological and psychiatric disorders.",
    images: [brainWaterImg],
    imagesFit: "contain",
  },
  {
    date: "December 2025",
    tag: "Media",
    title: "\"O mistério das ondas cerebrais\" — Mentes Brilhantes, Observador",
    body: "Joana Cabral is featured in Observador's \"Mentes Brilhantes\" series, discussing how the brain's mysterious activity patterns are altered in neurological and psychiatric disease, and how her research aims to decode these signals.",
    url: "https://observador.pt/programas/mentes-brilhantes/o-misterio-das-ondas-cerebrais/",
    youtubeId: "Ca2GfXBXWjU",
  },
];

function NewsPage() {
  return (
    <PageShell>
      <PageHeader eyebrow="Updates" title="News" description="Conferences, awards, new papers and group milestones." />
      <div className="container-page py-12">
        <ol className="relative border-l border-border/60 ml-3 space-y-8">
          {items.map((n, i) => {
            const hasImages = !!n.images && n.images.length > 0;
            const text = (
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-3 text-xs uppercase tracking-wider">
                  <span className="text-muted-foreground">{n.date}</span>
                  <span className="rounded-full bg-secondary px-2 py-0.5 text-primary">{n.tag}</span>
                </div>
                <h3 className="mt-2 font-semibold">{n.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{n.body}</p>
                {n.bullets && (
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                    {n.bullets.map((b, j) => <li key={j}>{b}</li>)}
                  </ul>
                )}
                {n.note && <p className="mt-3 text-sm italic text-muted-foreground">{n.note}</p>}
                {n.youtubeId && (
                  <div className="mt-3 aspect-video max-w-lg overflow-hidden rounded-lg">
                    <iframe
                      className="h-full w-full"
                      src={`https://www.youtube.com/embed/${n.youtubeId}`}
                      title={n.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    />
                  </div>
                )}
                {n.url && n.youtubeId && (
                  <a href={n.url} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm font-medium text-primary hover:underline">
                    Read on Observador →
                  </a>
                )}
              </div>
            );
            const manyImages = hasImages && n.images!.length > 2;
            const card = (
              <div className="glass-card p-5">
                <div className={hasImages && !manyImages ? "md:flex md:items-start md:gap-6" : undefined}>
                  {text}
                  {hasImages && !manyImages && (
                    <div className="mt-3 flex flex-wrap gap-3 md:mt-0 md:shrink-0 md:justify-end">
                      {n.images!.map((src, j) =>
                        n.imagesFit === "contain" ? (
                          <img key={j} src={src} alt={`${n.title} figure ${j + 1}`} className="w-96 max-w-full rounded-lg bg-white object-contain p-2" />
                        ) : (
                          <img key={j} src={src} alt={`${n.title} photo ${j + 1}`} className="h-56 w-96 max-w-full rounded-lg object-cover" />
                        )
                      )}
                    </div>
                  )}
                </div>
                {manyImages && (
                  <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {n.images!.map((src, j) => (
                      <img
                        key={j}
                        src={src}
                        alt={`${n.title} photo ${j + 1}`}
                        className={`w-full rounded-lg object-cover ${j === 0 ? "col-span-2 aspect-[2/1]" : "aspect-square"}`}
                      />
                    ))}
                  </div>
                )}
              </div>
            );
            return (
              <li key={i} className="ml-6">
                <span className="absolute -left-2.5 h-5 w-5 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center">
                  <Calendar className="h-2.5 w-2.5 text-primary" />
                </span>
                {n.url && !n.youtubeId ? (
                  <a href={n.url} target="_blank" rel="noopener noreferrer" className="block hover:opacity-90 transition-opacity">
                    {card}
                  </a>
                ) : (
                  card
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </PageShell>
  );
}
