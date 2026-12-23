// src/data/equipment.ts
export interface EquipmentItem {
  id: string;
  name: string;
  category: "Radiology & Imaging" | "Laboratory Analyzers" | "Support & Storage";
  description: string;
  imageSrc: string;
  isPlaceholder: boolean;
}

export const equipmentList: EquipmentItem[] = [
  { id: "agfa-digitizer", name: "AGFA Digitizer", category: "Radiology & Imaging", description: "Digital capture unit supporting radiography workflows.", imageSrc: "/images/equipment/agfa-digitizer-placeholder.jpg", isPlaceholder: true },
  { id: "agfa-printer", name: "AGFA Printer", category: "Radiology & Imaging", description: "Medical film and diagnostic output printing system.", imageSrc: "/images/equipment/agfa-printer-placeholder.jpg", isPlaceholder: true },
  { id: "amx4-plus", name: "AMX4 Plus X-ray Machine", category: "Radiology & Imaging", description: "Mobile/radiographic X-ray unit for clinical imaging.", imageSrc: "/images/equipment/amx4-plus-placeholder.jpg", isPlaceholder: true },
  { id: "siemens-x300", name: "Siemens X300 Trolley", category: "Radiology & Imaging", description: "Ultrasound imaging platform for sonographic studies.", imageSrc: "/images/equipment/siemens-x300-placeholder.jpg", isPlaceholder: true },
  { id: "haematology-analyzer", name: "Haematology Analyzer", category: "Laboratory Analyzers", description: "Automated blood cell counting and profiling instrument.", imageSrc: "/images/equipment/haematology-analyzer-placeholder.jpg", isPlaceholder: true },
  { id: "finecare", name: "Finecare Hormonal/Chemistry Machine", category: "Laboratory Analyzers", description: "Point-of-care immunoassay and chemistry testing system.", imageSrc: "/images/equipment/finecare-placeholder.jpg", isPlaceholder: true },
  { id: "chemistry-analyzer", name: "Chemistry Analyzer Machine", category: "Laboratory Analyzers", description: "Clinical chemistry analyzer for metabolic assays.", imageSrc: "/images/equipment/chemistry-analyzer-placeholder.jpg", isPlaceholder: true },
  { id: "microscopes", name: "Microscopes", category: "Laboratory Analyzers", description: "Optical microscopes for smear, cellular, and microbiology review.", imageSrc: "/images/equipment/microscopes-placeholder.jpg", isPlaceholder: true },
  { id: "haematocrit", name: "Haematocrit Machine", category: "Laboratory Analyzers", description: "Centrifugation/measurement equipment for packed cell volume.", imageSrc: "/images/equipment/haematocrit-placeholder.jpg", isPlaceholder: true },
  { id: "electrophoresis", name: "Electrophoresis Machine", category: "Laboratory Analyzers", description: "Separation system for specialized protein/haemoglobin analysis.", imageSrc: "/images/equipment/electrophoresis-placeholder.jpg", isPlaceholder: true },
  { id: "blood-bank-fridge", name: "Blood Bank Refrigerator", category: "Support & Storage", description: "Temperature-controlled storage for blood products.", imageSrc: "/images/equipment/blood-bank-fridge-placeholder.jpg", isPlaceholder: true },
  { id: "lab-ovum", name: "Lab Ovum", category: "Support & Storage", description: "Dedicated laboratory unit (replace photo/spec when confirmed).", imageSrc: "/images/equipment/lab-ovum-placeholder.jpg", isPlaceholder: true },
  { id: "other-equipment", name: "Other Diagnostic and Laboratory Equipment", category: "Support & Storage", description: "Additional supporting instruments across imaging and lab benches.", imageSrc: "/images/equipment/other-equipment-placeholder.jpg", isPlaceholder: true },
];
