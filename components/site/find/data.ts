// Demo data for the directory and booking pages (lfh-storybook website-mycure-booking.vue). Not wired to hapihub.
export const doctors = [
  { slug: "juan-cruz", name: "Dr. Juan Cruz", cred: "MD, FPCP", spec: "Internal Medicine", city: "Parañaque, Metro Manila", tags: "Endocrinology · Diabetes care · Thyroid disorders · Obesity medicine · Lipid disorders" },
  { slug: "sofia-reyes", name: "Dr. Sofia Reyes", cred: "MD, FPPS", spec: "Pediatrics", city: "Quezon City, Metro Manila", tags: "Adolescent medicine" },
  { slug: "mateo-santos", name: "Dr. Mateo Santos", cred: "MD, FPAFP", spec: "Family Medicine", city: "Makati, Metro Manila", tags: "Preventive medicine" },
]
export type Doctor = (typeof doctors)[number]

export const clinics = [
  { name: "MYCURE Diagnostics Hub - Ortigas", kind: "Diagnostic Center", city: "Pasig, Metro Manila", hmo: ["Maxicare", "Intellicare", "PhilHealth", "Medicard"], tags: "Clinical laboratory · X-ray · Ultrasound", color: "#3F5A80" },
  { name: "Sanravi Family Clinic - Mandaluyong", kind: "", city: "Mandaluyong, Metro Manila", hmo: ["Maxicare", "Intellicare", "PhilHealth"], tags: "General consultation · Chronic care programme", color: "#1F7A70" },
  { name: "Bright Smile Dental Clinic", kind: "Dental Clinic", city: "Quezon City, Metro Manila", hmo: ["Maxicare", "ValuCare"], tags: "Oral prophylaxis · Tooth restoration", color: "#1A7F94" },
]

export const hmos = ["Maxicare", "Intellicare", "PhilHealth", "Medicard"]
export const specialties = [
  { label: "Internal Medicine", n: 9 },
  { label: "Family Medicine", n: 8 },
  { label: "Cardiology", n: 5 },
  { label: "Pediatrics", n: 4 },
]
export const days = [
  { d: "Today", n: 30, off: true },
  { d: "Tue", n: 1 },
  { d: "Wed", n: 2 },
  { d: "Thu", n: 3 },
  { d: "Fri", n: 4 },
  { d: "Sat", n: 5, off: true },
  { d: "Sun", n: 6, off: true },
]
export const times = ["12:30 PM", "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM", "3:00 PM"]
export const initials = (s: string) =>
  s.replace(/^Dr\. /, "").split(/\s+/).slice(0, 2).map((w) => w[0]).join("")
