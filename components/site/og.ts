export const ogKey = (r: string) => (r === "/" ? "home" : r.slice(1).replaceAll("/", "-")) + ".png"
