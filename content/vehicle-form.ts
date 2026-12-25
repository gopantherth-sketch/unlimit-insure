// Car selector text (X8). Final text W9, drafted by Gemini and approved by the owner on 2026-11-17.
// The label and placeholder are short so they fit one line in the desktop column.

export const vehicleForm = {
  /** Optional free-text sub-model / engine size, after "ปีรถ". Not used for pricing or matching. */
  trim: {
    label: "รุ่นย่อย (ไม่บังคับ)",
    placeholder: "เช่น 1.8 Sport",
    hint: "ช่วยให้ที่ปรึกษาเช็กราคาได้ตรงรุ่นขึ้น",
  },
  /** UNL#94: the car is not in the lists, so the customer types it. */
  typed: {
    brandOption: "ไม่พบยี่ห้อ พิมพ์เอง",
    modelOption: "ไม่พบรุ่น พิมพ์เอง",
    yearOption: "ไม่พบปี พิมพ์เอง",
    label: "พิมพ์ยี่ห้อ รุ่น และปีรถ",
    placeholder: "เช่น BMW 320d ปี 2018",
    back: "กลับไปเลือกจากรายการ",
    error: "กรุณาพิมพ์ยี่ห้อ รุ่น และปีรถ",
  },
  /** Car text in summaries and LINE messages, e.g. "Toyota Corolla Cross 2022 · 1.8 Hybrid Premium". */
  withTrim: (car: string, trim?: string | null) => (trim ? `${car} · ${trim}` : car),
};
