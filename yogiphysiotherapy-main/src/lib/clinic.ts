export const CLINIC = {
  name: "Yogi Physiotherapy Pain Relief & Obesity Clinic",
  shortName: "Yogi Physiotherapy",
  city: "Tirupati",
  state: "Andhra Pradesh",
  country: "India",
  siteUrl: "https://yogiphysiotherapy.online",
  mapUrl: "https://maps.app.goo.gl/MVbPH95E8JQdokc19?g_st=ac",
  mapEmbedUrl:
    "https://www.google.com/maps?q=13.624714,79.420444&z=18&output=embed",
  doctor: {
    name: "Dr. G Yugandhar",
    credentials: "D.P.T., B.P.T.-MIAP",
    regNo: "LA-39306",
  },
  phone: "+919573705420",
  phoneDisplay: "+91 95737 05420",
  whatsapp: "917386044600",
  whatsappDisplay: "+91 73860 44600",
  email: "yogiphysiotherapy@gmail.com",
  address: {
    line: "19-8-12/B, Dasarimattamma, Near Mari Amma Temple, Tirupati - 517 501",
  },
  hours: {
    weekdays: "Mon  to  Sat: 8:00 AM  to  9:00 PM",
    sunday: "Sunday: By Appointment",
  },
};

export function buildWhatsAppLink(condition?: string, painNote?: string) {
  const base = `https://wa.me/${CLINIC.whatsapp}`;
  const lines = [
    `Hello Dr. Yugandhar,`,
    condition
      ? `I am looking for help with: *${condition}*.`
      : `I would like to book a physiotherapy consultation.`,
    painNote ? `My concern: ${painNote}` : `Please share available timings and next steps.`,
    `  Sent from yogiphysiotherapy.online`,
  ];
  return `${base}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export function buildCallLink() {
  return `tel:${CLINIC.phone}`;
}
