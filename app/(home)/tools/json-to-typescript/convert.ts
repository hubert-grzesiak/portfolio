function infer(items: unknown[], level: number): string {
  if (level > 32) throw new Error("Use JSON with at most 32 nesting levels.");
  const types = new Set<string>();
  const arrays: unknown[] = [];
  let hasArrays = false;
  const fields = new Map<string, unknown[]>();
  let objects = 0;
  for (const item of items) {
    if (item === null) types.add("null");
    else if (Array.isArray(item)) {
      hasArrays = true;
      for (const value of item) arrays.push(value);
    } else if (typeof item === "object") {
      objects++;
      for (const [key, value] of Object.entries(item)) {
        const existing = fields.get(key);
        if (existing) existing.push(value);
        else fields.set(key, [value]);
      }
    } else types.add(typeof item);
  }
  if (hasArrays)
    types.add(
      "Array<" + (arrays.length ? infer(arrays, level + 1) : "unknown") + ">",
    );
  if (objects) {
    const indent = "  ".repeat(level);
    const props = Array.from(fields, ([key, values]) => {
      const name = /^[A-Za-z_$][\w$]*$/.test(key) ? key : JSON.stringify(key);
      return (
        indent +
        "  " +
        name +
        (values.length < objects ? "?" : "") +
        ": " +
        infer(values, level + 1) +
        ";"
      );
    });
    types.add(
      props.length
        ? "{\n" + props.join("\n") + "\n" + indent + "}"
        : "Record<string, unknown>",
    );
  }
  return Array.from(types).join(" | ");
}

export function convert(source: string, name: string) {
  if (!/^[A-Z][\w$]*$/.test(name) || ["Array", "Record"].includes(name))
    throw new Error(
      "Choose a type name like Product or ApiResponse. Array and Record are reserved here.",
    );
  if (source.length > 100000)
    throw new Error("Use a sample under 100,000 characters.");
  let input: unknown;
  try {
    input = JSON.parse(source);
  } catch {
    throw new Error(
      "Invalid JSON. Check double quotes, brackets and trailing commas.",
    );
  }
  return "export type " + name + " = " + infer([input], 0) + ";\n";
}
