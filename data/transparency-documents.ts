export interface TransparencyDocument {
  title: string;
  href: string;
  date?: string;
}

function documentLink(fileName: string) {
  return `/documents/transparency/${encodeURIComponent(fileName)}`;
}

export const philgepsPostings: TransparencyDocument[] = [
  {
    date: "July 24, 2026",
    title: "Request for Quotation of ICT equipment for instructional use",
    href: documentLink(
      "7-24-2026 Request for Quotation of ICT equipment for instructional use.pdf",
    ),
  },
  {
    date: "July 24, 2026",
    title: "Purchase Request of ICT equipment for instructional use",
    href: documentLink(
      "7-24-2026 Purchase Request of ICT equipment for instructional use.pdf",
    ),
  },
  {
    date: "July 3, 2026",
    title: "Request for Quotation of photocopying machine for instructional use",
    href: documentLink(
      "07-03-2026 Request for Quotation of Phocopying machine for instructional use.pdf",
    ),
  },
  {
    date: "June 1, 2026",
    title: "Request for Quotation of supplies and materials for instructional use",
    href: documentLink(
      "06-01-2026 Request for Quotation of Supplies and materials for instructional use.pdf",
    ),
  },
  {
    date: "June 1, 2026",
    title: "Purchase Request of supplies and materials for instructional use",
    href: documentLink(
      "06-01-2026 Purchase Request of Supplies and materials for instructional use.pdf",
    ),
  },
  {
    date: "May 19, 2026",
    title:
      "Request for Quotation of supplies and materials for WorldSkills Philippines MIMAROPA use",
    href: documentLink(
      "5-19-026 Request of Quotation of supplies and materials for world skills Philippines MIMAROPA use.pdf",
    ),
  },
  {
    date: "May 19, 2026",
    title:
      "Purchase Request of supplies and materials for WorldSkills Philippines MIMAROPA use",
    href: documentLink(
      "5-19-026 Purchase Request of supplies and materials for world skills Philippines MIMAROPA use.pdf",
    ),
  },
  {
    date: "March 6, 2026",
    title:
      "Request for Quotation #21 of tools and equipment for the UTPRAS registration of Commercial Air-Conditioning Installation Servicing NC III use",
    href: documentLink(
      "03-06-2026 Request for Quotation No.21 of Tools and equipment for the UTPRAS registration of Commercial air-conditioning Installation Servicing NC III use.pdf",
    ),
  },
  {
    date: "March 6, 2026",
    title:
      "Purchase Request #22 of supplies and materials for the registration of Automotive Servicing NC III and NC IV",
    href: documentLink(
      "03-06-2026 Purchase Request No.22 of supplies and materials for the registration of Automotive Servicing NC III and NC IV.pdf",
    ),
  },
  {
    date: "March 6, 2026",
    title:
      "Purchase Request #21 of tools and equipment for the UTPRAS registration of Commercial Air-Conditioning Installation Servicing NC III use",
    href: documentLink(
      "03-06-2026 Purchase Request No.21 of Tools and equipment for the UTPRAS registration of Commercial air-conditioning Installation Servicing NC III use.pdf",
    ),
  },
  {
    date: "March 6, 2026",
    title:
      "Request for Quotation of supplies and materials for SMAW NC I and SMAW NC II training and assessment use",
    href: documentLink(
      "03-06-2026 Request for Quotation of supplies and materials for SMAW NC I and SMAW NCII training and assessment use.pdf",
    ),
  },
  {
    date: "March 6, 2026",
    title:
      "Purchase Request of supplies and materials for SMAW NC I and SMAW NC II training and assessment use",
    href: documentLink(
      "03-06-2026 Purchse Request of supplies and materials for SMAW NC I and SMAW NCII training and assessment use.pdf",
    ),
  },
  {
    date: "March 6, 2026",
    title:
      "Request for Quotation #20 of supplies and materials for the program registration of SMAW NC IV",
    href: documentLink(
      "03-06-2026 Request for Quotation No. 20 of supplies and materials for the program registration of SMAW NC IV.pdf",
    ),
  },
  {
    date: "March 6, 2026",
    title:
      "Request for Quotation #22 of supplies and materials for the registration of Automotive Servicing NC III and NC IV",
    href: documentLink(
      "03-06-2026 Request Quotation No.22 of supplies and materials for the registration of Automotive Servicing NC III and NC IV.pdf",
    ),
  },
  {
    date: "March 6, 2026",
    title:
      "Request for Quotation #20 of supplies and materials for the program registration of SMAW NC IV",
    href: documentLink(
      "03-06-2026 Request QuotationNo.20 of supplies and materials for the program registration of SMAW NC IV.pdf",
    ),
  },
  {
    date: "March 6, 2026",
    title:
      "Purchase Request #20 of supplies and materials for the program registration of SMAW NC IV",
    href: documentLink(
      "03-06-2026 Purchase Request No.20 of supplies and materials for the program registration of SMAW NC IV.pdf",
    ),
  },
];

export const annualProcurementPlans: TransparencyDocument[] = [
  {
    title: "Annual Procurement Plan (APP) - Non-CSE 2024",
    href: documentLink("APP NON-CSE 2024 (1).pdf"),
  },
];
