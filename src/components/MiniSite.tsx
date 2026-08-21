type Theme = "business" | "product" | "personal" | "restaurant" | "fitness" | "ecommerce";

const palettes: Record<Theme, { bg: string; accent: string; sub: string }> = {
  business: { bg: "from-[#12131a] to-[#1a1c26]", accent: "bg-accent", sub: "bg-white/10" },
  product: { bg: "from-[#0f1620] to-[#16202c]", accent: "bg-[#4AA8FF]", sub: "bg-white/10" },
  personal: { bg: "from-[#1a1512] to-[#241c17]", accent: "bg-[#FF9D4A]", sub: "bg-white/10" },
  restaurant: { bg: "from-[#1a1210] to-[#241713]", accent: "bg-[#E8593B]", sub: "bg-white/10" },
  fitness: { bg: "from-[#0f1a12] to-[#16241a]", accent: "bg-[#4ADE80]", sub: "bg-white/10" },
  ecommerce: { bg: "from-[#160f1a] to-[#201626]", accent: "bg-[#C98CFF]", sub: "bg-white/10" },
};

/** Small abstract, CSS-drawn layout standing in for a real website preview. */
export default function MiniSite({ theme = "business" }: { theme?: Theme }) {
  const p = palettes[theme];
  return (
    <div className={`h-full w-full bg-gradient-to-br ${p.bg} p-4 flex flex-col gap-3`}>
      <div className="flex items-center justify-between">
        <div className={`h-2 w-14 rounded-full ${p.sub}`} />
        <div className="flex gap-2">
          <div className={`h-2 w-6 rounded-full ${p.sub}`} />
          <div className={`h-2 w-6 rounded-full ${p.sub}`} />
          <div className={`h-2 w-6 rounded-full ${p.sub}`} />
        </div>
      </div>
      <div className="flex-1 flex flex-col gap-2 justify-center">
        <div className="h-4 w-3/4 rounded-full bg-white/25" />
        <div className="h-4 w-1/2 rounded-full bg-white/25" />
        <div className={`h-2.5 w-20 rounded-full ${p.accent} mt-2`} />
      </div>
      <div className="grid grid-cols-3 gap-2">
        <div className={`h-10 rounded-md ${p.sub}`} />
        <div className={`h-10 rounded-md ${p.sub}`} />
        <div className={`h-10 rounded-md ${p.sub}`} />
      </div>
    </div>
  );
}
