// src/data/facilities.ts
export interface FacilityItem {
  id: string;
  name: string;
  description: string;
  imageSrc: string;
  isPlaceholder: boolean;
}

export const facilitiesList: FacilityItem[] = [
  { id: "reception", name: "Reception Area", description: "Patient check-in, registration, and enquiry desk.", imageSrc: "/images/facilities/reception-placeholder.jpg", isPlaceholder: true },
  { id: "sample-collection", name: "Sample Collection Room", description: "Dedicated phlebotomy and specimen intake area.", imageSrc: "/images/facilities/sample-collection-placeholder.jpg", isPlaceholder: true },
  { id: "laboratory-testing", name: "Laboratory Testing Room", description: "Analytical workspace for haematology, chemistry, and microbiology.", imageSrc: "/images/facilities/laboratory-testing-placeholder.jpg", isPlaceholder: true },
  { id: "xray-room", name: "X-ray Room", description: "Shielded room configured for radiographic examinations.", imageSrc: "/images/facilities/xray-room-placeholder.jpg", isPlaceholder: true },
  { id: "xray-review", name: "X-ray Review Room", description: "Dedicated viewing area for image inspection and reporting.", imageSrc: "/images/facilities/xray-review-placeholder.jpg", isPlaceholder: true },
  { id: "ultrasound-room", name: "Ultrasound Room", description: "Private examination suite for 3D, TVS, small parts, and Doppler scans.", imageSrc: "/images/facilities/ultrasound-room-placeholder.jpg", isPlaceholder: true },
  { id: "ecg-eeg-room", name: "ECG/EEG Room", description: "Quiet room set up for cardiac and neurological recordings.", imageSrc: "/images/facilities/ecg-eeg-room-placeholder.jpg", isPlaceholder: true },
];
