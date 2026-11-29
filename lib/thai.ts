/** True when the text contains Thai script (U+0E00–U+0E7F). */
export const hasThai = (text: unknown): boolean => typeof text === "string" && /[฀-๿]/.test(text);
