export const siteConfig = {
  name: "Evidence Based Medical Diagnostic Centre",
  shortName: "Evidence Based Diagnostics",
  leadership: {
    ceoName: "Rad. Benjamin Ezeme",
    ceoTitle: "Chief Executive Officer and Managing Director",
    portraitSrc: "/images/leadership/ceo-placeholder.jpg",
  },
  location: {
    address: "St. John of God Secondary School Road, Awka, Anambra State, Nigeria",
    plusCode: "639F+H7P, Awka 420110, Anambra State, Nigeria",
    mapsQuery: "639F+H7P, Awka 420110, Anambra State, Nigeria",
  },
  contact: {
    phoneDisplay: "08030944737",
    phoneHref: "tel:+2348030944737",
    whatsappNumber: "2348030944737",
    whatsappDefaultMessage:
      "Hello Evidence Based Medical Diagnostic Centre, I would like to make an enquiry about your diagnostic services.",
    email: "ezemebenjaminchika@gmail.com",
    emailHref: "mailto:ezemebenjaminchika@gmail.com",
  },
  hours: [
    { days: "Monday – Saturday", time: "8:00 AM – 6:00 PM" },
    { days: "Sunday", time: "Closed" },
  ],
  hoursDetailed: [
    { day: "Monday", hours: "8:00 AM – 6:00 PM" },
    { day: "Tuesday", hours: "8:00 AM – 6:00 PM" },
    { day: "Wednesday", hours: "8:00 AM – 6:00 PM" },
    { day: "Thursday", hours: "8:00 AM – 6:00 PM" },
    { day: "Friday", hours: "8:00 AM – 6:00 PM" },
    { day: "Saturday", hours: "8:00 AM – 6:00 PM" },
    { day: "Sunday", hours: "Closed" },
  ],
  seo: {
    title: "Evidence Based Medical Diagnostic Centre | Medical Diagnostics in Awka",
    description:
      "Evidence Based Medical Diagnostic Centre in Awka, Anambra State, offers radiology, ultrasound, ECG, EEG and comprehensive laboratory diagnostic services. Contact us for enquiries and appointments.",
    keywords: [
      "Medical diagnostic centre in Awka",
      "Diagnostic centre in Anambra State",
      "Medical laboratory in Awka",
      "X-ray services in Awka",
      "Ultrasound scan in Awka",
      "Laboratory tests in Awka",
      "ECG and EEG services in Awka",
      "Medical screening in Awka",
      "Evidence Based Medical Diagnostic Centre",
    ],
  },
} as const;

export function buildWhatsAppUrl(message = siteConfig.contact.whatsappDefaultMessage): string {
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
