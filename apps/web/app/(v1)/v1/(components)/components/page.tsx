import React from "react"
import DocsSidebar from "@/components/(utility)/utility/ui/docs-sidebar"
import Introduction from "@/content/docs/introduction.mdx"
import Link from "next/link"
import Image from "next/image"
import {
  ArrowUpRight,
  Code2,
  Copy,
  Layers3,
  Terminal,
  Workflow,
  Zap,
  ShieldCheck,
} from "lucide-react";


const letters: Record<string, string[]> = {
  M: ["10001", "11011", "10101", "10101", "10001", "10001", "10001"],
  O: ["01110", "10001", "10001", "10001", "10001", "10001", "01110"],
  N: ["10001", "11001", "10101", "10011", "10001", "10001", "10001"],
  L: ["10000", "10000", "10000", "10000", "10000", "10000", "11111"],
  A: ["01110", "10001", "10001", "11111", "10001", "10001", "10001"],
  B: ["11110", "10001", "10001", "11110", "10001", "10001", "11110"],
  U: ["10001", "10001", "10001", "10001", "10001", "10001", "01110"],
  I: ["11111", "00100", "00100", "00100", "00100", "00100", "11111"],
};

const word = "MONOLABUI";

const logoCells = new Set<string>();

let column = 0;

for (const char of word) {
  const pattern = letters[char];

  pattern?.forEach((line, row) => {
    line.split("").forEach((pixel, x) => {
      if (pixel === "1") {
        logoCells.add(`${row}-${column + x}`);
      }
    });
  });

  column += 6;
}
function GithubActivity() {
  return (
    <section className="w-full bg-[#1A1A1E] pb-7">
      <div className=" overflow-x-auto pb-2">
        <div
          className="grid min-w-[720px] grid-flow-col grid-rows-7 gap-[4px]"
          style={{
            gridTemplateColumns: "repeat(53, minmax(0, 1fr))",
          }}
        >
          {cells.map((cell) => (
            <div
              key={cell.id}
              title={
                cell.isLogo
                  ? "MonoLab UI"
                  : "Contribution activity"
              }
              className={`aspect-square rounded-[2px] border transition-all duration-200 ${cell.isLogo
                ? "border-brand-orange bg-brand-orange shadow-[0_0_5px_rgba(255,82,41,0.2)]"
                : cell.level > 6
                  ? "border-brand-gray-darker bg-brand-gray-darker"
                  : cell.level > 3
                    ? "border-brand-gray-dark bg-brand-gray-darker"
                    : "border-brand-gray-dark/60 bg-brand-gray-darker"
                }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

const cells = Array.from({ length: 53 * 7 }, (_, index) => {
  const col = Math.floor(index / 7);
  const row = index % 7;
  const isLogo = logoCells.has(`${row}-${col}`);

  // Deterministic background activity levels
  const activity = (col * 13 + row * 7 + col * row) % 9;

  return {
    id: `${col}-${row}`,
    isLogo,
    level: activity,
  };
});


const cards = [
  {
    title: "UI Components",
    description:
      "Browse a growing collection of ready-to-use components.",
    imageSrc: "/images/build.svg",
  },
  {
    title: "Blocks",
    description:
      "Blocks are under development",
    imageSrc: "/images/build-2.png",
  },
  {
    title: "Pages",
    description:
      "Will be annouced soon",
    imageSrc: "/images/build.svg",
  },
  {
    title: "Design Lab",
    description:
      "Will be announced soon",
    imageSrc: "/images/build-2.png",
  },
];

function ComponentCards() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => (
        <article
          key={card.title}
          className="group relative h-[360px] overflow-hidden rounded-lg border border-brand-gray-darker text-left transition-all duration-300 bg-[#232327]"
        >
          {/* Image / SVG area */}
          <div className="absolute inset-0">
            <Image
              src={card.imageSrc}
              alt={card.title}
              fill
              className="object-contain object-top"
            />

          </div>

          {/* Card content */}
          <div className="absolute bottom-0 left-0 right-0 flex flex-col p-6">
            <h3 className="text-xl text-foreground">
              {card.title}
            </h3>

            {/* Description appears on hover */}
            <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 ease-in-out group-hover:grid-rows-[1fr]">
              <div className="min-h-0 overflow-hidden">
                <p className="pt-2 text-sm leading-6 opacity-0 transition-opacity duration-300 ease-in-out group-hover:opacity-100">
                  {card.description}
                </p>
              </div>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

const page = () => {
  return (
    <div className="flex min-h-screen bg-backgound">
      <DocsSidebar />
      <main className="flex-1 px-8 pt-6 lg:px-16 bg-[#1A1A1E]">
        <div className="pt-[52px]">
          <div className="px-8">
            <div className="max-w-5xl mx-auto">
              <div className="flex flex-row items-center justify-between">
                <div>
                  <h1 className="text-5xl tracking-tight text-foreground">Select. Copy. Paste</h1>
                  <p className="mt-3 max-w-xl text-lg text-foreground/60">
                    A collection of beautifully designed, accessible components and a flexible code distribution system. Built for developers who want complete control over their design systems.
                  </p>
                </div>
                <div className="flex flex-row gap-3 items-center justify-center">
                  <div>
                    <Link className="bg-[#ffffff14] text-foreground px-4 py-2 rounded-lg " href="/">Back to home</Link>
                  </div>
                  <div>
                    <Link className="bg-foreground text-background px-4 py-2 rounded-lg" href="">Build with Blocks</Link>
                  </div>
                </div>
              </div>
              <div className="w-full max-w-5xl pt-20 text-lg">
                {/* <GithubActivity/> */}
                <div>
                  <p className="text-3xl pb-7">What we are building at Monolab</p>
                  <ComponentCards />
                </div>


              </div>
              <div className="w-full max-w-3xl space-y-7 pt-20 text-lg">
                <Introduction />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default page
