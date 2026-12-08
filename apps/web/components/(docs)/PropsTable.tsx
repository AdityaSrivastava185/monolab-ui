import { getComponentEntry, getVariant } from "@/registry";

interface PropsTableProps {
  /** Component slug in the registry, e.g. "accordion". */
  name: string;
  /** Variant slug; defaults to the first variant. */
  variant?: string;
}

export default function PropsTable({ name, variant }: PropsTableProps) {
  const entry = getComponentEntry(name);
  if (!entry) {
    throw new Error(`PropsTable: unknown component "${name}"`);
  }

  const variantMeta = variant
    ? getVariant(entry, variant)
    : entry.meta.variants[0];
  if (!variantMeta) {
    throw new Error(`PropsTable: unknown variant "${variant}" of "${name}"`);
  }

  return (
    <div className="my-6 overflow-x-auto rounded-xl border border-[#27272b]">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="border-b border-[#27272b] bg-[#17171b] text-left">
            <th className="px-4 py-2.5 font-medium text-[#e4e4e7]">Prop</th>
            <th className="px-4 py-2.5 font-medium text-[#e4e4e7]">Type</th>
            <th className="px-4 py-2.5 font-medium text-[#e4e4e7]">Default</th>
            <th className="px-4 py-2.5 font-medium text-[#e4e4e7]">
              Description
            </th>
          </tr>
        </thead>
        <tbody>
          {variantMeta.props.map((prop) => (
            <tr
              key={prop.name}
              className="border-b border-[#27272b] last:border-b-0"
            >
              <td className="px-4 py-2.5 font-mono text-[13px] text-[#e4e4e7]">
                {prop.name}
              </td>
              <td className="px-4 py-2.5 font-mono text-[13px] text-[#e4e4e7]">
                {prop.type}
              </td>
              <td className="px-4 py-2.5 font-mono text-[13px] text-[#6d6d78]">
                {prop.default}
              </td>
              <td className="px-4 py-2.5 leading-6 text-[#a1a1aa]">
                {prop.description}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
