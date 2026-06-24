type InstructionsSectionProps = {
  instructions: string;
};

export default function InstructionsSection({
  instructions,
}: InstructionsSectionProps) {
  const paragraphs = instructions
    .split(/\r?\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  return (
    <section className="space-y-5">
      <h2 className="text-2xl font-bold text-zinc-950">Instructions</h2>
      <div className="space-y-4 rounded-lg border border-black/10 bg-white p-5 text-base leading-8 text-zinc-700 md:p-6">
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </section>
  );
}
