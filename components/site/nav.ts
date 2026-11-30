export const DEMO = "https://calendly.com/mycure/demo"
export const LOGIN = "https://mycure.localfirsthealth.com"

export const solutions = [
  ["/clinics", "Multi-branch clinic networks"],
  ["/corporate", "Corporate exams"],
  ["/company-clinics", "Company clinics"],
  ["/diagnostics", "Diagnostic centers"],
  ["/dental", "Dental clinics"],
  ["/skin", "Skin and aesthetic clinics"],
] as const

// Directory and booking are Phase 1B; linked to the live page as the current site does.
export const booking = ["/booking", "Online booking"] as const

export const moduleGroups = [
  { id: "front", label: "Front desk", items: [["registration", "Registration"], ["patient-flow", "Patient Flow", "queueing, booking"], ["billing", "Billing and cashier"]] },
  { id: "care", label: "Clinical care", items: [["patient-records", "Patient records"], ["pediatrics", "Pediatrics"], ["dental", "Dental"]] },
  { id: "diagnostics", label: "Diagnostics and exams", items: [["laboratory", "Laboratory"], ["imaging", "Imaging"], ["physical-exams", "Physical exams"]] },
  { id: "retail", label: "Pharmacy and retail", items: [["pharmacy", "Pharmacy"], ["inventory", "Inventory"], ["pos", "POS"]] },
  { id: "office", label: "Head office and team", items: [["analytics", "Analytics"], ["hr-attendance", "HR and attendance"], ["team-chat", "Team chat"]] },
] as const
