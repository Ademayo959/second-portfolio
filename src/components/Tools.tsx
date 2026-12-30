import { toolGroups, type ToolGroup } from "@/data/portfolio";
import Container from "./ui/Container";
import IconCircle from "./ui/IconCircle";

function GroupLabel({ group, tint }: { group: ToolGroup; tint: string }) {
  const Icon = group.icon;
  return (
    <span
      className={`inline-flex h-9 items-center gap-2 rounded-full px-5 text-[15.5px] text-ink ${tint}`}
    >
      <Icon size={12} />
      {group.label}
    </span>
  );
}

function Icons({ group }: { group: ToolGroup }) {
  return (
    <div className="flex items-center gap-[2px]">
      {group.tools.map((t) => (
        <IconCircle key={t.name} item={t} size={48} iconSize={20} />
      ))}
    </div>
  );
}

export default function Tools() {
  const { research, frontend, backend, ship } = toolGroups;

  return (
    <section id="tools" className="bg-soft py-[120px] max-md:py-20 max-sm:py-16">
      <Container className="flex flex-col items-center">
        {/* Top: research */}
        <div className="flex flex-col items-center gap-5">
          <GroupLabel group={research} tint="bg-tint-blue" />
          <Icons group={research} />
        </div>

        {/* Middle: left group / heading / right group */}
        <div className="mt-[62px] flex items-start justify-center gap-[70px] max-xl:gap-10 max-lg:mt-12 max-lg:flex-col max-lg:items-center max-lg:gap-10">
          <div className="flex flex-col items-center gap-7 pt-0 max-lg:order-2">
            <GroupLabel group={frontend} tint="bg-tint-purple" />
            <Icons group={frontend} />
          </div>

          <div className="max-w-[470px] text-center max-lg:order-1">
            <h2 className="text-[56px] leading-[1.05] font-bold tracking-[-0.035em] whitespace-nowrap text-ink max-md:text-[40px] max-sm:text-[34px] max-sm:whitespace-normal">
              Tools &amp; Capabilities
            </h2>
            <p className="mx-auto mt-5 max-w-[400px] text-base leading-[1.45] text-muted max-sm:text-[15px]">
              A mix of tools I use to research, learn, design, build and ship faster.
            </p>
          </div>

          <div className="flex flex-col items-center gap-7 max-lg:order-3 max-lg:flex-col-reverse">
            <Icons group={backend} />
            <GroupLabel group={backend} tint="bg-tint-orange" />
          </div>
        </div>

        {/* Bottom: ship */}
        <div className="mt-[52px] flex flex-col items-center gap-6 max-lg:mt-10">
          <Icons group={ship} />
          <GroupLabel group={ship} tint="bg-tint-green" />
        </div>
      </Container>
    </section>
  );
}
