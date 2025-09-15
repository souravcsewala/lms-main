export const brochureData = [
  { category: "mbbs", brochure_link: "https://farzbrochures.s3.ap-south-1.amazonaws.com/Farz+Academy_MRCP+(UK)+_Brochure.pdf" },
  { category: "neetpg", brochure_link: "https://farzbrochures.s3.ap-south-1.amazonaws.com/Farz+Academy_MRCP+(UK)+_Brochure.pdf" },
  { category: "mrcp-part-1", brochure_link: "https://farzbrochures.s3.ap-south-1.amazonaws.com/Farz+Academy_MRCP+(UK)+_Brochure.pdf" },
  { category: "mrcp-part-2", brochure_link: "https://farzbrochures.s3.ap-south-1.amazonaws.com/Farz+Academy_MRCP+(UK)+_Brochure.pdf" },
  { category: "mrcp-paces", brochure_link: "https://farzbrochures.s3.ap-south-1.amazonaws.com/Farz+Academy_MRCP+(UK)+_Brochure.pdf" },
  { category: "critical-care", brochure_link: "https://farzbrochures.s3.ap-south-1.amazonaws.com/EDIC+Brochure+-+(updated).pdf" }
];

export const getBrochureLink = (category) => {
  const brochure = brochureData.find(item => item.category === category);
  return brochure ? brochure.brochure_link : brochureData[2].brochure_link; // Default to mrcp-part-1
};