import {} from "react";

interface BulletItem {
  title?: string;
  text: string;
}

interface Section {
  heading?: string;
  paragraphs?: string[];
  bullets?: BulletItem[];
}

interface Breadcrumb {
  label: string;
  href: string;
}

interface LegalPageData {
  slug: string;
  title: string;
  subtitle: string;
  breadcrumbs: Breadcrumb[];
  sections: Section[];
}

export const legalPages: Record<string, LegalPageData> = {
  "terms-service": {
    slug: "terms-service",
    title: "Terms of Service",
    subtitle:
      "Please read these terms carefully before placing an order or using our services. By engaging with SGS & Company, you agree to be bound by these terms and conditions.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Terms of Service", href: "/terms-service" },
    ],
    sections: [
      // 1 section
      {
        heading: "Introduction",
        paragraphs: [
          "These Terms of Service (Terms) govern the relationship between SGS & Company (we, us, our, or the Company) and our clients (you, your, or the Client) regarding the supply and distribution of industrial and specialty chemicals. These Terms apply to all quotations, orders, sales, and deliveries made by SGS & Company.",
          "By placing an order with SGS & Company, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service, along with our Privacy Policy and any additional terms specific to particular products or services.",
        ],
      },
      // 1. Company Information
      {
        heading: "1. Company Information",
        paragraphs: ["Registered Name: SGS & Company"],
        bullets: [
          {
            title: "Registered Address:",
            text: "212, K10 GRAND, B/H Atlantis K10, Sarabhai Campus, Alkapuri Road, Vadodara, Gujarat - 390007, India",
          },
          {
            title: "Contact Information:",
            text: "Phone: +91 9727710583, Email: sales@sgscompany.in",
          },
          {
            title: "Business Type:",
            text: "Authorized Dealers and Distributors of Industrial and Specialty Chemicals",
          },
          { title: "Year Established:", text: "2016" },
        ],
      },
      // 2. Scope of Services
      {
        heading: "2. Scope of Services",
      },
      {
        heading: "2.1 Products and Services",
        paragraphs: [
          "SGS & Company supplies industrial and specialty chemicals including but not limited to Zinc Oxide, Bleaching Powder, Sodium Bicarbonate, Boric Acid, Citric Acid, Caustic Soda, Calcium Chloride, and other chemicals across various grades (technical, industrial, food, pharmaceutical, cosmetic).",
        ],
      },
      {
        heading: "2.2 Authorized Dealership",
        paragraphs: [
          "We are authorized dealers for Reliance Industries Limited, Gujarat Narmada Valley Fertilizers & Chemicals Ltd. (GNFC), and Gujarat Alkalies and Chemicals Limited (GACL). Products from these manufacturers are supplied under their respective terms and warranties.",
        ],
      },
      {
        heading: "2.3 Service Limitations",
        paragraphs: [
          "We reserve the right to refuse service, terminate accounts, or cancel orders at our sole discretion, particularly in cases of suspected fraud, violation of these Terms, or circumstances beyond our reasonable control.",
        ],
      },
      // 3. Quotations and Orders
      {
        heading: "3. Quotations and Orders",
      },
      {
        heading: "3.1 Quotation Validity",
        paragraphs: [
          "All quotations provided by SGS & Company are valid for 7 days from the date of issue unless otherwise specified. Prices, availability, and terms stated in quotations are subject to change after the validity period.",
        ],
      },
      {
        heading: "3.2 Order Acceptance",
        paragraphs: [
          "A quotation does not constitute a binding offer. Orders become binding only upon our written acceptance (via email, purchase order confirmation, or invoice issuance). We reserve the right to accept or decline any order.",
        ],
      },
      {
        heading: "3.3 Order Accuracy",
        paragraphs: [
          "Clients are responsible for ensuring that all order details (product specifications, quantities, grades, delivery address, contact information) are accurate. SGS & Company is not liable for errors in orders resulting from incorrect information provided by the Client.",
        ],
      },
      {
        heading: "3.4 Order Modifications",
        paragraphs: [
          "Once an order is confirmed, modifications or cancellations must be requested immediately. We will make reasonable efforts to accommodate changes, but modifications after dispatch cannot be guaranteed. Cancellation fees may apply for confirmed orders.",
        ],
      },
      {
        heading: "3.5 Minimum Order Quantities",
        paragraphs: [
          "Certain products may have minimum order quantity (MOQ) requirements. MOQs vary by product and will be communicated during the quotation process.",
        ],
      },
      // 4. Pricing and Payment
      {
        heading: "4. Pricing and Payment",
      },
      {
        heading: "4.1 Pricing",
        paragraphs: [
          "All prices are quoted in Indian Rupees (INR). Prices are subject to change based on market conditions, manufacturer pricing changes, or government regulations. Confirmed orders will be honored at the agreed price.",
        ],
      },
      {
        heading: "4.2 Taxes and Duties",
        paragraphs: [
          "Goods and Services Tax (GST) and any other applicable taxes, duties, or charges are additional to the quoted price unless explicitly stated as inclusive. Clients are responsible for all applicable taxes.",
        ],
      },
      {
        heading: "4.3 Payment Terms",
        paragraphs: [
          "Payment terms are established on a case-by-case basis and specified in the quotation or invoice. Standard payment terms include:",
        ],
        bullets: [
          {
            title: "New Clients:",
            text: "Advance payment or payment against delivery",
          },
          {
            title: "Established Clients:",
            text: "Credit terms as mutually agreed",
          },
          {
            title: "Bulk Orders:",
            text: "Payment terms negotiated separately",
          },
        ],
      },
      {
        heading: "4.4 Payment Methods",
        paragraphs: [
          "We accept payment via bank transfer (NEFT/RTGS/IMPS), cheques, demand drafts, and approved online payment systems. Payment details will be provided with the invoice.",
        ],
      },
      {
        heading: "4.5 Late Payment",
        paragraphs: [
          "For credit accounts, payment is due within the agreed credit period. Late payments may incur interest charges at 2% per month or the maximum rate permitted by law, whichever is lower. We reserve the right to suspend further deliveries until outstanding payments are cleared.",
        ],
      },
      {
        heading: "4.6 Currency and Foreign Exchange",
        paragraphs: [
          "All transactions are conducted in INR. Any foreign exchange fluctuations affecting import costs may result in price adjustments for products not yet confirmed.",
        ],
      },
      // 5. Product Quality and Specifications
      {
        heading: "5. Product Quality and Specifications",
      },
      {
        heading: "5.1 Quality Assurance",
        paragraphs: [
          "SGS & Company maintains quality control procedures for all products. Products are sourced from reputable manufacturers and undergo quality verification before dispatch.",
        ],
      },
      {
        heading: "5.2 Product Specifications",
        paragraphs: [
          "Products will conform to the specifications stated in the quotation and accompanying Certificate of Analysis (CoA). Technical specifications, grade information, and purity levels are provided based on manufacturer data.",
        ],
      },
      {
        heading: "5.3 Certificates and Documentation",
        paragraphs: ["Each shipment includes:"],
        bullets: [
          { text: "Commercial Invoice with GST" },
          { text: "Certificate of Analysis (CoA)" },
          { text: "Material Safety Data Sheet (MSDS)" },
          { text: "Manufacturer's Test Certificate" },
          { text: "Batch traceability information" },
          { text: "Grade-specific certifications where applicable" },
        ],
      },
      {
        heading: "5.4 Product Variations",
        paragraphs: [
          "Minor variations in specifications within industry-accepted tolerances do not constitute a breach of quality standards. Significant deviations will be addressed under our Quality Complaints procedure.",
        ],
      },
      {
        heading: "5.5 Third-Party Products",
        paragraphs: [
          "For products manufactured by third parties, manufacturer warranties and specifications apply. SGS & Company acts as a distributor and is not responsible for manufacturing defects beyond facilitating resolution with the manufacturer.",
        ],
      },
      // 6. Delivery and Logistics
      {
        heading: "6. Delivery and Logistics",
      },
      {
        heading: "6.1 Delivery Terms",
        paragraphs: [
          "Delivery terms (Ex-Works, FOB, CIF, etc.) will be clearly specified in the quotation. Unless otherwise agreed, standard delivery terms apply where risk transfers upon dispatch from our warehouse.",
        ],
      },
      {
        heading: "6.2 Delivery Timeline",
        paragraphs: [
          "Estimated delivery times are provided in good faith based on current logistics conditions. While we make every effort to meet delivery schedules, delivery dates are approximate and not guaranteed. We are not liable for delays caused by circumstances beyond our reasonable control.",
        ],
      },
      {
        heading: "6.3 Delivery Location",
        paragraphs: [
          "Products will be delivered to the address specified by the Client. It is the Client's responsibility to provide accurate delivery information including contact person, phone number, and any special delivery instructions.",
        ],
      },
      {
        heading: "6.4 Delivery Charges",
        paragraphs: [
          "Delivery charges are specified in the quotation. For certain bulk orders or locations, delivery charges may be included in the product price. Clients are responsible for any additional charges such as octroi, toll taxes, or local duties unless explicitly agreed otherwise.",
        ],
      },
      {
        heading: "6.5 Delivery Acceptance",
        paragraphs: [
          "Upon delivery, the Client or authorized representative must inspect the shipment for quantity and obvious external damage. Acceptance of delivery constitutes confirmation that the shipment was received in apparent good condition.",
        ],
      },
      {
        heading: "6.6 Failed Delivery",
        paragraphs: [
          "If delivery cannot be completed due to incorrect address, unavailability of recipient, or refusal to accept delivery, additional delivery charges and storage fees may apply. Risk of loss transfers to the Client upon failed delivery attempt.",
        ],
      },
      {
        heading: "6.7 Force Majeure",
        paragraphs: [
          "SGS & Company is not liable for delays or failure to deliver due to circumstances beyond our control including but not limited to natural disasters, pandemics, government actions, transportation disruptions, labor strikes, or supplier failures.",
        ],
      },
      // 7. Risk and Title
      {
        heading: "7. Risk and Title",
      },
      {
        heading: "7.1 Transfer of Risk",
        paragraphs: [
          "Risk of loss or damage to products passes to the Client:",
        ],
        bullets: [
          {
            text: "Upon dispatch from our warehouse (for standard deliveries)",
          },
          {
            text: "Upon collection by Client or Client's representative (for self-collection)",
          },
          { text: "As otherwise specified in delivery terms" },
        ],
      },
      {
        heading: "7.2 Transfer of Title",
        paragraphs: [
          "Title to products passes to the Client upon full payment of the invoice amount. Until full payment is received, SGS & Company retains ownership of the products.",
        ],
      },
      {
        heading: "7.3 Insurance",
        paragraphs: [
          "Products are insured during transit through our logistics partners. Clients may arrange additional insurance at their own expense if desired.",
        ],
      },
      // 8. Quality Complaints and Returns
      {
        heading: "8. Quality Complaints and Returns",
      },
      {
        heading: "8.1 Inspection Period",
        paragraphs: [
          "Clients must inspect products immediately upon receipt. Any quality concerns, quantity discrepancies, or damage must be reported within 7 days of delivery for consideration.",
        ],
      },
      {
        heading: "8.2 Complaint Procedure",
        paragraphs: [
          "Quality complaints must be submitted in writing to sales@sgscompany.in and include:",
        ],
        bullets: [
          { text: "Order number and invoice details" },
          { text: "Batch number from the product label" },
          { text: "Detailed description of the issue" },
          { text: "Supporting evidence (photographs, test reports)" },
          { text: "Quantity affected" },
        ],
      },
      {
        heading: "8.3 Investigation",
        paragraphs: [
          "Upon receiving a complaint, we will investigate by reviewing batch records, CoA, and client-provided evidence. We may request samples for independent testing.",
        ],
      },
      {
        heading: "8.4 Resolution",
        paragraphs: ["If a quality issue is confirmed:"],
        bullets: [
          {
            text: "We will replace the defective product at no additional cost, or",
          },
          { text: "Provide a credit note for the affected quantity, or" },
          { text: "Offer another mutually acceptable resolution" },
        ],
      },
      {
        heading: "8.5 Returns Policy",
        paragraphs: [
          "Products cannot be returned without prior written authorization. Returns are only accepted for:",
        ],
        bullets: [
          { text: "Confirmed quality issues" },
          { text: "Wrong products shipped due to our error" },
          {
            text: "Damaged products (damage must be reported immediately upon delivery)",
          },
        ],
      },
      {
        heading: "8.6 Non-Returnable Products",
        paragraphs: ["The following are not eligible for return:"],
        bullets: [
          {
            text: "Products ordered to specification and meeting those specifications",
          },
          { text: "Products used, opened, or stored improperly" },
          { text: "Products where complaints are received after 7 days" },
          { text: "Products damaged due to Client's handling or storage" },
        ],
      },
      {
        heading: "8.7 Return Shipping",
        paragraphs: [
          "For authorized returns due to our error or quality issues, we will arrange and cover return shipping. For returns due to Client error (wrong product ordered), return shipping costs are borne by the Client.",
        ],
      },
      // 9. Limitation of Liability
      {
        heading: "9. Limitation of Liability",
      },
      {
        heading: "9.1 Product Use",
        paragraphs: [
          "Clients are responsible for ensuring that products are suitable for their intended application. While we provide technical guidance, the Client assumes full responsibility for product selection, usage, and application outcomes.",
        ],
      },
      {
        heading: "9.2 Liability Cap",
        paragraphs: [
          "To the maximum extent permitted by law, SGS & Company's total liability for any claim arising from product supply shall not exceed the invoice value of the specific products giving rise to the claim.",
        ],
      },
      {
        heading: "9.3 Excluded Damages",
        paragraphs: ["We are not liable for:"],
        bullets: [
          { text: "Indirect, incidental, special, or consequential damages" },
          { text: "Loss of profits, revenue, or business opportunities" },
          { text: "Production downtime or delays" },
          { text: "Third-party claims" },
          { text: "Damages resulting from improper use, storage, or handling" },
        ],
      },
      {
        heading: "9.4 Safety and Compliance",
        paragraphs: ["Clients are responsible for:"],
        bullets: [
          {
            text: "Complying with all safety regulations and handling procedures",
          },
          { text: "Providing appropriate personal protective equipment (PPE)" },
          { text: "Training personnel in safe chemical handling" },
          { text: "Proper storage, use, and disposal of chemicals" },
          { text: "Compliance with environmental and regulatory requirements" },
        ],
      },
      {
        heading: "9.5 Manufacturer Warranties",
        paragraphs: [
          "For third-party manufactured products, manufacturer warranties apply. Our liability is limited to facilitating claims with manufacturers.",
        ],
      },
      // 10. Intellectual Property
      {
        heading: "10. Intellectual Property",
      },
      {
        heading: "10.1 Trademarks",
        paragraphs: [
          "All trademarks, brand names, and logos displayed on our website or documentation are the property of their respective owners. Unauthorized use is prohibited.",
        ],
      },
      {
        heading: "10.2 Website Content",
        paragraphs: [
          "All content on the SGS & Company website including text, images, graphics, and design is protected by copyright and owned by SGS & Company or our content providers. Reproduction without permission is prohibited.",
        ],
      },
      {
        heading: "10.3 Technical Information",
        paragraphs: [
          "Technical data sheets, specifications, and other technical information provided by SGS & Company or manufacturers are for informational purposes only and may not be reproduced for commercial purposes without authorization.",
        ],
      },
      // 11. Confidentiality
      {
        heading: "11. Confidentiality",
      },
      {
        heading: "11.1 Confidential Information",
        paragraphs: [
          "Both parties agree to maintain confidentiality of proprietary information including pricing, technical data, business strategies, and customer information shared during the business relationship.",
        ],
      },
      {
        heading: "11.2 Exceptions",
        paragraphs: [
          "Confidentiality obligations do not apply to information that:",
        ],
        bullets: [
          { text: "Is publicly available" },
          { text: "Was already known to the receiving party" },
          { text: "Is independently developed" },
          { text: "Must be disclosed by law or regulation" },
        ],
      },
      // 12. Data Protection and Privacy
      {
        heading: "12. Data Protection and Privacy",
      },
      {
        heading: "12.1 Personal Information",
        paragraphs: [
          "We collect and process personal information in accordance with our Privacy Policy and applicable data protection laws. By engaging with SGS & Company, you consent to such collection and processing.",
        ],
      },
      {
        heading: "12.2 Business Information",
        paragraphs: [
          "Client business information (company name, address, contact details, order history) is used solely for fulfilling orders, maintaining business relationships, and improving our services.",
        ],
      },
      {
        heading: "12.3 Third-Party Sharing",
        paragraphs: [
          "We do not sell or share client information with third parties except:",
        ],
        bullets: [
          { text: "Logistics partners (for delivery purposes)" },
          { text: "Payment processors (for transaction processing)" },
          { text: "Manufacturers (for warranty or technical support)" },
          { text: "As required by law" },
        ],
      },
      // 13. Regulatory Compliance
      {
        heading: "13. Regulatory Compliance",
      },
      {
        heading: "13.1 Legal Compliance",
        paragraphs: [
          "Clients are responsible for ensuring that their purchase, use, storage, and disposal of chemicals comply with all applicable local, state, and national laws and regulations.",
        ],
      },
      {
        heading: "13.2 Export Control",
        paragraphs: [
          "Certain chemicals may be subject to export control regulations. Clients purchasing for export must comply with all applicable export laws and obtain necessary licenses.",
        ],
      },
      {
        heading: "13.3 Hazardous Materials",
        paragraphs: ["Clients purchasing hazardous chemicals must:"],
        bullets: [
          { text: "Have appropriate licenses and permits" },
          { text: "Maintain proper storage facilities" },
          { text: "Follow MSDS guidelines" },
          { text: "Implement safety procedures" },
          { text: "Comply with environmental regulations" },
        ],
      },
      {
        heading: "13.4 End-Use Restrictions",
        paragraphs: [
          "Clients confirm that chemicals will not be used for illegal purposes, weapons development, or any application prohibited by law.",
        ],
      },
      // 14. Dispute Resolution
      {
        heading: "14. Dispute Resolution",
      },
      {
        heading: "14.1 Governing Law",
        paragraphs: [
          "These Terms are governed by the laws of India. Any disputes arising from these Terms or our business relationship shall be subject to the exclusive jurisdiction of courts in Vadodara, Gujarat, India.",
        ],
      },
      {
        heading: "14.2 Negotiation",
        paragraphs: [
          "In the event of any dispute, both parties agree to first attempt resolution through good-faith negotiation.",
        ],
      },
      {
        heading: "14.3 Mediation",
        paragraphs: [
          "If negotiation fails, parties agree to attempt resolution through mediation before pursuing litigation.",
        ],
      },
      {
        heading: "14.4 Arbitration",
        paragraphs: [
          "Disputes not resolved through negotiation or mediation may be submitted to arbitration in accordance with the Arbitration and Conciliation Act, 1996, with proceedings held in Vadodara, Gujarat.",
        ],
      },
      // 15. Termination
      {
        heading: "15. Termination",
      },
      {
        heading: "15.1 Account Termination",
        paragraphs: [
          "Either party may terminate the business relationship with written notice. Termination does not affect obligations arising from existing orders or outstanding payments.",
        ],
      },
      {
        heading: "15.2 Immediate Termination",
        paragraphs: [
          "We reserve the right to immediately terminate services if:",
        ],
        bullets: [
          { text: "Client violates these Terms" },
          { text: "Fraudulent activity is suspected" },
          { text: "Payment defaults occur" },
          { text: "Client's business operations cease" },
        ],
      },
      {
        heading: "15.3 Effect of Termination",
        paragraphs: ["Upon termination:"],
        bullets: [
          { text: "Outstanding payments become immediately due" },
          { text: "Pending orders may be canceled" },
          { text: "Confidentiality obligations continue" },
          { text: "Previously granted credit facilities are revoked" },
        ],
      },
      // 16. General Provisions
      {
        heading: "16. General Provisions",
      },
      {
        heading: "16.1 Entire Agreement",
        paragraphs: [
          "These Terms, together with quotations, order confirmations, and invoices, constitute the entire agreement between SGS & Company and the Client, superseding all prior agreements, understandings, or representations.",
        ],
      },
      {
        heading: "16.2 Amendments",
        paragraphs: [
          "We reserve the right to modify these Terms at any time. Updated Terms will be posted on our website with the revision date. Continued engagement after changes constitutes acceptance of modified Terms.",
        ],
      },
      {
        heading: "16.3 Severability",
        paragraphs: [
          "If any provision of these Terms is found to be invalid or unenforceable, the remaining provisions shall remain in full force and effect.",
        ],
      },
      {
        heading: "16.4 Waiver",
        paragraphs: [
          "Failure to enforce any provision of these Terms does not constitute a waiver of that provision or our right to enforce it in the future.",
        ],
      },
      {
        heading: "16.5 Assignment",
        paragraphs: [
          "Clients may not assign or transfer their rights or obligations under these Terms without our written consent. We may assign our rights and obligations to affiliated companies or successors.",
        ],
      },
      {
        heading: "16.6 Notices",
        paragraphs: [
          "All notices must be in writing and delivered to the addresses specified in Section 1 (Company Information) or as updated in writing. Email notices to sales@sgscompany.in are acceptable for routine communications.",
        ],
      },
      {
        heading: "16.7 Language",
        paragraphs: [
          "These Terms are provided in English. In case of any translation, the English version shall prevail in case of discrepancies.",
        ],
      },
      {
        heading: "16.8 Relationship",
        paragraphs: [
          "Nothing in these Terms creates a partnership, joint venture, employment, or agency relationship between SGS & Company and the Client.",
        ],
      },
      // 17. Safety and Handling
      {
        heading: "17. Safety and Handling",
      },
      {
        heading: "17.1 MSDS Compliance",
        paragraphs: [
          "Clients must read and follow Material Safety Data Sheets (MSDS) provided with each chemical. MSDS contains critical safety information including handling, storage, emergency procedures, and disposal guidelines.",
        ],
      },
      {
        heading: "17.2 Storage Requirements",
        paragraphs: [
          "Clients are responsible for maintaining appropriate storage conditions including temperature control, ventilation, segregation from incompatible materials, and protection from moisture, heat, or contamination.",
        ],
      },
      {
        heading: "17.3 Personnel Training",
        paragraphs: [
          "Clients must ensure that personnel handling chemicals are properly trained in safe handling procedures, emergency response, and use of personal protective equipment (PPE).",
        ],
      },
      {
        heading: "17.4 Incident Reporting",
        paragraphs: [
          "Clients should report any safety incidents, spills, or accidents involving our products to us at the earliest opportunity so we can provide guidance and documentation support.",
        ],
      },
      // 18. Environmental Responsibility
      {
        heading: "18. Environmental Responsibility",
      },
      {
        heading: "18.1 Waste Disposal",
        paragraphs: [
          "Clients are responsible for proper disposal of chemical waste, containers, and packaging in compliance with environmental regulations and local waste management guidelines.",
        ],
      },
      {
        heading: "18.2 Environmental Compliance",
        paragraphs: [
          "Clients must comply with all environmental laws and regulations applicable to their use, storage, and disposal of chemicals.",
        ],
      },
      {
        heading: "18.3 Sustainability",
        paragraphs: [
          "SGS & Company is committed to sustainable practices. We encourage clients to implement responsible chemical management and minimize environmental impact.",
        ],
      },
      // 19. Force Majeure
      {
        heading: "19. Force Majeure",
        paragraphs: [
          "SGS & Company shall not be liable for failure or delay in performance due to circumstances beyond our reasonable control including but not limited to:",
        ],
        bullets: [
          { text: "Natural disasters (earthquakes, floods, storms)" },
          { text: "Pandemics or public health emergencies" },
          { text: "War, terrorism, or civil unrest" },
          { text: "Government actions, regulations, or restrictions" },
          { text: "Labor disputes or strikes" },
          { text: "Supplier failures or raw material shortages" },
          { text: "Transportation disruptions" },
          { text: "Power failures or utility interruptions" },
          { text: "Fire, explosion, or accidents" },
        ],
      },
      {
        paragraphs: [
          "During force majeure events, our obligations are suspended. We will make reasonable efforts to resume performance as soon as practicable.",
        ],
      },
      // 20. Customer Responsibilities
      {
        heading: "20. Customer Responsibilities",
        paragraphs: ["Clients agree to:"],
        bullets: [
          { text: "Provide accurate information for orders and delivery" },
          { text: "Comply with all applicable laws and regulations" },
          {
            text: "Maintain appropriate licenses and permits for chemical handling",
          },
          { text: "Pay invoices within agreed payment terms" },
          { text: "Inspect products promptly upon delivery" },
          { text: "Store and handle products according to safety guidelines" },
          { text: "Report quality issues within the specified timeframe" },
          { text: "Use products responsibly and legally" },
          { text: "Maintain confidentiality of proprietary information" },
          {
            text: "Not reverse-engineer or analyze products for competitive purposes",
          },
        ],
      },
      // 21. Contact Information for Terms-Related Queries
      {
        heading: "21. Contact Information for Terms-Related Queries",
        paragraphs: [
          "For questions, clarifications, or concerns regarding these Terms of Service:",
        ],
        bullets: [
          { title: "Email:", text: "sales@sgscompany.in" },
          {
            title: "Phone:",
            text: "+91 9727710583, +91 9924404303",
          },
          {
            title: "Address:",
            text: "212, K10 GRAND, B/H Atlantis K10, Sarabhai Campus, Alkapuri Road, Vadodara, Gujarat - 390007, India",
          },
          {
            title: "Business Hours:",
            text: "Monday - Saturday: 9:00 AM - 6:00 PM",
          },
        ],
      },
      // 22. Acknowledgment
      {
        heading: "22. Acknowledgment",
        paragraphs: [
          "By placing an order with SGS & Company, you acknowledge that:",
        ],
        bullets: [
          { text: "You have read and understood these Terms of Service" },
          { text: "You agree to be bound by these Terms" },
          {
            text: "You have the authority to enter into this agreement on behalf of your organization",
          },
          { text: "You will comply with all applicable laws and regulations" },
          {
            text: "You understand the safety requirements for handling chemicals",
          },
        ],
      },
      // Additional Resources
      {
        heading: "Additional Resources",
      },
      {
        heading: "",
        bullets: [
          { text: "[Privacy Policy] - Learn how we protect your information" },
          { text: "[FAQ] - Answers to common questions" },
          { text: "[Contact Us] - Reach our team for support" },
          { text: "[Product Catalog] - Browse our chemical range" },
        ],
      },
      {
        heading: "",
        paragraphs: [
          "Effective Date: December 2025",
          "Last Reviewed: December 2025",
          "",
          "SGS & Company",
          "Trusted Chemical Suppliers in India Since 2016",
        ],
      },
    ],
  },

  "privacy-policy": {
    slug: "privacy-policy",
    title: "Privacy Policy",
    subtitle:
      "SGS & Company is committed to protecting your privacy and personal information. This policy explains how we collect, use, store, and protect your data when you engage with our services.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Privacy Policy", href: "/privacy-policy" },
    ],
    sections: [
      // 1 section
      {
        heading: "Introduction",
        paragraphs: [
          "SGS & Company (we us, our, or the Company) respects your privacy and is committed to protecting your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website, place orders, or engage with our chemical supply services.",
          "By using our website or services, you consent to the data practices described in this Privacy Policy. If you do not agree with this policy, please do not access our website or use our services.",
        ],
      },
      // 1. Information We Collect
      {
        heading: "1. Information We Collect",
      },
      {
        heading: "1.1 Personal Information",
        paragraphs: [
          "We collect personal information that you voluntarily provide to us when you:",
        ],
        bullets: [
          { text: "Request quotations or place orders" },
          { text: "Contact us via phone, email, or contact forms" },
          { text: "Register for an account or newsletter" },
          { text: "Visit our facility" },
          { text: "Engage with our customer service" },
        ],
      },
      {
        heading: "",
        paragraphs: ["Personal information may include:"],
        bullets: [
          { text: "Full name" },
          { text: "Company/organization name" },
          { text: "Job title and department" },
          { text: "Email address" },
          { text: "Phone number(s)" },
          { text: "Business address" },
          { text: "Billing and delivery addresses" },
          { text: "GST number and business registration details" },
          {
            text: "Payment information (processed through secure payment gateways)",
          },
          { text: "Communication preferences" },
        ],
      },
      {
        heading: "1.2 Business Information",
        paragraphs: [
          "For B2B transactions, we collect business-related information including:",
        ],
        bullets: [
          { text: "Company registration details" },
          { text: "Industry sector and business type" },
          { text: "Product requirements and specifications" },
          { text: "Purchase history and order details" },
          { text: "Credit application information" },
          { text: "Trade references" },
          { text: "Financial information for credit assessment" },
        ],
      },
      {
        heading: "1.3 Technical Information",
        paragraphs: [
          "When you visit our website, we automatically collect certain technical information:",
        ],
        bullets: [
          { text: "IP address" },
          { text: "Browser type and version" },
          { text: "Device information" },
          { text: "Operating system" },
          { text: "Referring website URLs" },
          { text: "Pages viewed and time spent on pages" },
          { text: "Click-through data" },
          { text: "Location data (city/state level)" },
          { text: "Cookies and similar tracking technologies" },
        ],
      },
      {
        heading: "1.4 Communication Records",
        paragraphs: ["We maintain records of:"],
        bullets: [
          { text: "Email correspondence" },
          { text: "Phone call logs (not recordings unless explicitly stated)" },
          { text: "Chat messages" },
          { text: "Customer service interactions" },
          { text: "Technical support inquiries" },
          { text: "Feedback and complaints" },
        ],
      },
      {
        heading: "1.5 Safety and Compliance Information",
        paragraphs: [
          "For regulatory compliance and safety purposes, we may collect:",
        ],
        bullets: [
          { text: "Chemical handling certifications" },
          { text: "Safety licenses and permits" },
          { text: "Environmental compliance documentation" },
          { text: "End-use declarations for controlled substances" },
          { text: "Export/import documentation" },
        ],
      },
      // 2. How We Use Your Information
      {
        heading: "2. How We Use Your Information",
      },
      {
        heading: "2.1 Order Fulfillment",
        paragraphs: ["We use your information to:"],
        bullets: [
          { text: "Process and fulfill orders" },
          { text: "Generate quotations and invoices" },
          { text: "Arrange delivery and logistics" },
          { text: "Provide product documentation (CoA, MSDS, certificates)" },
          { text: "Track shipments and deliveries" },
          { text: "Manage returns and quality complaints" },
        ],
      },
      {
        heading: "2.2 Customer Service",
        paragraphs: ["Your information helps us:"],
        bullets: [
          { text: "Respond to inquiries and requests" },
          { text: "Provide technical support and guidance" },
          { text: "Address quality concerns and complaints" },
          { text: "Maintain customer service records" },
          { text: "Improve service quality" },
        ],
      },
      {
        heading: "2.3 Business Relationship Management",
        paragraphs: ["We use information to:"],
        bullets: [
          { text: "Maintain client accounts" },
          { text: "Manage credit facilities and payment terms" },
          { text: "Send order confirmations and updates" },
          { text: "Process payments and maintain financial records" },
          { text: "Evaluate creditworthiness for credit applications" },
        ],
      },
      {
        heading: "2.4 Communication and Marketing",
        paragraphs: ["With your consent, we may use your information to:"],
        bullets: [
          { text: "Send product updates and new offerings" },
          { text: "Share industry news and technical information" },
          { text: "Provide promotional offers and discounts" },
          { text: "Send newsletters and educational content" },
          { text: "Notify you about changes to products or services" },
        ],
      },
      {
        paragraphs: [
          "You can opt-out of marketing communications at any time.",
        ],
      },
      {
        heading: "2.5 Legal and Regulatory Compliance",
        paragraphs: ["We process information to:"],
        bullets: [
          { text: "Comply with GST and tax regulations" },
          { text: "Meet chemical supply licensing requirements" },
          { text: "Fulfill export/import documentation obligations" },
          { text: "Respond to legal requests and court orders" },
          { text: "Maintain records as required by law" },
          { text: "Ensure environmental and safety compliance" },
        ],
      },
      {
        heading: "2.6 Business Operations and Improvement",
        paragraphs: ["Information is used to:"],
        bullets: [
          { text: "Analyze sales trends and customer preferences" },
          { text: "Improve product offerings and services" },
          { text: "Enhance website functionality and user experience" },
          { text: "Conduct market research and business planning" },
          { text: "Prevent fraud and ensure security" },
          { text: "Resolve disputes and enforce agreements" },
        ],
      },
      // 3. Legal Basis for Processing
      {
        heading: "3. Legal Basis for Processing (Applicable Law Compliance)",
        paragraphs: [
          "Under Indian data protection laws and regulations, we process your personal information based on:",
        ],
      },
      {
        heading: "3.1 Contractual Necessity",
        paragraphs: [
          "Processing is necessary to fulfill our contract with you (order fulfillment, delivery, customer service).",
        ],
      },
      {
        heading: "3.2 Legitimate Business Interests",
        paragraphs: [
          "We have legitimate interests in processing data for business operations, fraud prevention, and service improvement, provided these interests don't override your privacy rights.",
        ],
      },
      {
        heading: "3.3 Legal Obligations",
        paragraphs: [
          "Processing is required to comply with Indian laws including GST regulations, tax laws, chemical safety regulations, and other applicable legal requirements.",
        ],
      },
      {
        heading: "3.4 Consent",
        paragraphs: [
          "For marketing communications and optional data collection, we rely on your explicit consent, which you can withdraw at any time.",
        ],
      },
      // 4. How We Share Your Information
      {
        heading: "4. How We Share Your Information",
      },
      {
        heading: "4.1 Service Providers",
        paragraphs: [
          "All service providers are contractually obligated to maintain confidentiality and use information only for specified purposes.",
        ],
      },
      {
        heading: "",
        bullets: [
          {
            title: "Logistics and Delivery Partners:",
            text: "Transportation companies for product delivery, Couriers for document delivery, Warehouse management systems",
          },
          {
            title: "Payment Processors:",
            text: "Banks and financial institutions, Payment gateway providers, Credit verification services",
          },
          {
            title: "Technology Providers:",
            text: "Website hosting services, Email service providers, Customer relationship management (CRM) systems, Cloud storage providers",
          },
          {
            title: "Professional Services:",
            text: "Accountants and auditors, Legal advisors, Business consultants",
          },
        ],
      },
      {
        paragraphs: [
          "We share information with trusted third-party service providers who assist us:",
        ],
      },
      {
        heading: "4.2 Manufacturers and Suppliers",
        paragraphs: ["We may share relevant information with:"],
        bullets: [
          {
            text: "Reliance Industries, GNFC, GACL (our authorized principals) for order fulfillment and technical support",
          },
          { text: "Other chemical manufacturers for product sourcing" },
          { text: "Quality testing laboratories for product verification" },
        ],
      },
      {
        heading: "4.3 Business Transfers",
        paragraphs: [
          "In the event of a merger, acquisition, reorganization, or sale of assets, your information may be transferred to the successor entity, subject to this Privacy Policy.",
        ],
      },
      {
        heading: "4.4 Legal Requirements",
        paragraphs: ["We may disclose information when required to:"],
        bullets: [
          { text: "Comply with legal obligations or court orders" },
          { text: "Respond to government requests or regulatory inquiries" },
          { text: "Enforce our Terms of Service" },
          { text: "Protect our rights, property, or safety" },
          { text: "Prevent fraud or security threats" },
          { text: "Respond to emergencies involving public safety" },
        ],
      },
      {
        heading: "4.5 With Your Consent",
        paragraphs: [
          "We may share information with third parties when you provide explicit consent for specific purposes.",
        ],
      },
      {
        heading: "4.6 What We DON'T Do",
        paragraphs: ["We do NOT:"],
        bullets: [
          { text: "Sell your personal information to third parties" },
          {
            text: "Share your information for third-party marketing without consent",
          },
          { text: "Provide your data to competitors" },
          { text: "Publicly disclose your business information" },
        ],
      },
      // 5. Data Security
      {
        heading: "5. Data Security",
      },
      {
        heading: "5.1 Security Measures",
        paragraphs: [
          "We implement appropriate technical and organizational measures to protect your information:",
        ],
        bullets: [
          {
            title: "Technical Safeguards:",
            text: "Secure Socket Layer (SSL) encryption for website data transmission, Secure servers and databases with access controls, Regular security updates and patches, Firewall protection, Anti-malware and intrusion detection systems, Encrypted email communication for sensitive information",
          },
          {
            title: "Organizational Safeguards:",
            text: "Access restrictions (need-to-know basis), Employee confidentiality agreements, Regular security training for staff, Background checks for personnel handling sensitive data, Documented data handling procedures, Regular security audits and assessments",
          },
        ],
      },
      {
        heading: "5.2 Payment Security",
        paragraphs: [
          "Payment information is processed through PCI-DSS compliant payment gateways. We do not store complete credit card numbers or sensitive payment credentials on our servers.",
        ],
      },
      {
        heading: "5.3 Physical Security",
        paragraphs: ["Our Vadodara facility maintains:"],
        bullets: [
          { text: "Controlled access to office and storage areas" },
          { text: "Surveillance systems" },
          { text: "Secure document storage" },
          { text: "Visitor management protocols" },
        ],
      },
      {
        heading: "5.4 Data Breach Protocol",
        paragraphs: ["In the unlikely event of a data breach:"],
        bullets: [
          { text: "We will investigate immediately and contain the breach" },
          { text: "Affected individuals will be notified as required by law" },
          { text: "We will cooperate with regulatory authorities" },
          {
            text: "Remedial measures will be implemented to prevent recurrence",
          },
        ],
      },
      {
        heading: "5.5 Your Responsibility",
        paragraphs: ["You are responsible for:"],
        bullets: [
          { text: "Maintaining confidentiality of your account credentials" },
          {
            text: "Using secure networks when transmitting sensitive information",
          },
          { text: "Promptly reporting suspected security issues" },
          { text: "Keeping your contact information updated" },
        ],
      },
      // 6. Data Retention
      {
        heading: "6. Data Retention",
      },
      {
        heading: "6.1 Retention Periods",
        paragraphs: ["We retain your information for as long as necessary to:"],
        bullets: [
          { text: "Fulfill the purposes outlined in this Privacy Policy" },
          { text: "Comply with legal and regulatory requirements" },
          { text: "Resolve disputes and enforce agreements" },
          { text: "Maintain business records" },
        ],
      },
      {
        heading: "6.2 Inactive Accounts",
        paragraphs: [
          "Information for inactive accounts (no transactions for 3+ years) may be archived or anonymized.",
        ],
      },
      {
        heading: "6.3 Deletion Requests",
        paragraphs: [
          "Upon valid deletion requests (subject to legal retention requirements), we will:",
        ],
        bullets: [
          { text: "Delete or anonymize personal information" },
          { text: "Notify relevant service providers" },
          { text: "Maintain only what's legally required" },
        ],
      },
      // 7. Your Privacy Rights
      {
        heading: "7. Your Privacy Rights",
      },
      {
        heading: "7.1 Access Rights",
        paragraphs: ["You have the right to:"],
        bullets: [
          { text: "Access your personal information we hold" },
          {
            text: "Receive a copy of your data in a structured, commonly used format",
          },
          { text: "Understand how your information is being used" },
        ],
      },
      {
        heading: "",
        paragraphs: [
          "To exercise: Contact us at sales@sgscompany.in with your request.",
        ],
      },
      {
        heading: "7.2 Correction Rights",
        paragraphs: ["You can:"],
        bullets: [
          { text: "Correct inaccurate or incomplete information" },
          { text: "Update your contact details and preferences" },
          { text: "Request verification of data accuracy" },
        ],
      },
      {
        heading: "7.3 Deletion Rights",
        paragraphs: [
          "You may request deletion of your personal information, subject to:",
        ],
        bullets: [
          {
            text: "Legal retention requirements (tax, regulatory compliance)",
          },
          { text: "Ongoing contractual obligations" },
          {
            text: "Legitimate business needs (dispute resolution, fraud prevention)",
          },
        ],
      },
      {
        heading: "7.4 Opt-Out Rights",
        paragraphs: ["You can opt-out of:"],
        bullets: [
          {
            text: "Marketing communications (via unsubscribe links or contacting us)",
          },
          { text: "Non-essential cookies (through browser settings)" },
          { text: "Optional data collection activities" },
        ],
      },
      {
        paragraphs: [
          "Note: You cannot opt-out of transactional communications (order confirmations, delivery updates) essential to our service.",
        ],
      },
      {
        heading: "7.5 Restriction Rights",
        paragraphs: ["You may request restriction of processing when:"],
        bullets: [
          { text: "You contest data accuracy (during verification period)" },
          {
            text: "Processing is unlawful but you prefer restriction over deletion",
          },
          {
            text: "We no longer need the data but you require it for legal claims",
          },
        ],
      },
      {
        heading: "7.6 Objection Rights",
        paragraphs: [
          "You can object to processing based on legitimate interests or for direct marketing purposes.",
        ],
      },
      {
        heading: "7.7 Portability Rights",
        paragraphs: [
          "You can request transfer of your data to another service provider in a machine-readable format, where technically feasible.",
        ],
      },
      {
        heading: "7.8 Withdrawal of Consent",
        paragraphs: [
          "Where processing is based on consent, you can withdraw consent at any time without affecting the lawfulness of processing prior to withdrawal.",
        ],
      },
      {
        heading: "7.9 Complaint Rights",
        paragraphs: [
          "If you believe your privacy rights have been violated, you may:",
        ],
        bullets: [
          {
            text: "Contact our Data Protection Officer (details in Section 13)",
          },
          {
            text: "File a complaint with relevant Indian data protection authorities",
          },
        ],
      },
      {
        heading: "7.10 Response Timeline",
        paragraphs: [
          "We will respond to privacy rights requests within 30 days. Complex requests may require up to 45 days with notification of the extension.",
        ],
      },
      // 8. Cookies and Tracking Technologies
      {
        heading: "8. Cookies and Tracking Technologies",
      },
      {
        heading: "8.1 What Are Cookies",
        paragraphs: [
          "Cookies are small text files stored on your device when you visit our website. They help us recognize your browser and remember information about your visit.",
        ],
      },
      {
        heading: "8.2 Types of Cookies We Use",
        bullets: [
          {
            title: "Essential Cookies (Required):",
            text: "Session management, Security and fraud prevention, Basic website functionality, Load balancing",
          },
          {
            title: "Functional Cookies (Optional):",
            text: "Remember your preferences, Store language settings, Maintain shopping cart information, Save form data",
          },
          {
            title: "Analytics Cookies (Optional):",
            text: "Google Analytics (anonymized), Website performance monitoring, Traffic analysis and user behavior, Service improvement insights",
          },
        ],
      },
      {
        paragraphs: ["We DO NOT use:"],
        bullets: [
          {
            text: "Advertising/tracking cookies for third-party marketing",
          },
          {
            text: "Social media tracking pixels (unless you explicitly interact with social features)",
          },
        ],
      },
      {
        heading: "8.3 Managing Cookies",
        paragraphs: ["You can control cookies through:"],
        bullets: [
          {
            text: "Browser settings (block all cookies, block third-party cookies, delete existing cookies)",
          },
          { text: "Our cookie consent banner (for optional cookies)" },
          { text: "Opt-out tools for analytics services" },
        ],
      },
      {
        paragraphs: [
          "Note: Blocking essential cookies may affect website functionality.",
        ],
      },
      {
        heading: "8.4 Do Not Track",
        paragraphs: [
          'Currently, our website does not respond to "Do Not Track" browser signals, as there is no industry standard for compliance.',
        ],
      },
      // 9. Third-Party Links and Services
      {
        heading: "9. Third-Party Links and Services",
      },
      {
        heading: "9.1 External Links",
        paragraphs: [
          "Our website may contain links to third-party websites (manufacturer sites, industry resources, partner portals). We are not responsible for the privacy practices of these external sites. Please review their privacy policies before providing personal information.",
        ],
      },
      {
        heading: "9.2 Third-Party Services",
        paragraphs: [
          "When you interact with third-party services through our website (payment gateways, logistics tracking), their privacy policies apply to information they collect.",
        ],
      },
      {
        heading: "9.3 Social Media",
        paragraphs: [
          "If our website includes social media features (share buttons, embedded content), these features may collect information about your interaction. Your use of social media features is governed by the privacy policies of the respective social media companies.",
        ],
      },
      // 10. Children's Privacy
      {
        heading: "10. Children's Privacy",
        paragraphs: [
          "SGS & Company's services are designed for business-to-business (B2B) transactions. We do not knowingly collect personal information from individuals under 18 years of age. If we become aware that we have inadvertently collected information from minors, we will take steps to delete such information.",
        ],
      },
      // 11. International Data Transfers
      {
        heading: "11. International Data Transfers",
      },
      {
        heading: "11.1 Data Location",
        paragraphs: [
          "Your information is primarily stored and processed in India. Some service providers may process data in other jurisdictions.",
        ],
      },
      {
        heading: "11.2 Cross-Border Transfers",
        paragraphs: [
          "When information is transferred outside India, we ensure:",
        ],
        bullets: [
          { text: "Adequate data protection safeguards are in place" },
          {
            text: "Service providers comply with Indian data protection standards",
          },
          { text: "Contractual protections are established" },
          { text: "Transfers comply with applicable laws" },
        ],
      },
      {
        heading: "11.3 Indian Clients",
        paragraphs: [
          "For clients based in India, your data remains primarily within Indian jurisdiction unless you've authorized international transfers or they're necessary for service delivery.",
        ],
      },
      // 12. Updates to This Privacy Policy
      {
        heading: "12. Updates to This Privacy Policy",
      },
      {
        heading: "12.1 Policy Changes",
        paragraphs: [
          "We may update this Privacy Policy periodically to reflect:",
        ],
        bullets: [
          { text: "Changes in our practices" },
          { text: "New regulatory requirements" },
          { text: "Technological developments" },
          { text: "Service enhancements" },
        ],
      },
      {
        heading: "12.2 Notification of Changes",
        paragraphs: ["We will notify you of material changes by:"],
        bullets: [
          {
            text: 'Posting the updated policy on our website with a new "Last Updated" date',
          },
          { text: "Sending email notifications for significant changes" },
          { text: "Displaying notices on our website" },
        ],
      },
      {
        heading: "12.3 Continued Use",
        paragraphs: [
          "Your continued use of our services after changes are posted constitutes acceptance of the updated Privacy Policy. If you disagree with changes, please discontinue use and contact us regarding your account.",
        ],
      },
      // 13. Contact Information
      {
        heading: "13. Contact Information",
      },
      {
        heading: "13.1 Privacy Inquiries",
        paragraphs: [
          "For questions, concerns, or requests regarding this Privacy Policy or your personal information:",
        ],
        bullets: [
          {
            title: "Email:",
            text: "sales@sgscompany.in",
          },
          {
            title: "Subject Line:",
            text: "Privacy Inquiry - [Your Name]",
          },
          {
            title: "Phone:",
            text: "+91 9727710583",
          },
          {
            title: "Business Hours:",
            text: "Monday - Saturday: 9:00 AM - 6:00 PM",
          },
          {
            title: "Mailing Address:",
            text: "SGS & Company, 212, K10 GRAND, B/H Atlantis K10, Sarabhai Campus, Alkapuri Road, Vadodara, Gujarat - 390007, India",
          },
        ],
      },
      {
        heading: "13.2 Response Time",
        paragraphs: [
          "We will respond to privacy-related inquiries within 30 days of receipt.",
        ],
      },
      {
        heading: "13.3 Exercising Your Rights",
        paragraphs: [
          "To exercise any privacy rights outlined in Section 7, please submit a written request to the above contact information. We may require verification of your identity before processing requests.",
        ],
      },
      // 14. Specific Information for Different User Types
      {
        heading: "14. Specific Information for Different User Types",
      },
      {
        heading: "14.1 Website Visitors",
        paragraphs: [
          "If you simply browse our website without submitting forms:",
        ],
        bullets: [
          {
            text: "We collect only technical information (IP address, browser data)",
          },
          { text: "Optional analytics cookies may be used (with consent)" },
          {
            text: "No personal identification occurs unless you provide information",
          },
        ],
      },
      {
        heading: "14.2 Inquiry Submitters",
        paragraphs: ["When you submit inquiries or quotation requests:"],
        bullets: [
          {
            text: "We collect information necessary to respond to your request",
          },
          {
            text: "Information is retained for 2 years for follow-up purposes",
          },
          { text: "You can request deletion after your inquiry is resolved" },
        ],
      },
      {
        heading: "14.3 Active Clients",
        paragraphs: ["For ongoing business relationships:"],
        bullets: [
          {
            text: "We maintain comprehensive records for order fulfillment and service",
          },
          { text: "Information is retained per Section 6 (Data Retention)" },
          { text: "You have full access to your account information" },
        ],
      },
      {
        heading: "14.4 Former Clients",
        paragraphs: ["For closed accounts:"],
        bullets: [
          {
            text: "We retain information as required by law (typically 7 years)",
          },
          { text: "Marketing communications cease unless you opt-in" },
          {
            text: "Data may be archived or anonymized after retention period",
          },
        ],
      },
      // 15. Security Incidents and Breach Notification
      {
        heading: "15. Security Incidents and Breach Notification",
      },
      {
        heading: "15.1 Our Commitment",
        paragraphs: [
          "We take data security seriously and continuously monitor for potential threats.",
        ],
      },
      {
        heading: "15.2 In Case of Breach",
        paragraphs: ["If a data breach occurs that may affect you:"],
        bullets: [
          { text: "We will investigate and contain the breach promptly" },
          { text: "We will assess the scope and impact" },
          { text: "We will notify affected individuals as required by law" },
          {
            text: "We will report to relevant authorities if legally required",
          },
          { text: "We will implement measures to prevent recurrence" },
        ],
      },
      {
        heading: "15.3 What You Should Do",
        paragraphs: ["If you suspect unauthorized access to your information:"],
        bullets: [
          { text: "Change your passwords immediately" },
          { text: "Contact us at sales@sgscompany.in" },
          { text: "Monitor your accounts for suspicious activity" },
          { text: "Report any fraudulent activity to relevant authorities" },
        ],
      },
      // 16. Special Categories of Data
      {
        heading: "16. Special Categories of Data",
        paragraphs: [
          "We generally do not collect sensitive personal information (race, religion, health, biometric data, etc.). If such information is ever required for specific business purposes, we will:",
        ],
        bullets: [
          { text: "Obtain explicit consent" },
          { text: "Process only what's necessary" },
          { text: "Apply enhanced security measures" },
          { text: "Limit access strictly" },
          { text: "Delete promptly when no longer needed" },
        ],
      },
      // 17. Automated Decision-Making
      {
        heading: "17. Automated Decision-Making",
        paragraphs: [
          "We do not use automated decision-making or profiling that significantly affects you. All business decisions (credit approval, order acceptance, pricing) involve human review and judgment.",
        ],
      },
      // 18. Your Consent
      {
        heading: "18. Your Consent",
        paragraphs: ["By using our services, you consent to:"],
        bullets: [
          {
            text: "Collection and processing of information as described in this Privacy Policy",
          },
          { text: "Transfer of information to service providers as outlined" },
          {
            text: "Use of cookies and tracking technologies (with your cookie consent preferences)",
          },
          { text: "Storage and retention of data per our retention policies" },
        ],
      },
      {
        paragraphs: [
          "You may withdraw consent at any time by contacting us, subject to legal and contractual obligations.",
        ],
      },
      // 19. Accountability
      {
        heading: "19. Accountability",
        paragraphs: ["SGS & Company is committed to privacy accountability:"],
        bullets: [
          { text: "We designate responsible personnel for data protection" },
          { text: "We maintain documentation of processing activities" },
          { text: "We conduct regular privacy assessments" },
          { text: "We train employees on privacy practices" },
          { text: "We implement privacy by design in business processes" },
          { text: "We respond promptly to privacy concerns" },
        ],
      },
      // Additional Information
      {
        heading: "Additional Information",
      },
      {
        heading: "Related Policies",
        bullets: [
          {
            text: "[Terms of Service] - Governing terms for using our services",
          },
        ],
      },
      {
        heading: "Helpful Resources",
        bullets: [
          { text: "[Contact Us] - Reach our team for any questions" },
          { text: "[FAQ] - Answers to common questions" },
          { text: "[About Us] - Learn more about SGS & Company" },
        ],
      },
      {
        heading: "",
        paragraphs: [
          "Effective Date: December 2025",
          "Last Reviewed: December 2025",
          "Version: 1.0",
          "",
          "SGS & Company",
          "Protecting Your Privacy, Delivering Quality Since 2016",
        ],
      },
    ],
  },
};
