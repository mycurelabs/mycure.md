// Title, description and structured data per page (from the website draft).
export const pageMeta: Record<string, { title: string; description: string; jsonld: unknown[] }> = {
  "/": {
    title: "MYCURE — Multi-Branch Clinic Management Software",
    description: "Bring branches onto one system with shared patient records. Explore MYCURE for your clinic or healthcare network.",
    jsonld: [
      {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: "MYCURE",
        url: "https://www.mycure.md/",
      },
    ],
  },
  "/clinics": {
    title: "Multi-Branch Clinic Management Software for Clinic Networks | MYCURE",
    description:
      "Branches share one patient record and bill each HMO and company, and head office compares service activity by branch with the Analytics add-on.",
    jsonld: [
      {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebPage",
            "@id": "https://www.mycure.md/clinics#webpage",
            url: "https://www.mycure.md/clinics",
            name: "Multi-Branch Clinic Management Software for Clinic Networks | MYCURE",
            description:
              "Branches share one patient record and bill each HMO and company, and head office compares service activity by branch with the Analytics add-on.",
            inLanguage: "en",
            isPartOf: {
              "@type": "WebSite",
              name: "MYCURE",
              url: "https://www.mycure.md/",
            },
            breadcrumb: {
              "@id": "https://www.mycure.md/clinics#breadcrumb",
            },
            about: {
              "@id": "https://www.mycure.md/clinics#software",
            },
          },
          {
            "@type": "BreadcrumbList",
            "@id": "https://www.mycure.md/clinics#breadcrumb",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://www.mycure.md/",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Multi-branch clinic networks",
                item: "https://www.mycure.md/clinics",
              },
            ],
          },
          {
            "@type": "FAQPage",
            "@id": "https://www.mycure.md/clinics#faq",
            mainEntity: [
              {
                "@type": "Question",
                name: "Does a patient's record follow them between branches?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes. Each patient's record is shared across your branches, and the patient list shows the branch they last visited. Encounter charts are not shared across branches.",
                },
              },
              {
                "@type": "Question",
                name: "Can MYCURE bill HMOs and companies for the same visit?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes. One visit can be covered by a company, an HMO and the patient, and each payer gets a statement with only its share. Coverage is set by staff. There is no HMO system integration.",
                },
              },
              {
                "@type": "Question",
                name: "Can our branches move stock to each other?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes, in the Inventory module. A branch requests stock from another stock room or branch, and the other side fulfills the request.",
                },
              },
              {
                "@type": "Question",
                name: "Does head office need Maestro to see every branch?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. Head office sees every branch without Maestro. If a site's own internet connection drops, Maestro lets that site's team keep registering patients and updating records on the site's local network. Maestro is optional and priced separately. Maestro works site by site. Sites without Maestro need an internet connection.",
                },
              },
              {
                "@type": "Question",
                name: "How is MYCURE priced for a network?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Per site and per module. Book a demo to discuss the modules and workflows your team needs, and we'll follow up with pricing for your network.",
                },
              },
            ],
          },
          {
            "@type": "SoftwareApplication",
            "@id": "https://www.mycure.md/clinics#software",
            name: "MYCURE",
            applicationCategory: "BusinessApplication",
            url: "https://www.mycure.md/",
            description:
              "MYCURE is multi-branch clinic management software for clinic networks, including HMO-owned networks and multispecialty chains. Branches share one patient record, and with Analytics, head office compares service activity across branches.",
          },
        ],
      },
    ],
  },
  "/company-clinics": {
    title: "Company Clinic Software for Consults, Certificates and Medicine Stock | MYCURE",
    description:
      "Your company clinic's consults, certificates, medicine stock and pharmacy logs, with a statement per company and HMO. Inventory and Pharmacy are add-on modules.",
    jsonld: [
      {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebPage",
            "@id": "https://www.mycure.md/company-clinics#webpage",
            url: "https://www.mycure.md/company-clinics",
            name: "Company Clinic Software for Consults, Certificates and Medicine Stock | MYCURE",
            description:
              "Your company clinic's consults, certificates, medicine stock and pharmacy logs, with a statement per company and HMO. Inventory and Pharmacy are add-on modules.",
            inLanguage: "en",
            isPartOf: {
              "@type": "WebSite",
              name: "MYCURE",
              url: "https://www.mycure.md/",
            },
            breadcrumb: {
              "@id": "https://www.mycure.md/company-clinics#breadcrumb",
            },
          },
          {
            "@type": "BreadcrumbList",
            "@id": "https://www.mycure.md/company-clinics#breadcrumb",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://www.mycure.md/",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Company clinics",
                item: "https://www.mycure.md/company-clinics",
              },
            ],
          },
          {
            "@type": "FAQPage",
            "@id": "https://www.mycure.md/company-clinics#faq",
            mainEntity: [
              {
                "@type": "Question",
                name: "Can the clinic issue fit-to-work certificates?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes. The clinic prints certificates from presets for pre-employment fitness, return to work and APE summary, and can edit each preset in its own templates.",
                },
              },
              {
                "@type": "Question",
                name: "Can the clinic bill each company separately?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes. Each company gets a statement of account listing only the charges it covers. An HMO covering part of the same visit gets its own statement for its share.",
                },
              },
              {
                "@type": "Question",
                name: "We run clinics for more than one company. How does that work?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Add each clinic as a branch. Patient records are shared across your branches, and with Analytics, head office compares service activity by branch, month and year. Analytics compare branches, not companies.",
                },
              },
              {
                "@type": "Question",
                name: "Does MYCURE handle annual and pre-employment exams too?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes, in the Physical exams (APE/PEME) module.",
                },
              },
              {
                "@type": "Question",
                name: "Does the clinic need internet?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Sites without Maestro need an internet connection. With Maestro, the team can keep registering patients and updating records on the site's local network if its internet drops. Maestro is optional and priced separately. This answer describes registration and patient records. Ask in the demo about billing and other modules on Maestro.",
                },
              },
            ],
          },
          {
            "@type": "SoftwareApplication",
            "@id": "https://www.mycure.md/company-clinics#software",
            name: "MYCURE",
            applicationCategory: "BusinessApplication",
            url: "https://www.mycure.md/",
            description:
              "MYCURE is clinic management software for company clinics, the in-house clinics that companies run for their employees: daily consults and fitness certificates, with add-on modules for medicine stock and pharmacy logs.",
          },
        ],
      },
    ],
  },
  "/corporate": {
    title: "Corporate Exam Software for APE and PEME Providers | MYCURE",
    description:
      "Run APE and PEME exam days: station queues, two-step report sign-off, group progress and a statement for each company. Physical exams is an add-on module.",
    jsonld: [
      {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebPage",
            "@id": "https://www.mycure.md/corporate#webpage",
            url: "https://www.mycure.md/corporate",
            name: "Corporate Exam Software for APE and PEME Providers | MYCURE",
            description:
              "Run APE and PEME exam days: station queues, two-step report sign-off, group progress and a statement for each company. Physical exams is an add-on module.",
            inLanguage: "en",
            isPartOf: {
              "@type": "WebSite",
              name: "MYCURE",
              url: "https://www.mycure.md/",
            },
            breadcrumb: {
              "@id": "https://www.mycure.md/corporate#breadcrumb",
            },
            about: {
              "@id": "https://www.mycure.md/corporate#software",
            },
          },
          {
            "@type": "BreadcrumbList",
            "@id": "https://www.mycure.md/corporate#breadcrumb",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://www.mycure.md/",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Corporate exams",
                item: "https://www.mycure.md/corporate",
              },
            ],
          },
          {
            "@type": "FAQPage",
            "@id": "https://www.mycure.md/corporate#faq",
            mainEntity: [
              {
                "@type": "Question",
                name: "What is the difference between an APE and a PEME?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "An APE is the annual physical exam a company gives its current employees. A PEME is the pre-employment medical exam a new hire takes before starting work. In MYCURE, both use report templates and the same two-step sign-off.",
                },
              },
              {
                "@type": "Question",
                name: "Can the clinic bill each company separately?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes. Each company gets a statement of account listing only the charges it covers. An HMO covering part of the same visit gets its own statement for its share.",
                },
              },
              {
                "@type": "Question",
                name: "How does the clinic know which employees have finished their exams?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Clinic staff see which exams in each company group are done and which are pending, and can export lists of exam reports by period, status and doctor.",
                },
              },
              {
                "@type": "Question",
                name: "Can we print all of a company's exam reports at once?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. APE reports print one at a time, alone or with their finalized lab and imaging results. Lab orders, by contrast, can be ticked and printed in one job.",
                },
              },
              {
                "@type": "Question",
                name: "Does the clinic need internet on exam day?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Sites without Maestro need an internet connection. With Maestro, the team can keep registering patients and updating records on the site's local network if its internet drops. Maestro is optional and priced separately. This answer describes registration and patient records. Ask in the demo about billing and other modules on Maestro.",
                },
              },
            ],
          },
          {
            "@type": "SoftwareApplication",
            "@id": "https://www.mycure.md/corporate#software",
            name: "MYCURE",
            applicationCategory: "BusinessApplication",
            url: "https://www.mycure.md/",
            description:
              "MYCURE is clinic management software for providers that run annual physical exams (APE) and pre-employment medical exams (PEME) for employer clients. It covers client company accounts, exam stations with their own queues and a statement for each company. Exam groups, reports and two-step report sign-off come with Physical exams (APE/PEME), an add-on module.",
          },
        ],
      },
    ],
  },
  "/dental": {
    title: "Dental Clinic Software with Dental Charting | MYCURE",
    description: "Dental charting at each visit, and a patient record shared across your branches. Dental is an add-on module.",
    jsonld: [
      {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebPage",
            "@id": "https://www.mycure.md/dental#webpage",
            url: "https://www.mycure.md/dental",
            name: "Dental Clinic Software with Dental Charting | MYCURE",
            description: "Dental charting at each visit, and a patient record shared across your branches. Dental is an add-on module.",
            inLanguage: "en",
            isPartOf: {
              "@type": "WebSite",
              name: "MYCURE",
              url: "https://www.mycure.md/",
            },
            breadcrumb: {
              "@id": "https://www.mycure.md/dental#breadcrumb",
            },
            about: {
              "@id": "https://www.mycure.md/dental#software",
            },
          },
          {
            "@type": "BreadcrumbList",
            "@id": "https://www.mycure.md/dental#breadcrumb",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://www.mycure.md/",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Dental clinics",
                item: "https://www.mycure.md/dental",
              },
            ],
          },
          {
            "@type": "FAQPage",
            "@id": "https://www.mycure.md/dental#faq",
            mainEntity: [
              {
                "@type": "Question",
                name: "Does a patient's dental chart follow them to another branch?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. The patient record is shared across branches. Encounter charts are not.",
                },
              },
              {
                "@type": "Question",
                name: "Can patients book online?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes, in the Online booking module. Your clinic and each doctor can have a public profile page where patients book online.",
                },
              },
              {
                "@type": "Question",
                name: "Does MYCURE send appointment reminders?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. MYCURE does not send appointment reminders.",
                },
              },
            ],
          },
          {
            "@type": "SoftwareApplication",
            "@id": "https://www.mycure.md/dental#software",
            name: "MYCURE",
            applicationCategory: "BusinessApplication",
            url: "https://www.mycure.md/",
            description:
              "MYCURE is clinic management software for dental clinics: dental charting at each visit, and a patient record shared across your branches. Dental is an add-on module.",
          },
        ],
      },
    ],
  },
  "/diagnostics": {
    title: "Diagnostic Center Software for Lab Results and Specimen Labels | MYCURE",
    description:
      "Print specimen barcode labels, enter results on templates, and record who verified and finalized each test. Laboratory is an add-on module.",
    jsonld: [
      {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebPage",
            "@id": "https://www.mycure.md/diagnostics#webpage",
            url: "https://www.mycure.md/diagnostics",
            name: "Diagnostic Center Software for Lab Results and Specimen Labels | MYCURE",
            description:
              "Print specimen barcode labels, enter results on templates, and record who verified and finalized each test. Laboratory is an add-on module.",
            inLanguage: "en",
            isPartOf: {
              "@type": "WebSite",
              name: "MYCURE",
              url: "https://www.mycure.md/",
            },
            breadcrumb: {
              "@id": "https://www.mycure.md/diagnostics#breadcrumb",
            },
            about: {
              "@id": "https://www.mycure.md/diagnostics#software",
            },
          },
          {
            "@type": "BreadcrumbList",
            "@id": "https://www.mycure.md/diagnostics#breadcrumb",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://www.mycure.md/",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Diagnostic centers",
                item: "https://www.mycure.md/diagnostics",
              },
            ],
          },
          {
            "@type": "FAQPage",
            "@id": "https://www.mycure.md/diagnostics#faq",
            mainEntity: [
              {
                "@type": "Question",
                name: "Does MYCURE record who checked each result?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes, in the Laboratory module. Each test records who verified it and who finalized it.",
                },
              },
              {
                "@type": "Question",
                name: "Can we track tests we send to a reference lab?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes, in the Laboratory module. The lab tracks each test sent out and prints a sendout report.",
                },
              },
              {
                "@type": "Question",
                name: "Does MYCURE email or text lab results to patients?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. MYCURE does not email or text lab results.",
                },
              },
              {
                "@type": "Question",
                name: "Does MYCURE alert staff to critical values?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. There are no automatic critical-value alerts.",
                },
              },
              {
                "@type": "Question",
                name: "Does the center need internet?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Sites without Maestro need an internet connection. With Maestro, the team can keep registering patients and updating records on the site's local network if its internet drops. Maestro is optional and priced separately. This answer describes registration and patient records. Ask in the demo about billing and other modules on Maestro.",
                },
              },
            ],
          },
          {
            "@type": "SoftwareApplication",
            "@id": "https://www.mycure.md/diagnostics#software",
            name: "MYCURE",
            applicationCategory: "BusinessApplication",
            url: "https://www.mycure.md/",
            description:
              "MYCURE is clinic management software for diagnostic centers and their laboratories: specimen barcode labels, result templates, and a record of who verified and finalized each test. Laboratory is an add-on module.",
          },
        ],
      },
    ],
  },
  "/maestro": {
    title: "Maestro, a Separately Priced Add-on for Local Working | MYCURE",
    description:
      "Maestro is a separately priced add-on for MYCURE. On a desktop server at the site, it lets the team keep registering patients and updating records on the site's local network when its internet drops.",
    jsonld: [
      {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebPage",
            "@id": "https://www.mycure.md/maestro#webpage",
            url: "https://www.mycure.md/maestro",
            name: "Maestro, a Separately Priced Add-on for Local Working | MYCURE",
            description:
              "Maestro is a separately priced add-on for MYCURE. On a desktop server at the site, it lets the team keep registering patients and updating records on the site's local network when its internet drops.",
            inLanguage: "en",
            isPartOf: {
              "@type": "WebSite",
              name: "MYCURE",
              url: "https://www.mycure.md/",
            },
            breadcrumb: {
              "@id": "https://www.mycure.md/maestro#breadcrumb",
            },
            about: {
              "@id": "https://www.mycure.md/maestro#software",
            },
          },
          {
            "@type": "BreadcrumbList",
            "@id": "https://www.mycure.md/maestro#breadcrumb",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://www.mycure.md/",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Maestro",
                item: "https://www.mycure.md/maestro",
              },
            ],
          },
          {
            "@type": "FAQPage",
            "@id": "https://www.mycure.md/maestro#faq",
            mainEntity: [
              {
                "@type": "Question",
                name: "What happens when a site's internet drops?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "With Maestro, an add-on, the team keeps registering patients and updating records on the site's local network. Changes sync when the connection returns. If the same entry is changed at the site and elsewhere in your network while the site is disconnected, only the later change is kept. Without Maestro, the site needs its internet connection.",
                },
              },
              {
                "@type": "Question",
                name: "Is Maestro included in the price of MYCURE?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. Maestro is a separately priced add-on.",
                },
              },
              {
                "@type": "Question",
                name: "Does head office need Maestro to see every branch?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. Head office sees every branch without Maestro.",
                },
              },
              {
                "@type": "Question",
                name: "Who provides the desktop server?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Server requirements and responsibilities are confirmed during scoping.",
                },
              },
            ],
          },
          {
            "@type": "SoftwareApplication",
            "@id": "https://www.mycure.md/maestro#software",
            name: "Maestro",
            applicationCategory: "BusinessApplication",
            url: "https://www.mycure.md/maestro",
            description:
              "Maestro lets a site's team keep using registration and patient records on the site's local network when its internet connection drops. It is separately priced add-on software for MYCURE that runs on a desktop server at the site.",
          },
        ],
      },
    ],
  },
  "/modules": {
    title: "Clinic Management Software Modules | MYCURE",
    description:
      "MYCURE core modules for registration, records, billing and queues, plus add-on modules for booking, lab, exams, pharmacy, stock and analytics.",
    jsonld: [
      {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebPage",
            "@id": "https://www.mycure.md/modules#webpage",
            url: "https://www.mycure.md/modules",
            name: "Clinic Management Software Modules | MYCURE",
            description:
              "MYCURE core modules for registration, records, billing and queues, plus add-on modules for booking, lab, exams, pharmacy, stock and analytics.",
            inLanguage: "en",
            isPartOf: {
              "@type": "WebSite",
              name: "MYCURE",
              url: "https://www.mycure.md/",
            },
            breadcrumb: {
              "@id": "https://www.mycure.md/modules#breadcrumb",
            },
            mainEntity: {
              "@id": "https://www.mycure.md/modules#modules",
            },
          },
          {
            "@type": "BreadcrumbList",
            "@id": "https://www.mycure.md/modules#breadcrumb",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://www.mycure.md/",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Modules",
                item: "https://www.mycure.md/modules",
              },
            ],
          },
          {
            "@type": "ItemList",
            "@id": "https://www.mycure.md/modules#modules",
            name: "MYCURE modules",
            itemListOrder: "https://schema.org/ItemListOrderAscending",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Registration",
                url: "https://www.mycure.md/modules/registration",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Patient records",
                url: "https://www.mycure.md/modules/patient-records",
              },
              {
                "@type": "ListItem",
                position: 3,
                name: "Pediatrics",
                url: "https://www.mycure.md/modules/pediatrics",
              },
              {
                "@type": "ListItem",
                position: 4,
                name: "Billing and cashier",
                url: "https://www.mycure.md/modules/billing",
              },
              {
                "@type": "ListItem",
                position: 5,
                name: "Queueing",
                url: "https://www.mycure.md/modules/patient-flow",
              },
              {
                "@type": "ListItem",
                position: 6,
                name: "Booking",
                url: "https://www.mycure.md/modules/patient-flow",
              },
              {
                "@type": "ListItem",
                position: 7,
                name: "Online booking",
                url: "https://www.mycure.md/modules/patient-flow",
              },
              {
                "@type": "ListItem",
                position: 8,
                name: "Laboratory",
                url: "https://www.mycure.md/modules/laboratory",
              },
              {
                "@type": "ListItem",
                position: 9,
                name: "Imaging",
                url: "https://www.mycure.md/modules/imaging",
              },
              {
                "@type": "ListItem",
                position: 10,
                name: "Physical exams (APE/PEME)",
                url: "https://www.mycure.md/modules/physical-exams",
              },
              {
                "@type": "ListItem",
                position: 11,
                name: "Pharmacy",
                url: "https://www.mycure.md/modules/pharmacy",
              },
              {
                "@type": "ListItem",
                position: 12,
                name: "Inventory",
                url: "https://www.mycure.md/modules/inventory",
              },
              {
                "@type": "ListItem",
                position: 13,
                name: "POS",
                url: "https://www.mycure.md/modules/pos",
              },
              {
                "@type": "ListItem",
                position: 14,
                name: "Dental",
                url: "https://www.mycure.md/modules/dental",
              },
              {
                "@type": "ListItem",
                position: 15,
                name: "Analytics",
                url: "https://www.mycure.md/modules/analytics",
              },
              {
                "@type": "ListItem",
                position: 16,
                name: "HR and attendance",
                url: "https://www.mycure.md/modules/hr-attendance",
              },
              {
                "@type": "ListItem",
                position: 17,
                name: "Team chat",
                url: "https://www.mycure.md/modules/team-chat",
              },
            ],
          },
        ],
      },
    ],
  },
  "/modules/analytics": {
    title: "Clinic Analytics: Branch Service Reports | MYCURE",
    description:
      "Compare service activity across branches by time period, by branch and month, and year on year, with a services dashboard. Analytics is an add-on module.",
    jsonld: [
      {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebPage",
            "@id": "https://www.mycure.md/modules/analytics#webpage",
            url: "https://www.mycure.md/modules/analytics",
            name: "Clinic Analytics: Branch Service Reports | MYCURE",
            description:
              "Compare service activity across branches by time period, by branch and month, and year on year, with a services dashboard. Analytics is an add-on module.",
            inLanguage: "en",
            isPartOf: {
              "@type": "WebSite",
              name: "MYCURE",
              url: "https://www.mycure.md/",
            },
            breadcrumb: {
              "@id": "https://www.mycure.md/modules/analytics#breadcrumb",
            },
          },
          {
            "@type": "BreadcrumbList",
            "@id": "https://www.mycure.md/modules/analytics#breadcrumb",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://www.mycure.md/",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Modules",
                item: "https://www.mycure.md/modules",
              },
              {
                "@type": "ListItem",
                position: 3,
                name: "Analytics",
                item: "https://www.mycure.md/modules/analytics",
              },
            ],
          },
          {
            "@type": "SoftwareApplication",
            "@id": "https://www.mycure.md/modules/analytics#software",
            name: "MYCURE",
            applicationCategory: "BusinessApplication",
            description:
              "MYCURE is clinic management software. With Analytics, head office compares service activity across branches by time period, by branch and month, and year on year, and exports the By Time Period view as CSV. Analytics is an add-on module.",
          },
          {
            "@type": "FAQPage",
            "@id": "https://www.mycure.md/modules/analytics#faq",
            mainEntity: [
              {
                "@type": "Question",
                name: "Can head office compare our branches?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes, in the Analytics module. Compare service activity across branches by time period, by branch and month, and year on year.",
                },
              },
              {
                "@type": "Question",
                name: "Can Analytics show figures for each client company?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. Analytics compares branches, not companies. There are no per-company views.",
                },
              },
              {
                "@type": "Question",
                name: "Which dashboards work without Analytics?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Admins see the Today and History dashboards for EMR, Billing, Diagnostics and Inventory without Analytics. The services views, which compare branches, need Analytics.",
                },
              },
              {
                "@type": "Question",
                name: "Can we export the numbers?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes for the services By Time Period view, as CSV, with Analytics. The History dashboards do not export.",
                },
              },
            ],
          },
        ],
      },
    ],
  },
  "/modules/billing": {
    title: "Clinic Billing and Cashier for the Philippines | MYCURE",
    description:
      "Take payment, turn quotations into invoices, split one visit between HMO, company and patient, and set doctor fee rules. Billing and cashier is a Core module.",
    jsonld: [
      {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebPage",
            "@id": "https://www.mycure.md/modules/billing#webpage",
            url: "https://www.mycure.md/modules/billing",
            name: "Clinic Billing and Cashier for the Philippines | MYCURE",
            description:
              "Take payment, turn quotations into invoices, split one visit between HMO, company and patient, and set doctor fee rules. Billing and cashier is a Core module.",
            inLanguage: "en",
            isPartOf: {
              "@type": "WebSite",
              name: "MYCURE",
              url: "https://www.mycure.md/",
            },
            breadcrumb: {
              "@id": "https://www.mycure.md/modules/billing#breadcrumb",
            },
          },
          {
            "@type": "BreadcrumbList",
            "@id": "https://www.mycure.md/modules/billing#breadcrumb",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://www.mycure.md/",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Modules",
                item: "https://www.mycure.md/modules",
              },
              {
                "@type": "ListItem",
                position: 3,
                name: "Billing and cashier",
                item: "https://www.mycure.md/modules/billing",
              },
            ],
          },
          {
            "@type": "SoftwareApplication",
            "@id": "https://www.mycure.md/modules/billing#software",
            name: "MYCURE",
            applicationCategory: "BusinessApplication",
            description:
              "MYCURE is clinic management software. Its Billing and cashier module takes payment at the cashier, turns quotations into invoices, splits one visit between an HMO, a company and the patient with a statement for each payer, holds doctor fee rules and reports HMO-covered items for a period. Billing and cashier is a Core module.",
          },
          {
            "@type": "FAQPage",
            "@id": "https://www.mycure.md/modules/billing#faq",
            mainEntity: [
              {
                "@type": "Question",
                name: "Can one visit be billed to an HMO, a company and the patient?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes. A single visit's items can be split between an HMO, a company and the patient, and you prepare a statement of account for each, showing only that payer's share.",
                },
              },
              {
                "@type": "Question",
                name: "Does MYCURE produce BIR reports?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. MYCURE does not produce BIR reports.",
                },
              },
              {
                "@type": "Question",
                name: "Can we set professional fee rules for our doctors?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes. Set commission rules per service and per doctor, and review each doctor's billings in the Doctor Billings report.",
                },
              },
              {
                "@type": "Question",
                name: "Can a quotation become an invoice?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes. Create and print a quotation, then convert it to an invoice for a named customer. It moves to the Cashier view for checkout.",
                },
              },
              {
                "@type": "Question",
                name: "Does billing need internet?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Sites without Maestro need an internet connection. Ask in the demo about billing on Maestro. With Maestro, the team can keep registering patients and updating records on the site's local network if its internet drops. Maestro is optional and priced separately. This answer describes registration and patient records. Ask in the demo about other modules on Maestro.",
                },
              },
            ],
          },
        ],
      },
    ],
  },
  "/modules/dental": {
    title: "Tooth Chart, Surfaces and Work Done: Dental | MYCURE",
    description:
      "Mark each tooth and surface on the dental chart, record Work Proposed and Work Done, and see earlier visits on the chart. Dental is an add-on module.",
    jsonld: [
      {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebPage",
            "@id": "https://www.mycure.md/modules/dental#webpage",
            url: "https://www.mycure.md/modules/dental",
            name: "Tooth Chart, Surfaces and Work Done: Dental | MYCURE",
            description:
              "Mark each tooth and surface on the dental chart, record Work Proposed and Work Done, and see earlier visits on the chart. Dental is an add-on module.",
            inLanguage: "en",
            isPartOf: {
              "@type": "WebSite",
              name: "MYCURE",
              url: "https://www.mycure.md/",
            },
            breadcrumb: {
              "@id": "https://www.mycure.md/modules/dental#breadcrumb",
            },
          },
          {
            "@type": "BreadcrumbList",
            "@id": "https://www.mycure.md/modules/dental#breadcrumb",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://www.mycure.md/",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Modules",
                item: "https://www.mycure.md/modules",
              },
              {
                "@type": "ListItem",
                position: 3,
                name: "Dental",
                item: "https://www.mycure.md/modules/dental",
              },
            ],
          },
          {
            "@type": "SoftwareApplication",
            "@id": "https://www.mycure.md/modules/dental#software",
            name: "MYCURE",
            applicationCategory: "BusinessApplication",
            description:
              "MYCURE is clinic management software. With Dental, the dentist marks a status on each tooth and surface of a dental chart, keeps each note as Baseline, Work Proposed or Work Done, and brings notes from earlier visits onto the chart. Dental is an add-on module.",
          },
          {
            "@type": "FAQPage",
            "@id": "https://www.mycure.md/modules/dental#faq",
            mainEntity: [
              {
                "@type": "Question",
                name: "Can I print the dental chart?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. The chart and dental notes do not print or export. What prints is the Dental Procedure Completion certificate, which lists the work done: date, teeth, surfaces and diagnosis.",
                },
              },
              {
                "@type": "Question",
                name: "Does it do periodontal charting?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. The chart records a status on each tooth and surface. It does not record pocket depths, bleeding, recession or mobility.",
                },
              },
              {
                "@type": "Question",
                name: "Does dental charting need an add-on?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes. Dental is an add-on module. Clinics with it chart each dental visit in the patient's record.",
                },
              },
              {
                "@type": "Question",
                name: "Is Dental a separate app from MYCURE?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. Dental is part of MYCURE's clinic management software, and the chart sits in the patient's record.",
                },
              },
            ],
          },
        ],
      },
    ],
  },
  "/modules/hr-attendance": {
    title: "HR and Attendance: Staff Time Clock for Clinics | MYCURE",
    description:
      "Your clinic's doctors, nurses and staff clock in and out, with schedules, a staff board, attendance records and reports. HR and attendance is an add-on module.",
    jsonld: [
      {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebPage",
            "@id": "https://www.mycure.md/modules/hr-attendance#webpage",
            url: "https://www.mycure.md/modules/hr-attendance",
            name: "HR and Attendance: Staff Time Clock for Clinics | MYCURE",
            description:
              "Your clinic's doctors, nurses and staff clock in and out, with schedules, a staff board, attendance records and reports. HR and attendance is an add-on module.",
            inLanguage: "en",
            isPartOf: {
              "@type": "WebSite",
              name: "MYCURE",
              url: "https://www.mycure.md/",
            },
            breadcrumb: {
              "@id": "https://www.mycure.md/modules/hr-attendance#breadcrumb",
            },
          },
          {
            "@type": "BreadcrumbList",
            "@id": "https://www.mycure.md/modules/hr-attendance#breadcrumb",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://www.mycure.md/",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Modules",
                item: "https://www.mycure.md/modules",
              },
              {
                "@type": "ListItem",
                position: 3,
                name: "HR and attendance",
                item: "https://www.mycure.md/modules/hr-attendance",
              },
            ],
          },
          {
            "@type": "FAQPage",
            "@id": "https://www.mycure.md/modules/hr-attendance#faq",
            mainEntity: [
              {
                "@type": "Question",
                name: "Does MYCURE do payroll?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. MYCURE does not compute salaries, payslips, deductions, government contributions or overtime pay. With HR and attendance, admins can export a timesheet for payroll that lists each staff member's hours, breaks, shifts and late arrivals.",
                },
              },
              {
                "@type": "Question",
                name: "Can our staff clock in and out in MYCURE?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes, in the HR and attendance module. Staff clock in and out with the time clock, and the module keeps attendance records, reports and schedules.",
                },
              },
              {
                "@type": "Question",
                name: "Can head office compare attendance across branches?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes, in the HR and attendance module. Admins can switch the HR reports to the whole clinic chain to compare branches.",
                },
              },
              {
                "@type": "Question",
                name: "Can we set commissions for nurses and staff?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. Commissions are set for doctors only, not for nurses or other staff.",
                },
              },
            ],
          },
          {
            "@type": "SoftwareApplication",
            "@id": "https://www.mycure.md/modules/hr-attendance#software",
            name: "MYCURE",
            applicationCategory: "BusinessApplication",
            url: "https://www.mycure.md/",
            description:
              "MYCURE is clinic management software. Its HR and attendance module gives your clinic's staff a time clock, with a staff board, attendance records, reports and schedules. HR and attendance is an add-on module.",
          },
        ],
      },
    ],
  },
  "/modules/imaging": {
    title: "Radiology Information System (RIS) for Clinics | MYCURE",
    description:
      "Set up imaging tests and packages, run the imaging queue, write reports on templates, sign off each test and print results. Imaging is an add-on module.",
    jsonld: [
      {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebPage",
            "@id": "https://www.mycure.md/modules/imaging#webpage",
            url: "https://www.mycure.md/modules/imaging",
            name: "Radiology Information System (RIS) for Clinics | MYCURE",
            description:
              "Set up imaging tests and packages, run the imaging queue, write reports on templates, sign off each test and print results. Imaging is an add-on module.",
            inLanguage: "en",
            isPartOf: {
              "@type": "WebSite",
              name: "MYCURE",
              url: "https://www.mycure.md/",
            },
            breadcrumb: {
              "@id": "https://www.mycure.md/modules/imaging#breadcrumb",
            },
          },
          {
            "@type": "BreadcrumbList",
            "@id": "https://www.mycure.md/modules/imaging#breadcrumb",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://www.mycure.md/",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Modules",
                item: "https://www.mycure.md/modules",
              },
              {
                "@type": "ListItem",
                position: 3,
                name: "Imaging",
                item: "https://www.mycure.md/modules/imaging",
              },
            ],
          },
          {
            "@type": "SoftwareApplication",
            "@id": "https://www.mycure.md/modules/imaging#software",
            name: "MYCURE",
            applicationCategory: "BusinessApplication",
            description:
              "MYCURE is clinic management software. Its Imaging module holds imaging tests and packages, runs the imaging queue and worklists, keeps report templates, records who completed, verified and finalized each test, prints results and lists reader's fees. Imaging is an add-on module.",
          },
          {
            "@type": "FAQPage",
            "@id": "https://www.mycure.md/modules/imaging#faq",
            mainEntity: [
              {
                "@type": "Question",
                name: "Does MYCURE send worklists to our X-ray or ultrasound machines, or link to an image archive?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. MYCURE does not link to an image archive, send worklists to imaging machines, or show images in a viewer. With Imaging, staff attach images or PDFs to the report.",
                },
              },
              {
                "@type": "Question",
                name: "Can we use our own report templates?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes, in the Imaging module. Import your imaging tests and templates by CSV, then adjust report templates in the imaging template editor. Templates also come ready for 11 common exams.",
                },
              },
              {
                "@type": "Question",
                name: "Does a doctor's imaging order go straight to the imaging list?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. Orders from the visit are picked up when the patient is sent to imaging. With Imaging, the front desk sends the patient, with the doctor's imaging order, to the imaging queue.",
                },
              },
              {
                "@type": "Question",
                name: "Can we see reader's fees for radiologists and sonologists?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes, in the Imaging module. The Readers Census lists finalized imaging tests with their reader, the reader's fee and the price, and you can export it.",
                },
              },
            ],
          },
        ],
      },
    ],
  },
  "/modules/inventory": {
    title: "Inventory: Clinic Stock Across Branches and Stock Rooms | MYCURE",
    description:
      "See each product's stock in every branch and stock room, transfer stock, manage purchase orders and track expiry. Inventory is an add-on module.",
    jsonld: [
      {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebPage",
            "@id": "https://www.mycure.md/modules/inventory#webpage",
            url: "https://www.mycure.md/modules/inventory",
            name: "Inventory: Clinic Stock Across Branches and Stock Rooms | MYCURE",
            description:
              "See each product's stock in every branch and stock room, transfer stock, manage purchase orders and track expiry. Inventory is an add-on module.",
            inLanguage: "en",
            isPartOf: {
              "@type": "WebSite",
              name: "MYCURE",
              url: "https://www.mycure.md/",
            },
            breadcrumb: {
              "@id": "https://www.mycure.md/modules/inventory#breadcrumb",
            },
          },
          {
            "@type": "BreadcrumbList",
            "@id": "https://www.mycure.md/modules/inventory#breadcrumb",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://www.mycure.md/",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Modules",
                item: "https://www.mycure.md/modules",
              },
              {
                "@type": "ListItem",
                position: 3,
                name: "Inventory",
                item: "https://www.mycure.md/modules/inventory",
              },
            ],
          },
          {
            "@type": "FAQPage",
            "@id": "https://www.mycure.md/modules/inventory#faq",
            mainEntity: [
              {
                "@type": "Question",
                name: "Can our branches move stock to each other?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes, in the Inventory module. A branch requests stock from another stock room or branch, and the other side fulfills the request.",
                },
              },
              {
                "@type": "Question",
                name: "Does MYCURE send low-stock notices?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. A product at or below the level you set shows low stock. MYCURE does not send a notice or place an order automatically.",
                },
              },
              {
                "@type": "Question",
                name: "Does MYCURE pick stock by earliest expiry (FEFO)?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. MYCURE does not pick stock by earliest expiry (FEFO).",
                },
              },
              {
                "@type": "Question",
                name: "Can head office see stock in every branch?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes, in the Inventory module. A product's page lists its stock in every branch and stock room.",
                },
              },
            ],
          },
        ],
      },
    ],
  },
  "/modules/laboratory": {
    title: "Laboratory Information System (LIS) for Clinics | MYCURE",
    description:
      "Label each specimen, enter results on lab templates, verify and finalize each test, track sendouts and see reader's fees. Laboratory is an add-on module.",
    jsonld: [
      {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebPage",
            "@id": "https://www.mycure.md/modules/laboratory#webpage",
            url: "https://www.mycure.md/modules/laboratory",
            name: "Laboratory Information System (LIS) for Clinics | MYCURE",
            description:
              "Label each specimen, enter results on lab templates, verify and finalize each test, track sendouts and see reader's fees. Laboratory is an add-on module.",
            inLanguage: "en",
            isPartOf: {
              "@type": "WebSite",
              name: "MYCURE",
              url: "https://www.mycure.md/",
            },
            breadcrumb: {
              "@id": "https://www.mycure.md/modules/laboratory#breadcrumb",
            },
          },
          {
            "@type": "BreadcrumbList",
            "@id": "https://www.mycure.md/modules/laboratory#breadcrumb",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://www.mycure.md/",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Modules",
                item: "https://www.mycure.md/modules",
              },
              {
                "@type": "ListItem",
                position: 3,
                name: "Laboratory",
                item: "https://www.mycure.md/modules/laboratory",
              },
            ],
          },
          {
            "@type": "SoftwareApplication",
            "@id": "https://www.mycure.md/modules/laboratory#software",
            name: "MYCURE",
            applicationCategory: "BusinessApplication",
            description:
              "MYCURE is clinic management software. Its Laboratory module labels specimens, holds result templates, records who verified and finalized each test, tracks sendouts to reference labs and summarizes reader's fees. Laboratory is an add-on module.",
          },
          {
            "@type": "FAQPage",
            "@id": "https://www.mycure.md/modules/laboratory#faq",
            mainEntity: [
              {
                "@type": "Question",
                name: "Can we use our own result templates?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes, in the Laboratory module. Start from the presets or import your tests and templates by CSV, then adjust templates in the lab's template editor.",
                },
              },
              {
                "@type": "Question",
                name: "Will staff get an alert for a panic value?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. In the Laboratory module, result entry flags critical values instead of blocking them, but MYCURE sends no alert or notification.",
                },
              },
              {
                "@type": "Question",
                name: "Can we see reader's fees for pathologist interpretations?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes, in the Laboratory module. MYCURE shows a summary of reader's fees for lab interpretations.",
                },
              },
              {
                "@type": "Question",
                name: "Does MYCURE chart quality control, such as Levey-Jennings?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. MYCURE does not chart quality control.",
                },
              },
            ],
          },
        ],
      },
    ],
  },
  "/modules/patient-flow": {
    title: "Patient Flow: Clinic Booking, Check-in and Queue Management | MYCURE",
    description:
      "Booked patients and walk-ins join one queue. Queueing is a Core module with a TV board for each station. Booking and Online booking are add-on modules.",
    jsonld: [
      {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebPage",
            "@id": "https://www.mycure.md/modules/patient-flow#webpage",
            url: "https://www.mycure.md/modules/patient-flow",
            name: "Patient Flow: Clinic Booking, Check-in and Queue Management | MYCURE",
            description:
              "Booked patients and walk-ins join one queue. Queueing is a Core module with a TV board for each station. Booking and Online booking are add-on modules.",
            inLanguage: "en",
            isPartOf: {
              "@type": "WebSite",
              name: "MYCURE",
              url: "https://www.mycure.md/",
            },
            breadcrumb: {
              "@id": "https://www.mycure.md/modules/patient-flow#breadcrumb",
            },
          },
          {
            "@type": "BreadcrumbList",
            "@id": "https://www.mycure.md/modules/patient-flow#breadcrumb",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://www.mycure.md/",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Modules",
                item: "https://www.mycure.md/modules",
              },
              {
                "@type": "ListItem",
                position: 3,
                name: "Patient Flow",
                item: "https://www.mycure.md/modules/patient-flow",
              },
            ],
          },
          {
            "@type": "FAQPage",
            "@id": "https://www.mycure.md/modules/patient-flow#faq",
            mainEntity: [
              {
                "@type": "Question",
                name: "How does the queue kiosk work?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "A walk-in patient chooses a service, fills in their details, reads the clinic's privacy notice and signs consent on the signature pad. They then join the queue.",
                },
              },
              {
                "@type": "Question",
                name: "Can each station have its own queue?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes. Registration, consultation, lab, imaging and procedures each keep their own queue and TV display.",
                },
              },
              {
                "@type": "Question",
                name: "Can the queue show on a TV?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes. Each station's queue can show on a display board in the waiting area.",
                },
              },
              {
                "@type": "Question",
                name: "Do booked patients skip the line?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. Front-desk staff check booked patients into the same queue as walk-ins, with no priority.",
                },
              },
              {
                "@type": "Question",
                name: "Is booking part of Queueing?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. The queues and TV boards are part of Queueing, a Core module, and the kiosk is part of Registration, also a Core module. Booking and Online booking are add-on modules, and branch-to-branch referrals come with Booking.",
                },
              },
            ],
          },
        ],
      },
    ],
  },
  "/modules/patient-records": {
    title: "Electronic Medical Records (EMR) for Clinics | MYCURE",
    description:
      "Doctors write consults in SOAP, Classic or Pedia views, look up ICD-10 codes, issue certificates from presets and record consent signed on a signature pad.",
    jsonld: [
      {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebPage",
            "@id": "https://www.mycure.md/modules/patient-records#webpage",
            url: "https://www.mycure.md/modules/patient-records",
            name: "Electronic Medical Records (EMR) for Clinics | MYCURE",
            description:
              "Doctors write consults in SOAP, Classic or Pedia views, look up ICD-10 codes, issue certificates from presets and record consent signed on a signature pad.",
            inLanguage: "en",
            isPartOf: {
              "@type": "WebSite",
              name: "MYCURE",
              url: "https://www.mycure.md/",
            },
            breadcrumb: {
              "@id": "https://www.mycure.md/modules/patient-records#breadcrumb",
            },
          },
          {
            "@type": "BreadcrumbList",
            "@id": "https://www.mycure.md/modules/patient-records#breadcrumb",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://www.mycure.md/",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Modules",
                item: "https://www.mycure.md/modules",
              },
              {
                "@type": "ListItem",
                position: 3,
                name: "Patient records",
                item: "https://www.mycure.md/modules/patient-records",
              },
            ],
          },
          {
            "@type": "SoftwareApplication",
            "@id": "https://www.mycure.md/modules/patient-records#software",
            name: "MYCURE",
            applicationCategory: "BusinessApplication",
            description:
              "MYCURE is clinic management software. Its Patient records module gives doctors SOAP, Classic and Pedia views, ICD-10 lookup, form and certificate presets, consent signed on a signature pad and patient import by CSV. Patient records is a Core module.",
          },
          {
            "@type": "FAQPage",
            "@id": "https://www.mycure.md/modules/patient-records#faq",
            mainEntity: [
              {
                "@type": "Question",
                name: "Which views can doctors write consults in?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "SOAP, Classic, Pedia, Dental and PME views.",
                },
              },
              {
                "@type": "Question",
                name: "Do encounter charts follow a patient to another branch?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. The patient record is shared across branches. Encounter charts are not.",
                },
              },
              {
                "@type": "Question",
                name: "Can we bring in our existing patient list?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes. Import your patients by CSV. Patient imports do not detect duplicates, so check the list before importing.",
                },
              },
              {
                "@type": "Question",
                name: "Can we edit the certificate and consent templates?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes. Start forms and templates from presets, then edit them for your clinic.",
                },
              },
              {
                "@type": "Question",
                name: "Do patient records need internet?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Sites without Maestro need an internet connection. With Maestro, the team can keep registering patients and updating records on the site's local network if its internet drops. Maestro is optional and priced separately. This answer describes registration and patient records. Ask in the demo about billing and other modules on Maestro.",
                },
              },
            ],
          },
        ],
      },
    ],
  },
  "/modules/pediatrics": {
    title: "Pediatric EMR: Growth Chart, Vaccines, Milestones | MYCURE",
    description:
      "Write a child's consult in the Pedia view, with a growth chart, vaccine grid and milestones checklist. Pediatrics is part of Patient records, a Core module.",
    jsonld: [
      {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebPage",
            "@id": "https://www.mycure.md/modules/pediatrics#webpage",
            url: "https://www.mycure.md/modules/pediatrics",
            name: "Pediatric EMR: Growth Chart, Vaccines, Milestones | MYCURE",
            description:
              "Write a child's consult in the Pedia view, with a growth chart, vaccine grid and milestones checklist. Pediatrics is part of Patient records, a Core module.",
            inLanguage: "en",
            isPartOf: {
              "@type": "WebSite",
              name: "MYCURE",
              url: "https://www.mycure.md/",
            },
            breadcrumb: {
              "@id": "https://www.mycure.md/modules/pediatrics#breadcrumb",
            },
          },
          {
            "@type": "BreadcrumbList",
            "@id": "https://www.mycure.md/modules/pediatrics#breadcrumb",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://www.mycure.md/",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Modules",
                item: "https://www.mycure.md/modules",
              },
              {
                "@type": "ListItem",
                position: 3,
                name: "Pediatrics",
                item: "https://www.mycure.md/modules/pediatrics",
              },
            ],
          },
          {
            "@type": "FAQPage",
            "@id": "https://www.mycure.md/modules/pediatrics#faq",
            mainEntity: [
              {
                "@type": "Question",
                name: "Does it show a child's growth over several visits on one chart?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. The growth chart plots the open visit's measurements against reference curves. Past vitals from every visit are listed in the patient history.",
                },
              },
              {
                "@type": "Question",
                name: "Does it remind parents when a vaccine is due?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. MYCURE does not work out which vaccines are due and sends no reminders. The patient summary lists the child's vaccinations from all visits.",
                },
              },
              {
                "@type": "Question",
                name: "Is Pediatrics a separate add-on?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. Pediatrics is part of Patient records, a Core module.",
                },
              },
              {
                "@type": "Question",
                name: "Is a child's record shared across our branches?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes. Each patient's record is shared across your branches. Encounter charts are not.",
                },
              },
            ],
          },
          {
            "@type": "SoftwareApplication",
            "@id": "https://www.mycure.md/modules/pediatrics#software",
            name: "MYCURE",
            applicationCategory: "BusinessApplication",
            url: "https://www.mycure.md/",
            description:
              "MYCURE is clinic management software. In its Patient records, doctors write a child's consult in the Pedia view, with a growth chart that plots the visit's measurements against reference curves, a vaccine grid for each dose given at the visit and a milestones checklist. Pediatrics is part of Patient records, a Core module.",
          },
        ],
      },
    ],
  },
  "/modules/pharmacy": {
    title: "Pharmacy: Prescription Book and Pharmacy Logs for Clinics | MYCURE",
    description:
      "Keep the prescription book, substitute dispensing log and dangerous drug log, plus senior citizen and PWD logsheets for medicines. Pharmacy is an add-on module.",
    jsonld: [
      {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebPage",
            "@id": "https://www.mycure.md/modules/pharmacy#webpage",
            url: "https://www.mycure.md/modules/pharmacy",
            name: "Pharmacy: Prescription Book and Pharmacy Logs for Clinics | MYCURE",
            description:
              "Keep the prescription book, substitute dispensing log and dangerous drug log, plus senior citizen and PWD logsheets for medicines. Pharmacy is an add-on module.",
            inLanguage: "en",
            isPartOf: {
              "@type": "WebSite",
              name: "MYCURE",
              url: "https://www.mycure.md/",
            },
            breadcrumb: {
              "@id": "https://www.mycure.md/modules/pharmacy#breadcrumb",
            },
          },
          {
            "@type": "BreadcrumbList",
            "@id": "https://www.mycure.md/modules/pharmacy#breadcrumb",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://www.mycure.md/",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Modules",
                item: "https://www.mycure.md/modules",
              },
              {
                "@type": "ListItem",
                position: 3,
                name: "Pharmacy",
                item: "https://www.mycure.md/modules/pharmacy",
              },
            ],
          },
          {
            "@type": "FAQPage",
            "@id": "https://www.mycure.md/modules/pharmacy#faq",
            mainEntity: [
              {
                "@type": "Question",
                name: "Which pharmacy logs does MYCURE keep?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "With Pharmacy, the clinic keeps its prescription book, substitute dispensing log and dangerous drug log, each as a list staff can monitor, plus senior citizen and PWD logsheets for medicines.",
                },
              },
              {
                "@type": "Question",
                name: "Can we bill medicines from a prescription?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes. Staff can bill prescribed medicines from the prescription: they open the patient's saved prescriptions and add the prescribed items. Prescribed items must be linked to products.",
                },
              },
              {
                "@type": "Question",
                name: "Is there a dispensing queue?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No.",
                },
              },
              {
                "@type": "Question",
                name: "Is Pharmacy separate from MYCURE?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. It is part of MYCURE's clinic management software.",
                },
              },
            ],
          },
        ],
      },
    ],
  },
  "/modules/physical-exams": {
    title: "Physical Exams (APE/PEME): Reports and Sign-off | MYCURE",
    description:
      "Write APE and PEME reports from templates, check each in two steps and print them with lab results. Physical exams and Laboratory are add-on modules.",
    jsonld: [
      {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebPage",
            "@id": "https://www.mycure.md/modules/physical-exams#webpage",
            url: "https://www.mycure.md/modules/physical-exams",
            name: "Physical Exams (APE/PEME): Reports and Sign-off | MYCURE",
            description:
              "Write APE and PEME reports from templates, check each in two steps and print them with lab results. Physical exams and Laboratory are add-on modules.",
            inLanguage: "en",
            isPartOf: {
              "@type": "WebSite",
              name: "MYCURE",
              url: "https://www.mycure.md/",
            },
            breadcrumb: {
              "@id": "https://www.mycure.md/modules/physical-exams#breadcrumb",
            },
          },
          {
            "@type": "BreadcrumbList",
            "@id": "https://www.mycure.md/modules/physical-exams#breadcrumb",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://www.mycure.md/",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Modules",
                item: "https://www.mycure.md/modules",
              },
              {
                "@type": "ListItem",
                position: 3,
                name: "Physical exams (APE/PEME)",
                item: "https://www.mycure.md/modules/physical-exams",
              },
            ],
          },
          {
            "@type": "SoftwareApplication",
            "@id": "https://www.mycure.md/modules/physical-exams#software",
            name: "MYCURE",
            applicationCategory: "BusinessApplication",
            description:
              "MYCURE is clinic management software. With Physical exams (APE/PEME), a clinic writes APE and PEME reports from templates, takes each report through evaluation and checking, prints it alone or with finalized lab and imaging results, and sees which employees in each company group are done. Physical exams, Laboratory and Imaging are add-on modules.",
          },
          {
            "@type": "FAQPage",
            "@id": "https://www.mycure.md/modules/physical-exams#faq",
            mainEntity: [
              {
                "@type": "Question",
                name: "Does MYCURE come with APE and PEME report templates?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes, in the Physical exams module. There are five presets, Standard PEME, APE, Executive Check-up, Return-to-Work and Pre-Deployment/Overseas, and you can edit your own templates.",
                },
              },
              {
                "@type": "Question",
                name: "Is each report checked before it is marked Completed?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes, in the Physical exams module. Each report moves from In Progress to For Evaluation, For Checking and Completed.",
                },
              },
              {
                "@type": "Question",
                name: "Can MYCURE email reports to the company or the employee?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. MYCURE does not email exam reports. With Physical exams, each report can be printed alone or with its finalized lab and imaging results.",
                },
              },
              {
                "@type": "Question",
                name: "Can the company see its employees' results online?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. There is no employer portal or shareable company report. With Physical exams, clinic staff see each company group's progress in MYCURE.",
                },
              },
            ],
          },
        ],
      },
    ],
  },
  "/modules/pos": {
    title: "POS: Sell Products and Services at the Clinic Counter | MYCURE",
    description:
      "Sell products and services from one catalog, take payment, and void or return items with a reason. POS is an add-on module.",
    jsonld: [
      {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebPage",
            "@id": "https://www.mycure.md/modules/pos#webpage",
            url: "https://www.mycure.md/modules/pos",
            name: "POS: Sell Products and Services at the Clinic Counter | MYCURE",
            description:
              "Sell products and services from one catalog, take payment, and void or return items with a reason. POS is an add-on module.",
            inLanguage: "en",
            isPartOf: {
              "@type": "WebSite",
              name: "MYCURE",
              url: "https://www.mycure.md/",
            },
            breadcrumb: {
              "@id": "https://www.mycure.md/modules/pos#breadcrumb",
            },
          },
          {
            "@type": "BreadcrumbList",
            "@id": "https://www.mycure.md/modules/pos#breadcrumb",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://www.mycure.md/",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Modules",
                item: "https://www.mycure.md/modules",
              },
              {
                "@type": "ListItem",
                position: 3,
                name: "POS",
                item: "https://www.mycure.md/modules/pos",
              },
            ],
          },
          {
            "@type": "FAQPage",
            "@id": "https://www.mycure.md/modules/pos#faq",
            mainEntity: [
              {
                "@type": "Question",
                name: "Can the POS sell services as well as products?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes, in the POS module. Products and services are sold from one catalog.",
                },
              },
              {
                "@type": "Question",
                name: "Does the POS scan barcodes?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. MYCURE prints barcode labels for retail products, but the POS does not scan them. Colleagues pick each item from the catalog.",
                },
              },
              {
                "@type": "Question",
                name: "Does the POS handle shifts, X and Z readings or BIR reports?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. There are no shifts, cash counts, or X and Z readings, and the POS does not produce BIR reports.",
                },
              },
              {
                "@type": "Question",
                name: "What happens to stock when an item is voided or returned?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "A voided or returned product goes back into stock, and the cashier records a reason.",
                },
              },
            ],
          },
        ],
      },
    ],
  },
  "/modules/registration": {
    title: "Patient Registration System for Clinic Front Desks | MYCURE",
    description:
      "Choose the fields on your registration form, tag patients, set kiosk fields for new and follow-up patients, import a patient list and merge duplicate records.",
    jsonld: [
      {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebPage",
            "@id": "https://www.mycure.md/modules/registration#webpage",
            url: "https://www.mycure.md/modules/registration",
            name: "Patient Registration System for Clinic Front Desks | MYCURE",
            description:
              "Choose the fields on your registration form, tag patients, set kiosk fields for new and follow-up patients, import a patient list and merge duplicate records.",
            inLanguage: "en",
            isPartOf: {
              "@type": "WebSite",
              name: "MYCURE",
              url: "https://www.mycure.md/",
            },
            breadcrumb: {
              "@id": "https://www.mycure.md/modules/registration#breadcrumb",
            },
          },
          {
            "@type": "BreadcrumbList",
            "@id": "https://www.mycure.md/modules/registration#breadcrumb",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://www.mycure.md/",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Modules",
                item: "https://www.mycure.md/modules",
              },
              {
                "@type": "ListItem",
                position: 3,
                name: "Registration",
                item: "https://www.mycure.md/modules/registration",
              },
            ],
          },
          {
            "@type": "FAQPage",
            "@id": "https://www.mycure.md/modules/registration#faq",
            mainEntity: [
              {
                "@type": "Question",
                name: "Can we choose what the registration form asks for?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes. Your admin picks which fields the registration form shows and which of them are required.",
                },
              },
              {
                "@type": "Question",
                name: "Does MYCURE catch duplicate patients?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. MYCURE does not find duplicates for you, and an import does not check for them. Staff can merge duplicate records from a patient's page.",
                },
              },
              {
                "@type": "Question",
                name: "Can we import our existing patient list?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes. Import your patient list by CSV. Every row creates a new patient.",
                },
              },
              {
                "@type": "Question",
                name: "Can booked patients check in at the kiosk?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. Booked patients do not check in at the kiosk or by QR code, and the kiosk does not look up bookings.",
                },
              },
              {
                "@type": "Question",
                name: "Does registration need internet?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Sites without Maestro need an internet connection. With Maestro, the team can keep registering patients and updating records on the site's local network if its internet drops. Maestro is optional and priced separately. This answer describes registration and patient records. Ask in the demo about billing and other modules on Maestro.",
                },
              },
            ],
          },
          {
            "@type": "SoftwareApplication",
            "@id": "https://www.mycure.md/modules/registration#software",
            name: "MYCURE",
            applicationCategory: "BusinessApplication",
            url: "https://www.mycure.md/",
            description:
              "MYCURE is clinic management software. Its Registration module lets patients check themselves in at a kiosk with their HMO details and signed consent, imports patient lists by CSV, and lets your admin choose the registration form's fields and merge duplicate patient records. Registration is a Core module.",
          },
        ],
      },
    ],
  },
  "/modules/team-chat": {
    title: "Team Chat: Internal Staff Messaging for Clinics | MYCURE",
    description:
      "Staff message each other inside MYCURE, one to one or in groups, and mention a patient, an invoice or a record in a message. Team chat is an add-on module.",
    jsonld: [
      {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebPage",
            "@id": "https://www.mycure.md/modules/team-chat#webpage",
            url: "https://www.mycure.md/modules/team-chat",
            name: "Team Chat: Internal Staff Messaging for Clinics | MYCURE",
            description:
              "Staff message each other inside MYCURE, one to one or in groups, and mention a patient, an invoice or a record in a message. Team chat is an add-on module.",
            inLanguage: "en",
            isPartOf: {
              "@type": "WebSite",
              name: "MYCURE",
              url: "https://www.mycure.md/",
            },
            breadcrumb: {
              "@id": "https://www.mycure.md/modules/team-chat#breadcrumb",
            },
          },
          {
            "@type": "BreadcrumbList",
            "@id": "https://www.mycure.md/modules/team-chat#breadcrumb",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://www.mycure.md/",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Modules",
                item: "https://www.mycure.md/modules",
              },
              {
                "@type": "ListItem",
                position: 3,
                name: "Team chat",
                item: "https://www.mycure.md/modules/team-chat",
              },
            ],
          },
          {
            "@type": "FAQPage",
            "@id": "https://www.mycure.md/modules/team-chat#faq",
            mainEntity: [
              {
                "@type": "Question",
                name: "Can patients message the clinic through Team chat?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. Team chat is for staff only. Every member must belong to your clinic chain.",
                },
              },
              {
                "@type": "Question",
                name: "Can staff send files or photos in Team chat?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. Messages hold text, links, mentions and references. Files and images cannot be sent.",
                },
              },
              {
                "@type": "Question",
                name: "Can staff message each other without a separate chat app?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes, in the Team chat module. Staff message colleagues inside MYCURE.",
                },
              },
              {
                "@type": "Question",
                name: "Can a message point to a patient or an invoice?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes, in the Team chat module. Staff can mention a patient, an invoice or a record in a message, and MYCURE checks each reader's own access. An invoice opens read-only.",
                },
              },
            ],
          },
          {
            "@type": "SoftwareApplication",
            "@id": "https://www.mycure.md/modules/team-chat#software",
            name: "MYCURE",
            applicationCategory: "BusinessApplication",
            url: "https://www.mycure.md/",
            description:
              "MYCURE is clinic management software. With Team chat, staff message colleagues inside MYCURE, in direct, group and announcement chats, and mention a colleague, a patient, an invoice or a record. Team chat is an add-on module.",
          },
        ],
      },
    ],
  },
  "/pricing": {
    title: "How MYCURE Pricing Works | MYCURE",
    description:
      "MYCURE is priced per site and per module. Book a demo to discuss the modules and workflows your team needs. Maestro is a separately priced add-on.",
    jsonld: [
      {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebPage",
            "@id": "https://www.mycure.md/pricing#webpage",
            url: "https://www.mycure.md/pricing",
            name: "How MYCURE Pricing Works | MYCURE",
            description:
              "MYCURE is priced per site and per module. Book a demo to discuss the modules and workflows your team needs. Maestro is a separately priced add-on.",
            inLanguage: "en",
            isPartOf: {
              "@type": "WebSite",
              name: "MYCURE",
              url: "https://www.mycure.md/",
            },
            breadcrumb: {
              "@id": "https://www.mycure.md/pricing#breadcrumb",
            },
          },
          {
            "@type": "BreadcrumbList",
            "@id": "https://www.mycure.md/pricing#breadcrumb",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://www.mycure.md/",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Pricing",
                item: "https://www.mycure.md/pricing",
              },
            ],
          },
          {
            "@type": "FAQPage",
            "@id": "https://www.mycure.md/pricing#faq",
            mainEntity: [
              {
                "@type": "Question",
                name: "How is MYCURE priced?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Per site and per module. Book a demo to discuss the modules and workflows your team needs, and we'll follow up with pricing for your network.",
                },
              },
              {
                "@type": "Question",
                name: "What are Core modules and Add-on modules?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Core modules are Registration, Patient records, Billing and cashier, and Queueing. They are part of each site's price. Add-on modules, such as Laboratory, Pharmacy and Analytics, are priced per module.",
                },
              },
              {
                "@type": "Question",
                name: "Is Maestro included?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. Maestro is a separately priced add-on, for sites whose team needs to keep registering patients and updating records on their local network when their own internet drops. Server requirements and responsibilities are confirmed during scoping. Sites without Maestro need an internet connection.",
                },
              },
              {
                "@type": "Question",
                name: "Do we need Maestro for head office to see every branch?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. Head office sees every branch without Maestro.",
                },
              },
              {
                "@type": "Question",
                name: "Can we bring our existing patient lists?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Patient, service and product lists can be imported by CSV.",
                },
              },
            ],
          },
        ],
      },
    ],
  },
  "/skin": {
    title: "Skin and Aesthetic Clinic Software for Consent, POS and Stock | MYCURE",
    description: "Record signed consent, process retail sales and manage product stock in MYCURE. POS and Inventory are add-on modules.",
    jsonld: [
      {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebPage",
            "@id": "https://www.mycure.md/skin#webpage",
            url: "https://www.mycure.md/skin",
            name: "Skin and Aesthetic Clinic Software for Consent, POS and Stock | MYCURE",
            description:
              "Record signed consent, process retail sales and manage product stock in MYCURE. POS and Inventory are add-on modules.",
            inLanguage: "en",
            isPartOf: {
              "@type": "WebSite",
              name: "MYCURE",
              url: "https://www.mycure.md/",
            },
            breadcrumb: {
              "@id": "https://www.mycure.md/skin#breadcrumb",
            },
            about: {
              "@id": "https://www.mycure.md/skin#software",
            },
          },
          {
            "@type": "BreadcrumbList",
            "@id": "https://www.mycure.md/skin#breadcrumb",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://www.mycure.md/",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Skin and aesthetic clinics",
                item: "https://www.mycure.md/skin",
              },
            ],
          },
          {
            "@type": "FAQPage",
            "@id": "https://www.mycure.md/skin#faq",
            mainEntity: [
              {
                "@type": "Question",
                name: "Can patients sign consent forms electronically?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes. At the kiosk, a walk-in patient reads the consent form and signs it on the signature pad. Consent form presets include procedure consent and photography and media consent.",
                },
              },
              {
                "@type": "Question",
                name: "Can we sell skincare products at the counter?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes, in the POS module. Colleagues sell at the counter and print barcode labels for retail products.",
                },
              },
              {
                "@type": "Question",
                name: "Does MYCURE track treatment sessions?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. MYCURE does not track sessions across a course of treatments.",
                },
              },
            ],
          },
          {
            "@type": "SoftwareApplication",
            "@id": "https://www.mycure.md/skin#software",
            name: "MYCURE",
            applicationCategory: "BusinessApplication",
            url: "https://www.mycure.md/",
            description:
              "MYCURE is clinic management software for skin and aesthetic clinics: consent signed at the kiosk, sales at the counter and product stock, in one system. POS and Inventory are add-on modules.",
          },
        ],
      },
    ],
  },
}
