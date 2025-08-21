// ----------------- Types -----------------
export type ExtractPlaceholders<S extends string> =
  S extends `${string}{{${infer Param}}}${infer Rest}`
    ? Param | ExtractPlaceholders<Rest>
    : never;

export type ParamsFor<S extends string> =
  ExtractPlaceholders<S> extends never
    ? {} // no placeholders
    : { [K in ExtractPlaceholders<S>]: string };

// ----------------- Formatter Factory -----------------
export function createFormatter<
  T extends Record<string, string>
>(templates: T) {
  return function format<K extends keyof T>(
    key: K,
    params: ParamsFor<T[K]>
  ): string {
    const template = templates[key];
    return template.replace(/{{(\w+)}}/g, (_, k: string): string => {
      if (!(k in params)) {
        // Runtime safety: show placeholder if missing
        return `<${k}>`;
      }
      // ✅ Explicit cast ensures always string
      return String(params[k as keyof typeof params]);
    });
  };
}
