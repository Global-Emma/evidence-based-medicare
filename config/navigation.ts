export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string; description: string }[];
}

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  {
    label: "Services",
    href: "/services",
    children: [
      {
        label: "Radiology & Imaging",
        href: "/services#radiology",
        description: "Digital X-rays, special studies, 3D/TVS ultrasound, Doppler",
      },
      {
        label: "Cardiac & Neurological",
        href: "/services#cardiac-neuro",
        description: "ECG and EEG investigations",
      },
      {
        label: "Laboratory Services",
        href: "/services#laboratory",
        description: "Haematology, chemistry, hormones, microbiology & screenings",
      },
    ],
  },
  { label: "Equipment", href: "/equipment" },
  { label: "Facilities", href: "/facilities" },
  { label: "Contact", href: "/contact" },
];
