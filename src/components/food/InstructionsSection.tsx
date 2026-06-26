type InstructionsSectionProps = {
  instructions: string;
};

export default function InstructionsSection({
  instructions,
}: InstructionsSectionProps) {
  const steps = instructions
    .split(/\r?\n/)
    .map((step) => step.trim())
    .filter(Boolean);

  return (
    <section>
      <div className="mb-8 flex items-center justify-between">
        <h2 className="font-serif text-4xl text-[#2F241F]">
          Instructions
        </h2>

        <span className="rounded-full bg-[#F5E7D6] px-4 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-[#A17858]">
          {steps.length} Steps
        </span>
      </div>

      <div className="space-y-8">
        {steps.map((step, index) => (
          <div
            key={index}
            className="flex gap-6 border-b border-dashed border-[#DDB892] pb-8 last:border-none"
          >
            <div className="min-w-[60px]">
              <span className="font-serif text-4xl italic text-[#C86A3B]">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>

            <p className="leading-8 text-[#5B4A42]">
              {step}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}