import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/page-shell";
import { Newspaper, Tv, Award, ExternalLink } from "lucide-react";
import observador2023Img from "@/assets/Media_Observador2023.jpg";
import publicoGuitarraImg from "@/assets/Media_PublicoGuitarra.jpg";
import filhosMadrugadaImg from "@/assets/Media_FilhosMadrugada.jpg";
import observadorLifestyleImg from "@/assets/Media_ObservadorLifestyle.jpg";
import rocheImg from "@/assets/Media_Roche.jpg";
import activaImg from "@/assets/Media_Activa.jpg";
import portoCanalImg from "@/assets/Media_PortoCanal.jpg";
import noticiasMagazineImg from "@/assets/Media_NoticiasMagazine.jpg";
import laurindaAlvesImg from "@/assets/Media_LaurindaAlves.jpg";

export const Route = createFileRoute("/media")({
  head: () => ({
    meta: [
      { title: "Media — BrainWaves Group" },
      { name: "description", content: "TV, press and magazine coverage featuring Joana Cabral and the BrainWaves Group." },
      { property: "og:title", content: "Media — BrainWaves Group" },
      { property: "og:description", content: "TV, press and magazine coverage." },
    ],
  }),
  component: MediaPage,
});

type Link = { label: string; url: string };
type MediaItem = { date: string; type: "TV" | "Print" | "Award"; outlet: string; title: string; body: string; image?: string; imagePosition?: string; url?: string; links?: Link[] };

const items: MediaItem[] = [
  {
    date: "December 2025",
    type: "TV",
    outlet: "Observador — Mentes Brilhantes",
    title: "\"O mistério das ondas cerebrais\"",
    body: "Featured in Observador's \"Mentes Brilhantes\" series, discussing how the brain's mysterious activity patterns are altered in neurological and psychiatric disease, and how my research aims to decode these signals.",
    image: "https://img.youtube.com/vi/Ca2GfXBXWjU/hqdefault.jpg",
    url: "https://observador.pt/programas/mentes-brilhantes/o-misterio-das-ondas-cerebrais/",
  },
  {
    date: "September 2023",
    type: "Print",
    outlet: "Observador",
    title: "\"Que ondas cerebrais são estas?\"",
    body: "Interview about the first steps of the BrainStim project, funded by the La Caixa Foundation: what brain waves are, what they do, and how we might stimulate or predict them.",
    image: observador2023Img,
    url: "https://observador.pt/2023/09/25/que-ondas-cerebrais-sao-estas/",
  },
  {
    date: "7 February 2023",
    type: "Print",
    outlet: "Público",
    title: "\"E se o cérebro criasse vibrações como uma guitarra?\"",
    body: "Scientists from the Champalimaud Foundation and University of Minho identified resonance waves in the brain activity of rats — waves resembling the vibrations of a guitar's body that connect distant brain regions, central to how the brain functions. Covers our Nature Communications study on ultrafast fMRI in female rat brains.",
    image: publicoGuitarraImg,
    url: "https://www.publico.pt/2023/02/07/ciencia/noticia/cerebro-criasse-vibracoes-sonoras-guitarra-estudo-portugues-sugere-sim-2037782",
  },
  {
    date: "April 2022",
    type: "Print",
    outlet: "Observador Lifestyle Magazine",
    title: "8-page interview on life in the Portuguese countryside",
    body: "A feature on our family's move to the Portuguese countryside with our 3 young kids in April 2020, triggered by the COVID outbreak. The piece focuses mostly on my partner, Mircea Anghel, but also touches on my research life.",
    image: observadorLifestyleImg,
  },
  {
    date: "April 2021",
    type: "TV",
    outlet: "RTP3 — Filhos da Madrugada",
    title: "Interview for Portuguese TV",
    body: "The series 'Filhos da Madrugada' (Sons of the Dawn) interviews Portuguese personalities born after the 1974 revolution, focusing on the doors opened by Freedom Day. I spoke about the importance of freedom of thought and speech, and about choosing to travel, live abroad, and build my own career and family.",
    image: filhosMadrugadaImg,
    url: "https://www.rtp.pt/play/p8721/e535980/os-filhos-da-madrugada",
  },
  {
    date: "2020–2021",
    type: "Award",
    outlet: "ACTIVA Magazine",
    title: "Nominated, Prémios Mulheres Inspiradoras (Inspiring Women Awards)",
    body: "Nominated in the Science category of the Inspiring Women Awards 2020.",
    image: activaImg,
    url: "https://activa.sapo.pt/mulheres-inspiradoras/2021-01-25-premios-mulheres-inspiradoras-2020-conheca-melhor-as-quatro-nomeadas-na-categoria-ciencia/",
  },
  {
    date: "May 2020",
    type: "Award",
    outlet: "Público",
    title: "Finalist, Roche \"Building Tomorrow Together\" challenge",
    body: "Named one of the 10 finalists in Roche's open innovation competition to accelerate science and technology-based ideas for neurological challenges.",
    image: rocheImg,
    links: [
      { label: "Announcement (28 May 2020)", url: "http://pt.cision.com/cp2013/ClippingDetails.aspx?id=2996ed4f-2664-42d3-8917-a4f397e81a40&analises=1" },
      { label: "Extended online version", url: "https://www.publico.pt/2020/05/27/estudiop/artigo/building-tomorrow-together-neurociencias-aceleracao-1918356" },
    ],
  },
  {
    date: "March 2019",
    type: "TV",
    outlet: "Porto Canal — Mentes que Brilham",
    title: "Interview for Portuguese TV",
    body: "Interview segment (minute 10 to 22) for the programme 'Mentes que Brilham' (Brilliant Minds).",
    image: portoCanalImg,
    imagePosition: "object-top",
    url: "http://videos.sapo.pt/e0P2CNw8P7nkvk8V4cEL?jwsource=cl",
  },
  {
    date: "2019",
    type: "Print",
    outlet: "Notícias Magazine",
    title: "\"Joana Cabral: A matemática do Cérebro\"",
    body: "Feature interview on the mathematics of the brain, published in Notícias Magazine, Portugal.",
    image: noticiasMagazineImg,
    url: "https://www.noticiasmagazine.pt/2019/joana-cabral-a-matematica-do-cerebro/historias/240117/",
  },
  {
    date: "2019",
    type: "Award",
    outlet: "L'Oréal Portugal / Portuguese UNESCO Commission / FCT",
    title: "Women in Science Award",
    body: "Awarded by L'Oréal Portugal, the Portuguese National Commission for UNESCO, and the Foundation for Science and Technology. The award was announced on Portuguese TV.",
  },
  {
    date: "2017",
    type: "Print",
    outlet: "International science press",
    title: "\"The Wiser Brain: insights from healthy elders\"",
    body: "Coverage of our study on cognitive performance and dynamic brain connectivity in healthy older adults, picked up by several outlets:",
    links: [
      { label: "MedicalXPress", url: "https://m.medicalxpress.com/news/2017-07-wiser-brain-insights-healthy-elders.html" },
      { label: "Boas Notícias", url: "http://boasnoticias.pt/idosos-melhor-desempenho-cognitivo-cerebro-ativo-mesmo-dormir/" },
      { label: "MedIndia", url: "http://www.medindia.net/news/patterns-of-brain-activity-differs-among-people-with-different-level-of-cognitive-abilities-171697-1.htm" },
      { label: "Science NewsLine", url: "http://www.sciencenewsline.com/news/2017071216450083.html" },
      { label: "Health Medicine Network", url: "http://healthmedicinet.com/i/the-wiser-brain-insights-from-healthy-elders/" },
    ],
  },
  {
    date: "2010",
    type: "TV",
    outlet: "Laurinda Alves — Substâncias da Vida / Portugueses sem Fronteiras",
    title: "\"Joana Cabral, Neurocientista Computacional\"",
    body: "Interview for the TV show 'Portugueses sem Fronteiras' (Portuguese Without Borders), by journalist Laurinda Alves.",
    image: laurindaAlvesImg,
    url: "https://laurindaalves.blogs.sapo.pt/339383.html?thread=2553271",
  },
  {
    date: "2011",
    type: "Print",
    outlet: "UPF E-Notícies",
    title: "\"Un estudi revela les connexions neuronals que estableix el cervell en estat de repòs\"",
    body: "Coverage (in Catalan) of a study on the neural connections established by the brain at rest, from Universitat Pompeu Fabra.",
    url: "https://www.upf.edu/web/e-noticies/archive/-/asset_publisher/wEpPxsVRD6Vt/content/id/2545013/maximized",
  },
];

const typeIcon = { TV: Tv, Print: Newspaper, Award: Award };

function MediaPage() {
  return (
    <PageShell>
      <PageHeader eyebrow="Outreach" title="Media" description="TV, press and magazine coverage featuring Joana Cabral and the BrainWaves Group." />
      <div className="container-page py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((m, i) => {
            const Icon = typeIcon[m.type];
            const tile = (
              <div className="glass-card overflow-hidden h-full flex flex-col hover:border-primary/60 transition">
                {m.image ? (
                  <img src={m.image} alt={m.title} className={`h-48 w-full object-cover ${m.imagePosition ?? ""}`} />
                ) : (
                  <div className="h-48 w-full flex items-center justify-center bg-secondary/40">
                    <Icon className="h-10 w-10 text-primary" />
                  </div>
                )}
                <div className="p-5 flex flex-col flex-1">
                  <div className="flex items-center gap-3 text-xs uppercase tracking-wider">
                    <span className="text-muted-foreground">{m.date}</span>
                    <span className="rounded-full bg-secondary px-2 py-0.5 text-primary">{m.type}</span>
                  </div>
                  <h3 className="mt-2 font-semibold">{m.title}</h3>
                  <div className="mt-1 text-sm text-primary">{m.outlet}</div>
                  <p className="mt-2 text-sm text-muted-foreground flex-1">{m.body}</p>
                  {m.links && (
                    <ul className="mt-3 space-y-1">
                      {m.links.map((l, j) => (
                        <li key={j}>
                          <a href={l.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
                            {l.label} <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            );
            return (
              <div key={i}>
                {m.url ? (
                  <a href={m.url} target="_blank" rel="noopener noreferrer" className="block h-full hover:opacity-90 transition-opacity">
                    {tile}
                  </a>
                ) : (
                  tile
                )}
              </div>
            );
          })}
        </div>
      </div>
    </PageShell>
  );
}
