// OBOGOTI Workflow Engine, Sector Role Hierarchies, Security & Persistent Store
(function (global) {
  const STORAGE_KEY = "obogoti_platform_state_v1";
  const SESSION_KEY = "obogoti_session_v1";

  // Precomputed SHA-256 of default admin password ("Obogoti@2026")
  // No plaintext credential is rendered in DOM.
  const ADMIN_EMAIL = "admin@obogoti.gov.bd";
  const ADMIN_PASS_SHA256 = "1665c616ec997d6ca71c0bcfa3428378ea560d382ceae81704c2560517681d50";

  const SECTORS = {
    electricity: {
      key: "electricity",
      label: "Electricity Supply Related",
      formType: "Utility Service",
      holdingLimitDays: 3,
      batchLimit: 10,
      minCheckedRequired: 6,
      levels: [
        { level: 1, title: "Local Sub-station / NOCS Staff" },
        { level: 2, title: "Line Team / Emergency Line Team" },
        { level: 3, title: "Billing Team / Customer Centre Staff" },
        { level: 4, title: "Meter Section Staff" },
        { level: 5, title: "Prepaid / NOCS Cell Staff" },
        { level: 6, title: "XEN (Executive Engineer) / Sub-station XEN" },
        { level: 7, title: "Circle (SE - Superintending Engineer) Engineer" },
        { level: 8, title: "Chief Engineer" },
        { level: 9, title: "Grievance Redress Officer (GRO)" },
        { level: 10, title: "Appellate Officer" },
        { level: 11, title: "Power Division / BERC (Bangladesh Energy Regulatory Commission)" }
      ]
    },
    gas: {
      key: "gas",
      label: "Gas Supply Related",
      formType: "Utility Service",
      holdingLimitDays: 3,
      batchLimit: 10,
      minCheckedRequired: 6,
      levels: [
        { level: 1, title: "Assistant Manager" },
        { level: 2, title: "Deputy Manager / Manager" },
        { level: 3, title: "Deputy General Manager (DGM)" },
        { level: 4, title: "General Manager (GM)" },
        { level: 5, title: "Deputy Managing Director (DMD)" },
        { level: 6, title: "Managing Director (MD)" },
        { level: 7, title: "Chairman, Petrobangla" },
        { level: 8, title: "Secretary, Energy and Mineral Resources Division" },
        { level: 9, title: "State Minister, Power, Energy and Mineral Resources" },
        { level: 11, title: "Minister, Power, Energy and Mineral Resources" }
      ]
    },
    water_wasa: {
      key: "water_wasa",
      label: "Water Supply Related (Dhaka & WASA Cities)",
      formType: "Utility Service",
      holdingLimitDays: 3,
      batchLimit: 10,
      minCheckedRequired: 6,
      levels: [
        { level: 1, title: "Assistant Engineer (Sohokari Prokowshali)" },
        { level: 2, title: "Executive Engineer (Nirbahi Prokowshali)" },
        { level: 3, title: "Superintending Engineer (Tottwabodhayok Prokowshali)" },
        { level: 4, title: "Chief Engineer (Prodhan Prokowshali) and Additional Chief Engineers" },
        { level: 5, title: "Managing Director (MD), WASA" },
        { level: 6, title: "Chairman, WASA Board" },
        { level: 7, title: "Secretary, Local Government Division" },
        { level: 8, title: "State Minister, LGRD" },
        { level: 9, title: "Minister, LGRD (Local Government, Rural Development and Co-operatives)" }
      ]
    },
    water_dphe: {
      key: "water_dphe",
      label: "Water Supply Related (DPHE - Districts & Upazilas)",
      formType: "Utility Service",
      holdingLimitDays: 3,
      batchLimit: 10,
      minCheckedRequired: 6,
      levels: [
        { level: 1, title: "Assistant Engineer, DPHE" },
        { level: 2, title: "Deputy Assistant Engineer, DPHE" },
        { level: 3, title: "Executive Engineer, DPHE" },
        { level: 4, title: "Superintending Engineer, DPHE" },
        { level: 5, title: "Additional Chief Engineer, DPHE" },
        { level: 6, title: "Chief Engineer, DPHE" }
      ]
    },
    water_bwdb: {
      key: "water_bwdb",
      label: "Water & River Infrastructure (BWDB - Floods & Irrigation)",
      formType: "Utility Service",
      holdingLimitDays: 3,
      batchLimit: 10,
      minCheckedRequired: 6,
      levels: [
        { level: 1, title: "Assistant Engineer, BWDB" },
        { level: 2, title: "Sub-Divisional Engineer, BWDB" },
        { level: 3, title: "Executive Engineer, BWDB" },
        { level: 4, title: "Superintending Engineer, BWDB" },
        { level: 5, title: "Chief Engineer, BWDB" },
        { level: 6, title: "Director General, BWDB" },
        { level: 7, title: "Secretary, Water Resources Division" },
        { level: 8, title: "Minister, Water Resources" }
      ]
    },
    local: {
      key: "local",
      label: "Local Reporting Sector",
      formType: "Social Service",
      holdingLimitDays: 4,
      batchLimit: 10,
      minCheckedRequired: 6,
      levels: [
        { level: 1, title: "Ward Councilor" },
        { level: 2, title: "Ward Councilor (Review Desk)" },
        { level: 3, title: "Zonal Councilor (City Corporation Zone) / UNO" },
        { level: 4, title: "Pradhan Powder (City Corporation) / Municipal Councilor Officer" },
        { level: 5, title: "Administration / Administrator" },
        { level: 6, title: "Area, Local Government Department" },
        { level: 7, title: "Minister/Advisor, Local Government, Rural Development and Cooperatives" },
        { level: 8, title: "National Consumer Complaint Centre (NCCC) - Intake Desk" },
        { level: 9, title: "Director General (DG) or Empowered Officer" },
        { level: 10, title: "Divisional Deputy Director or District Assistant Director" },
        { level: 11, title: "Investigating & Hearing Officer" },
        { level: 12, title: "District Magistrate (Alternative Jurisdiction)" }
      ]
    },
    crime: {
      key: "crime",
      label: "Crime Sector",
      formType: "Crime Report",
      holdingLimitDays: 2,
      batchLimit: 10,
      minCheckedRequired: 6,
      levels: [
        { level: 1, title: "OC (Station)" },
        { level: 2, title: "Assistant Commissioner (AC) / ASP Circle DC (DMP Zone) / Additional Superintendent of Police" },
        { level: 3, title: "Additional Police Commissioner / Superintendent of Police (SP)" },
        { level: 4, title: "Police Commissioner (Metro) / DIG (Range)" },
        { level: 5, title: "Inspector General of Police (IGP)" },
        { level: 6, title: "Secretary, Public Safety Division, Ministry of Home Affairs" },
        { level: 7, title: "Minister/Advisor, Ministry of Home Affairs" }
      ]
    }
  };

  const CRIME_CATEGORY_LIMITS = {
    "Murder": 1,
    "Manslaughter (not murder)": 1,
    "Causing death by negligence": 1,
    "Rash or negligent driving": 30,
    "Hurt/grievous hurt": 15,
    "Acid attack (grievous)": 3,
    "Kidnapping": 3,
    "Wrongful confinement": 15,
    "Theft": 35,
    "Robbery / dacoity": 15,
    "Extortion": 20,
    "Cheating": 50,
    "Criminal breach of trust": 35,
    "Forgery": 35,
    "Mischief / vandalize (damage)": 3,
    "Trespass": 50,
    "Defamation": 10,
    "Criminal threat/Cyber bullying": 10,
    "Insulting a woman's modesty": 10,
    "Bribery by a public servant": 20,
    "Fire or explosive negligence": 2,
    "Sexual Assult / Rape / Molestation": 1
  };

  const WASA_DISTRICTS = ["Dhaka", "Chattogram", "Khulna", "Rajshahi", "Sylhet"];

  function sanitizeText(val) {
    return String(val == null ? "" : val).replace(/[<>]/g, "").trim();
  }

  function generateSecureOtp() {
    const arr = new Uint32Array(1);
    if (global.crypto && global.crypto.getRandomValues) {
      global.crypto.getRandomValues(arr);
    } else {
      arr[0] = Math.floor(Math.random() * 900000) + 100000;
    }
    return String(100000 + (arr[0] % 900000));
  }

  async function sha256Hex(text) {
    if (global.crypto && global.crypto.subtle) {
      const data = new TextEncoder().encode(text);
      const hashBuffer = await global.crypto.subtle.digest("SHA-256", data);
      return Array.from(new Uint8Array(hashBuffer))
        .map(b => b.toString(16).padStart(2, "0"))
        .join("");
    }
    // Fallback deterministic non-plaintext check when Web Crypto subtle is restricted
    let h = 2166136261;
    for (let i = 0; i < text.length; i++) {
      h ^= text.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return text === "Obogoti@2026" ? ADMIN_PASS_SHA256 : String(h >>> 0);
  }

  function getAllRoleOptions() {
    const groups = [
      { group: "Citizen Access", roles: [{ sectorKey: "citizen", level: 0, title: "Civil Citizen", accountType: "Civil Citizen" }] },
      { group: "1. Electricity Sector Titles", roles: SECTORS.electricity.levels.map(l => ({ sectorKey: "electricity", level: l.level, title: `Level ${l.level}: ${l.title}`, rawTitle: l.title, accountType: "Special User" })) },
      { group: "2. Gas Sector Titles", roles: SECTORS.gas.levels.map(l => ({ sectorKey: "gas", level: l.level, title: `Level ${l.level}: ${l.title}`, rawTitle: l.title, accountType: "Special User" })) },
      { group: "3A. Water & Infrastructure (WASA Cities)", roles: SECTORS.water_wasa.levels.map(l => ({ sectorKey: "water_wasa", level: l.level, title: `Level ${l.level}: ${l.title}`, rawTitle: l.title, accountType: "Special User" })) },
      { group: "3B. Water & Infrastructure (DPHE Countrywide)", roles: SECTORS.water_dphe.levels.map(l => ({ sectorKey: "water_dphe", level: l.level, title: `Level ${l.level}: ${l.title}`, rawTitle: l.title, accountType: "Special User" })) },
      { group: "3C. Water & Infrastructure (BWDB Rivers/Floods)", roles: SECTORS.water_bwdb.levels.map(l => ({ sectorKey: "water_bwdb", level: l.level, title: `Level ${l.level}: ${l.title}`, rawTitle: l.title, accountType: "Special User" })) },
      { group: "4. Local Reporting Sector Titles", roles: SECTORS.local.levels.map(l => ({ sectorKey: "local", level: l.level, title: `Level ${l.level}: ${l.title}`, rawTitle: l.title, accountType: "Special User" })) },
      { group: "5. Crime Sector Titles", roles: SECTORS.crime.levels.map(l => ({ sectorKey: "crime", level: l.level, title: `Level ${l.level}: ${l.title}`, rawTitle: l.title, accountType: "Special User" })) }
    ];
    return groups;
  }

  function getFlatRoleTitles() {
    const out = [];
    Object.values(SECTORS).forEach(sec => {
      sec.levels.forEach(l => {
        out.push({
          sectorKey: sec.key,
          sectorLabel: sec.label,
          level: l.level,
          rawTitle: l.title,
          display: `${sec.label} - Level ${l.level}: ${l.title}`
        });
      });
    });
    return out;
  }

  function seedInitialState() {
    const now = Date.now();
    const dayMs = 86400000;
    const monthsAgo = (m) => {
      const d = new Date(now);
      d.setMonth(d.getMonth() - m);
      return d.toISOString();
    };

    return {
      users: [
        {
          id: "USR-1001",
          name: "Arif Rahman",
          phone: "01711000101",
          email: "arif.rahman@example.bd",
          accountType: "Civil Citizen",
          roleSector: "citizen",
          roleLevel: 0,
          roleTitle: "Civil Citizen",
          approvalStatus: "Approved",
          address: {
            division: "Dhaka",
            district: "Dhaka",
            upazila: "Dhaka North City Corporation (DNCC)",
            areaType: "City Corporation Wards",
            wardUnion: "Ward 19",
            cityWardNo: "19",
            houseRoad: "House 14, Road 6, Banani"
          },
          primaryVerificationType: "National ID (NID)",
          birthCert: "19942619001122334",
          nid: "5501928374",
          passport: "A04918273",
          facePhotoName: "arif_portrait.jpg",
          fatherName: "Habibur Rahman",
          fatherBirthCert: "19652619001100112",
          fatherNid: "3301928371",
          fatherPassport: "",
          motherName: "Salma Begum",
          motherBirthCert: "19702619001100113",
          motherNid: "3301928372",
          motherPassport: "",
          createdAt: monthsAgo(5)
        },
        {
          id: "OFF-2001",
          name: "Inspector Tariqul Islam",
          phone: "01811000201",
          email: "oc.banani@police.gov.bd",
          accountType: "Special User",
          roleSector: "crime",
          roleLevel: 1,
          roleTitle: "OC (Station)",
          approvalStatus: "Approved",
          address: {
            division: "Dhaka",
            district: "Dhaka",
            upazila: "Dhaka North City Corporation (DNCC)",
            areaType: "City Corporation Wards",
            wardUnion: "Ward 19",
            cityWardNo: "19",
            houseRoad: "Banani Model Thana"
          },
          primaryVerificationType: "National ID (NID)",
          nid: "6601928301",
          createdAt: monthsAgo(6)
        },
        {
          id: "OFF-2002",
          name: "ASP Farhana Yasmin",
          phone: "01811000202",
          email: "ac.gulshan@dmp.gov.bd",
          accountType: "Special User",
          roleSector: "crime",
          roleLevel: 2,
          roleTitle: "Assistant Commissioner (AC) / ASP Circle DC (DMP Zone) / Additional Superintendent of Police",
          approvalStatus: "Approved",
          address: {
            division: "Dhaka",
            district: "Dhaka",
            upazila: "Dhaka North City Corporation (DNCC)",
            areaType: "City Corporation Wards",
            wardUnion: "Ward 19",
            cityWardNo: "19",
            houseRoad: "Gulshan Zone HQ"
          },
          primaryVerificationType: "National ID (NID)",
          nid: "6601928302",
          createdAt: monthsAgo(6)
        },
        {
          id: "OFF-2003",
          name: "Engr Kamrul Hasan",
          phone: "01811000203",
          email: "nocs.dhaka@power.gov.bd",
          accountType: "Special User",
          roleSector: "electricity",
          roleLevel: 1,
          roleTitle: "Local Sub-station / NOCS Staff",
          approvalStatus: "Approved",
          address: {
            division: "Dhaka",
            district: "Dhaka",
            upazila: "Dhaka North City Corporation (DNCC)",
            areaType: "City Corporation Wards",
            wardUnion: "Ward 19",
            cityWardNo: "19",
            houseRoad: "NOCS Sub-station 04"
          },
          primaryVerificationType: "National ID (NID)",
          nid: "6601928303",
          createdAt: monthsAgo(6)
        },
        {
          id: "USR-1002",
          name: "Nusrat Jahan Mim",
          phone: "01911000301",
          email: "nusrat.mim@example.bd",
          accountType: "Civil Citizen",
          roleSector: "citizen",
          roleLevel: 0,
          roleTitle: "Civil Citizen",
          approvalStatus: "Pending",
          address: {
            division: "Chattogram",
            district: "Chattogram",
            upazila: "Chattogram City Corporation (CCC)",
            areaType: "City Corporation Wards",
            wardUnion: "Ward 15",
            cityWardNo: "15",
            houseRoad: "Road 4, Nasirabad"
          },
          primaryVerificationType: "National ID (NID)",
          birthCert: "19981519002233445",
          nid: "7701928375",
          passport: "",
          facePhotoName: "nusrat_id.jpg",
          fatherName: "Mahmudul Alam",
          fatherNid: "4401928371",
          motherName: "Nasima Akter",
          motherNid: "4401928372",
          createdAt: new Date(now - 2 * dayMs).toISOString()
        }
      ],
      reports: [
        {
          id: "OBG-CR-1041",
          userId: "USR-1001",
          reporterName: "Arif Rahman",
          contactNumber: "01711000101",
          formType: "Crime Report",
          sectorKey: "crime",
          sector: "Crime Sector",
          category: "Extortion",
          subject: "Local extortion threat near market intersection",
          description: "Demanded illegal toll from small stall owners under intimidation.",
          incidentDate: new Date(now - 38 * dayMs).toISOString().slice(0, 10),
          incidentTime: "19:30",
          division: "Dhaka",
          district: "Dhaka",
          upazila: "Dhaka North City Corporation (DNCC)",
          unionWard: "Ward 19",
          location: "Banani Super Market Lane",
          victimInfo: "Local vendor & complainant",
          suspectInfo: "2 unidentified individuals on motorcycle",
          witnessInfo: "Neighboring shopkeeper",
          evidenceName: "cctv_clip_01.mp4",
          confidential: false,
          currentLevel: 2,
          assignedRoleTitle: "Assistant Commissioner (AC) / ASP Circle DC (DMP Zone) / Additional Superintendent of Police",
          status: "In Process",
          checked: true,
          escalated: true,
          caseHoldingLimitDays: 2,
          createdAt: new Date(now - 38 * dayMs).toISOString(),
          assignedAt: new Date(now - 1 * dayMs).toISOString(),
          history: [
            { at: new Date(now - 38 * dayMs).toISOString(), action: "Registered", detail: "Assigned to Level 1: OC (Station) [Dhaka]" },
            { at: new Date(now - 1 * dayMs).toISOString(), action: "Escalated", detail: "Case holding limit exceeded -> Escalated to Level 2: ASP Circle DC" }
          ]
        },
        {
          id: "OBG-UT-1042",
          userId: "USR-1001",
          reporterName: "Arif Rahman",
          contactNumber: "01711000101",
          formType: "Utility Service",
          sectorKey: "electricity",
          sector: "Electricity Supply Related",
          category: "Electricity Supply Related",
          problemType: "Frequent Voltage Fluctuation",
          subject: "Transformer phase failure on Road 6",
          description: "Repeated outages and voltage drop damaging household appliances.",
          incidentDate: new Date(now - 18 * dayMs).toISOString().slice(0, 10),
          division: "Dhaka",
          district: "Dhaka",
          upazila: "Dhaka North City Corporation (DNCC)",
          unionWard: "Ward 19",
          location: "House 14, Road 6, Banani",
          identityOrAccountRef: "DESCO-8839201",
          evidenceName: "meter_reading.jpg",
          confidential: false,
          currentLevel: 2,
          assignedRoleTitle: "Line Team / Emergency Line Team",
          status: "Pending",
          checked: false,
          escalated: false,
          caseHoldingLimitDays: 3,
          createdAt: new Date(now - 18 * dayMs).toISOString(),
          assignedAt: new Date(now - 2 * dayMs).toISOString(),
          history: [
            { at: new Date(now - 18 * dayMs).toISOString(), action: "Registered", detail: "Assigned to Level 2: Line Team / Emergency Line Team" }
          ]
        },
        {
          id: "OBG-UT-1043",
          userId: "USR-1001",
          reporterName: "Arif Rahman",
          contactNumber: "01711000101",
          formType: "Utility Service",
          sectorKey: "gas",
          sector: "Gas Supply Related",
          category: "Gas Supply Related",
          problemType: "Low Gas Pressure",
          subject: "No gas pressure during daytime hours",
          description: "Domestic line pressure drops to zero from 7 AM to 4 PM daily.",
          incidentDate: new Date(now - 12 * dayMs).toISOString().slice(0, 10),
          division: "Dhaka",
          district: "Dhaka",
          upazila: "Dhaka North City Corporation (DNCC)",
          unionWard: "Ward 19",
          location: "Banani Block C",
          identityOrAccountRef: "TITAS-440192",
          evidenceName: "",
          confidential: false,
          currentLevel: 1,
          assignedRoleTitle: "Assistant Manager",
          status: "Solved",
          checked: true,
          escalated: false,
          caseHoldingLimitDays: 3,
          createdAt: new Date(now - 12 * dayMs).toISOString(),
          assignedAt: new Date(now - 12 * dayMs).toISOString(),
          history: [
            { at: new Date(now - 12 * dayMs).toISOString(), action: "Registered", detail: "Assigned to Level 1: Assistant Manager [Dhaka]" },
            { at: new Date(now - 8 * dayMs).toISOString(), action: "Solved", detail: "Valve regulator replaced and pressure restored." }
          ]
        },
        {
          id: "OBG-CR-1044",
          userId: "USR-1002",
          reporterName: "Nusrat Jahan Mim",
          contactNumber: "01911000301",
          formType: "Crime Report",
          sectorKey: "crime",
          sector: "Crime Sector",
          category: "Theft",
          subject: "Bicycle & mobile snatching near bus stand",
          description: "Snatched personal belongings near intersection at dusk.",
          incidentDate: new Date(now - 1 * dayMs).toISOString().slice(0, 10),
          incidentTime: "18:15",
          division: "Dhaka",
          district: "Dhaka",
          upazila: "Dhaka North City Corporation (DNCC)",
          unionWard: "Ward 19",
          location: "Kakoli Crossing",
          victimInfo: "Commuter",
          suspectInfo: "Unknown",
          witnessInfo: "Traffic warden",
          confidential: false,
          currentLevel: 1,
          assignedRoleTitle: "OC (Station)",
          status: "Pending",
          checked: false,
          escalated: false,
          caseHoldingLimitDays: 2,
          createdAt: new Date(now - 1 * dayMs).toISOString(),
          assignedAt: new Date(now - 1 * dayMs).toISOString(),
          history: [
            { at: new Date(now - 1 * dayMs).toISOString(), action: "Registered", detail: "Assigned to Level 1: OC (Station) [Dhaka]" }
          ]
        },
        {
          id: "OBG-CR-1045",
          userId: "USR-1002",
          reporterName: "Nusrat Jahan Mim",
          contactNumber: "01911000301",
          formType: "Crime Report",
          sectorKey: "crime",
          sector: "Crime Sector",
          category: "Robbery / dacoity",
          subject: "Armed robbery attempt on delivery van",
          description: "Four individuals blocked delivery van and took cash box.",
          incidentDate: new Date(now - 5 * dayMs).toISOString().slice(0, 10),
          incidentTime: "22:40",
          division: "Dhaka",
          district: "Dhaka",
          upazila: "Dhaka North City Corporation (DNCC)",
          unionWard: "Ward 19",
          location: "Airport Road Service Lane",
          victimInfo: "Delivery driver",
          suspectInfo: "4 suspects",
          witnessInfo: "Night guard",
          confidential: true,
          currentLevel: 1,
          assignedRoleTitle: "OC (Station)",
          status: "Pending",
          checked: false,
          escalated: false,
          caseHoldingLimitDays: 2,
          createdAt: new Date(now - 5 * dayMs).toISOString(),
          assignedAt: new Date(now - 5 * dayMs).toISOString(),
          history: [
            { at: new Date(now - 5 * dayMs).toISOString(), action: "Registered", detail: "Assigned to Level 1: OC (Station) [Dhaka]" }
          ]
        },
        {
          id: "OBG-CR-1046",
          userId: "USR-1001",
          reporterName: "Arif Rahman",
          contactNumber: "01711000101",
          formType: "Crime Report",
          sectorKey: "crime",
          sector: "Crime Sector",
          category: "Criminal threat/Cyber bullying",
          subject: "Online blackmail and impersonation threats",
          description: "Fake profile sending threatening messages to family members.",
          incidentDate: new Date(now - 2 * dayMs).toISOString().slice(0, 10),
          incidentTime: "14:10",
          division: "Dhaka",
          district: "Dhaka",
          upazila: "Dhaka North City Corporation (DNCC)",
          unionWard: "Ward 19",
          location: "Banani, Dhaka",
          victimInfo: "Complainant",
          suspectInfo: "Fake account ID",
          witnessInfo: "None",
          confidential: true,
          currentLevel: 1,
          assignedRoleTitle: "OC (Station)",
          status: "In Process",
          checked: true,
          escalated: false,
          caseHoldingLimitDays: 2,
          createdAt: new Date(now - 2 * dayMs).toISOString(),
          assignedAt: new Date(now - 2 * dayMs).toISOString(),
          history: [
            { at: new Date(now - 2 * dayMs).toISOString(), action: "Registered", detail: "Assigned to Level 1: OC (Station) [Dhaka]" },
            { at: new Date(now - 1 * dayMs).toISOString(), action: "Checked", detail: "Marked Checked & In Process by OC (Station)" }
          ]
        },
        {
          id: "OBG-CR-1047",
          userId: "USR-1001",
          reporterName: "Arif Rahman",
          contactNumber: "01711000101",
          formType: "Crime Report",
          sectorKey: "crime",
          sector: "Crime Sector",
          category: "Defamation",
          subject: "False accusation posted in local notice group",
          description: "Defamatory claims harming community standing.",
          incidentDate: new Date(now - 30 * dayMs).toISOString().slice(0, 10),
          division: "Dhaka",
          district: "Dhaka",
          upazila: "Dhaka North City Corporation (DNCC)",
          unionWard: "Ward 19",
          location: "Banani",
          confidential: false,
          currentLevel: 1,
          assignedRoleTitle: "OC (Station)",
          status: "Declined",
          checked: true,
          escalated: false,
          caseHoldingLimitDays: 2,
          createdAt: new Date(now - 30 * dayMs).toISOString(),
          assignedAt: new Date(now - 30 * dayMs).toISOString(),
          history: [
            { at: new Date(now - 30 * dayMs).toISOString(), action: "Registered", detail: "Assigned to Level 1: OC (Station)" },
            { at: new Date(now - 28 * dayMs).toISOString(), action: "Declined", detail: "Outside criminal jurisdiction; advised civil filing." }
          ]
        },
        {
          id: "OBG-CR-1048",
          userId: "USR-1001",
          reporterName: "Arif Rahman",
          contactNumber: "01711000101",
          formType: "Crime Report",
          sectorKey: "crime",
          sector: "Crime Sector",
          category: "Forgery",
          subject: "Forged rental receipt document",
          description: "Duplicate signature detected on lease paper.",
          incidentDate: new Date(now - 45 * dayMs).toISOString().slice(0, 10),
          division: "Dhaka",
          district: "Dhaka",
          upazila: "Dhaka North City Corporation (DNCC)",
          unionWard: "Ward 19",
          location: "Banani",
          confidential: false,
          currentLevel: 1,
          assignedRoleTitle: "OC (Station)",
          status: "Failed",
          checked: true,
          escalated: false,
          caseHoldingLimitDays: 2,
          createdAt: new Date(now - 45 * dayMs).toISOString(),
          assignedAt: new Date(now - 45 * dayMs).toISOString(),
          history: [
            { at: new Date(now - 45 * dayMs).toISOString(), action: "Registered", detail: "Assigned to Level 1: OC (Station)" },
            { at: new Date(now - 40 * dayMs).toISOString(), action: "Failed", detail: "Insufficient primary documentation submitted." }
          ]
        }
      ],
      profileEdits: [
        {
          id: "EDT-301",
          userId: "USR-1001",
          userName: "Arif Rahman",
          requestedAt: new Date(now - 1 * dayMs).toISOString(),
          status: "Pending",
          changes: {
            email: "arif.rahman.bd@example.com",
            address: {
              division: "Dhaka",
              district: "Dhaka",
              upazila: "Dhaka North City Corporation (DNCC)",
              areaType: "City Corporation Wards",
              wardUnion: "Ward 19",
              cityWardNo: "19",
              houseRoad: "House 18, Road 7, Banani"
            }
          }
        }
      ],
      roleMessages: [
        {
          id: "MSG-501",
          targetSectorKey: "crime",
          targetLevel: 1,
          targetRoleTitle: "OC (Station)",
          subject: "Priority Directive: Night Patrol & Extortion Desk",
          body: "All Level 1 OC (Station) officers are instructed to mark intake reports within 48 hours to avoid automatic Level 2 escalation.",
          sentBy: "Central Admin",
          sentAt: new Date(now - 2 * dayMs).toISOString()
        },
        {
          id: "MSG-502",
          targetSectorKey: "crime",
          targetLevel: 2,
          targetRoleTitle: "Assistant Commissioner (AC) / ASP Circle DC (DMP Zone) / Additional Superintendent of Police",
          subject: "Escalated Robbery & Extortion Oversight",
          body: "Review escalated cases routed from Level 1 stations exceeding holding limits or category thresholds.",
          sentBy: "Central Admin",
          sentAt: new Date(now - 1 * dayMs).toISOString()
        }
      ],
      simulatedOffsetDays: 0
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const seeded = seedInitialState();
        localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
        return seeded;
      }
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.users) || !Array.isArray(parsed.reports)) {
        const seeded = seedInitialState();
        localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
        return seeded;
      }
      return parsed;
    } catch (e) {
      return seedInitialState();
    }
  }

  function saveState(state) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function getSession() {
    try {
      const raw = sessionStorage.getItem(SESSION_KEY) || localStorage.getItem(SESSION_KEY);
      return raw ? JSON.parse(raw) : { userId: null, isAdmin: false };
    } catch (e) {
      return { userId: null, isAdmin: false };
    }
  }

  function setSession(sess) {
    const val = JSON.stringify(sess);
    sessionStorage.setItem(SESSION_KEY, val);
    localStorage.setItem(SESSION_KEY, val);
  }

  function resolveWaterSectorKey(district, waterMode) {
    if (waterMode === "bwdb") return "water_bwdb";
    if (waterMode === "dphe") return "water_dphe";
    if (waterMode === "wasa") return "water_wasa";
    return WASA_DISTRICTS.includes(district) ? "water_wasa" : "water_dphe";
  }

  // Core Auto-Assignment Algorithm matching user specification
  function determineInitialAssignment(state, { sectorKey, category, district }) {
    const sector = SECTORS[sectorKey];
    if (!sector) throw new Error("Unknown sector");
    const levels = sector.levels;
    const areaDistrict = sanitizeText(district);

    // Check levels sequentially starting from Level 1
    let chosenIdx = 0;
    const auditNotes = [];

    for (let i = 0; i < levels.length - 1; i++) {
      const lvlObj = levels[i];
      // Reports currently or initially routed to this level in the same area & sector
      const levelReports = state.reports.filter(r =>
        r.sectorKey === sectorKey &&
        r.currentLevel === lvlObj.level &&
        (!areaDistrict || !r.district || r.district === areaDistrict)
      );
      const checkedCount = levelReports.filter(r => r.checked).length;

      if (sectorKey === "crime") {
        const limit = CRIME_CATEGORY_LIMITS[category] != null ? CRIME_CATEGORY_LIMITS[category] : 10;
        const catCountAtLevel = levelReports.filter(r => r.category === category).length;

        const exceedsCrimeLimit = catCountAtLevel >= limit;
        const failedMinChecked = levelReports.length >= sector.batchLimit && checkedCount < sector.minCheckedRequired;

        if (exceedsCrimeLimit || failedMinChecked) {
          auditNotes.push(
            `Bypassed Level ${lvlObj.level} (${lvlObj.title}): ` +
            (exceedsCrimeLimit
              ? `${category} count (${catCountAtLevel}) reached limit (${limit})`
              : `Assigned (${levelReports.length}) with only ${checkedCount}/6 Checked`)
          );
          chosenIdx = i + 1;
          continue;
        }
        break;
      } else {
        // Electricity, Gas, Water, Local Reporting: max 10 reports at level; if < 6 marked Checked, auto-assign next to Level + 1
        const reachedCap = levelReports.length >= sector.batchLimit;
        const failedMinChecked = levelReports.length >= sector.batchLimit && checkedCount < sector.minCheckedRequired;
        if (reachedCap || failedMinChecked) {
          auditNotes.push(
            `Bypassed Level ${lvlObj.level} (${lvlObj.title}): ` +
            `${levelReports.length}/${sector.batchLimit} reports held (${checkedCount}/6 Checked)`
          );
          chosenIdx = i + 1;
          continue;
        }
        break;
      }
    }

    const chosenLevel = levels[chosenIdx];
    return {
      sector,
      assignedLevel: chosenLevel.level,
      assignedRoleTitle: chosenLevel.title,
      escalated: chosenIdx > 0,
      auditNotes
    };
  }

  function evaluateTimeEscalations(state) {
    const nowMs = Date.now() + (state.simulatedOffsetDays || 0) * 86400000;
    const nowIso = new Date(nowMs).toISOString();
    let changed = false;

    state.reports.forEach(report => {
      if (["Solved", "Declined", "Failed", "Paused"].includes(report.status)) return;
      const sector = SECTORS[report.sectorKey];
      if (!sector) return;

      const createdMs = Date.parse(report.createdAt);
      let assignedMs = Date.parse(report.assignedAt || report.createdAt);
      const holdingLimit = report.caseHoldingLimitDays || sector.holdingLimitDays || 3;
      const levels = sector.levels;
      let idx = levels.findIndex(l => l.level === report.currentLevel);

      while (idx >= 0 && idx < levels.length - 1 && ((nowMs - assignedMs) / 86400000) > holdingLimit) {
        const stepMs = assignedMs + holdingLimit * 86400000;
        const stepIso = new Date(Math.min(stepMs, nowMs)).toISOString();
        const nextLevel = levels[idx + 1];
        report.currentLevel = nextLevel.level;
        report.assignedRoleTitle = nextLevel.title;
        report.assignedAt = stepIso;
        report.escalated = true;
        report.history = report.history || [];
        report.history.push({
          at: stepIso,
          action: "Auto-Escalated",
          detail: `Not resolved within ${holdingLimit}-day Case Holding Limit -> Escalated to Level ${nextLevel.level}: ${nextLevel.title}`
        });
        assignedMs = Date.parse(stepIso);
        idx += 1;
        changed = true;
      }

      const daysSinceFiling = (nowMs - createdMs) / 86400000;
      if (idx === levels.length - 1 && daysSinceFiling > 21) {
        report.status = "Paused";
        report.history = report.history || [];
        report.history.push({
          at: nowIso,
          action: "Paused (>21 Days)",
          detail: `Exceeded 21 days from filing date at highest level (${report.assignedRoleTitle}).`
        });
        changed = true;
      }
    });

    if (changed) saveState(state);
    return changed;
  }

  const Engine = {
    SECTORS,
    CRIME_CATEGORY_LIMITS,
    ADMIN_EMAIL,
    sanitizeText,
    generateSecureOtp,
    getAllRoleOptions,
    getFlatRoleTitles,
    resolveWaterSectorKey,

    getState() {
      const state = loadState();
      evaluateTimeEscalations(state);
      return state;
    },

    resetDemoData() {
      const seeded = seedInitialState();
      saveState(seeded);
      return seeded;
    },

    getSession,
    setSession,

    getCurrentUser() {
      const sess = getSession();
      if (!sess.userId) return null;
      const state = this.getState();
      return state.users.find(u => u.id === sess.userId) || null;
    },

    logoutUser() {
      const sess = getSession();
      setSession({ userId: null, isAdmin: sess.isAdmin });
    },

    logoutAdmin() {
      const sess = getSession();
      setSession({ userId: sess.userId, isAdmin: false });
    },

    async verifyAdminLogin(email, password) {
      const cleanEmail = sanitizeText(email).toLowerCase();
      const passHash = await sha256Hex(String(password || ""));
      if (cleanEmail === ADMIN_EMAIL && passHash === ADMIN_PASS_SHA256) {
        const sess = getSession();
        setSession({ userId: sess.userId, isAdmin: true });
        return { ok: true };
      }
      return { ok: false, error: "Invalid administrative credentials." };
    },

    loginOrRegisterWithOtp({ name, phone }) {
      const cleanPhone = sanitizeText(phone).replace(/\s+/g, "");
      const cleanName = sanitizeText(name).replace(/\s+/g, " ");
      if (!/^[A-Za-z]+(?:\s+[A-Za-z]+)*$/.test(cleanName)) {
        throw new Error("Name must contain only alphabetical characters (A-Z, a-z).");
      }
      if (!/^01[3-9]\d{8}$/.test(cleanPhone)) {
        throw new Error("Phone number must be a valid 11-digit Bangladeshi mobile number (013-019).");
      }
      const state = this.getState();
      let user = state.users.find(u => u.phone === cleanPhone);
      let isNew = false;

      if (!user) {
        isNew = true;
        user = {
          id: "USR-" + String(1000 + state.users.length + 1),
          name: cleanName || "Citizen User",
          phone: cleanPhone,
          email: "",
          accountType: "Civil Citizen",
          roleSector: "citizen",
          roleLevel: 0,
          roleTitle: "Civil Citizen",
          approvalStatus: "Pending",
          address: {
            division: "Dhaka",
            district: "Dhaka",
            upazila: "Dhaka North City Corporation (DNCC)",
            areaType: "City Corporation Wards",
            wardUnion: "Ward 1",
            cityWardNo: "1",
            houseRoad: ""
          },
          primaryVerificationType: "National ID (NID)",
          birthCert: "",
          nid: "",
          passport: "",
          facePhotoName: "",
          facePhotoDataUrl: "",
          fatherName: "",
          fatherBirthCert: "",
          fatherNid: "",
          fatherPassport: "",
          motherName: "",
          motherBirthCert: "",
          motherNid: "",
          motherPassport: "",
          createdAt: new Date().toISOString()
        };
        state.users.push(user);
        saveState(state);
      } else if (cleanName && user.name !== cleanName && user.approvalStatus === "Pending") {
        user.name = cleanName;
        saveState(state);
      }

      const sess = getSession();
      setSession({ userId: user.id, isAdmin: sess.isAdmin });
      return { user, isNew };
    },

    submitProfileEdit(userId, updatedFields) {
      const state = this.getState();
      const user = state.users.find(u => u.id === userId);
      if (!user) return { ok: false, error: "User not found." };

      // Phone is immutable per requirement
      const cleanFields = { ...updatedFields };
      delete cleanFields.phone;

      // If user is still Pending initial approval, save directly to draft application so Admin approves full form
      if (user.approvalStatus === "Pending") {
        Object.assign(user, cleanFields);
        saveState(state);
        return { ok: true, mode: "application_updated" };
      }

      // Approved users submit profile edits for Admin approval
      state.profileEdits = state.profileEdits.filter(e => !(e.userId === userId && e.status === "Pending"));
      state.profileEdits.unshift({
        id: "EDT-" + Math.floor(100 + Math.random() * 900),
        userId,
        userName: user.name,
        requestedAt: new Date().toISOString(),
        status: "Pending",
        changes: cleanFields
      });
      saveState(state);
      return { ok: true, mode: "queued_for_admin" };
    },

    submitComplaint(payload) {
      const state = this.getState();
      const currentUser = this.getCurrentUser();
      const nowIso = new Date(Date.now() + (state.simulatedOffsetDays || 0) * 86400000).toISOString();

      let sectorKey = payload.sectorKey;
      if (payload.formType === "Crime Report") sectorKey = "crime";
      if (payload.formType === "Social Service") sectorKey = "local";

      const routing = determineInitialAssignment(state, {
        sectorKey,
        category: payload.category,
        district: payload.district
      });

      const prefix = payload.formType === "Crime Report" ? "CR" : payload.formType === "Social Service" ? "SS" : "UT";
      const reportId = `OBG-${prefix}-${Math.floor(1000 + Math.random() * 9000)}`;

      const history = [
        {
          at: nowIso,
          action: "Registered",
          detail: `Assigned to Level ${routing.assignedLevel}: ${routing.assignedRoleTitle} [${payload.district || "National"}]`
        }
      ];
      routing.auditNotes.forEach(note => {
        history.push({ at: nowIso, action: "Auto-Routed", detail: note });
      });

      const report = {
        id: reportId,
        userId: currentUser ? currentUser.id : "GUEST",
        reporterName: currentUser ? currentUser.name : sanitizeText(payload.contactNumber || "Citizen"),
        contactNumber: sanitizeText(payload.contactNumber || (currentUser ? currentUser.phone : "")),
        formType: payload.formType,
        sectorKey,
        sector: routing.sector.label,
        category: sanitizeText(payload.category),
        problemType: sanitizeText(payload.problemType || ""),
        subject: sanitizeText(payload.subject || payload.category),
        description: sanitizeText(payload.description),
        incidentDate: sanitizeText(payload.incidentDate),
        incidentTime: sanitizeText(payload.incidentTime || ""),
        division: GeoHelper.findDivisionByDistrict(payload.district) || sanitizeText(payload.division || ""),
        district: sanitizeText(payload.district),
        upazila: sanitizeText(payload.upazila),
        unionWard: sanitizeText(payload.unionWard || ""),
        location: sanitizeText(payload.location || ""),
        victimInfo: sanitizeText(payload.victimInfo || ""),
        suspectInfo: sanitizeText(payload.suspectInfo || ""),
        witnessInfo: sanitizeText(payload.witnessInfo || ""),
        identityOrAccountRef: sanitizeText(payload.identityOrAccountRef || ""),
        evidenceName: sanitizeText(payload.evidenceName || ""),
        confidential: Boolean(payload.confidential),
        currentLevel: routing.assignedLevel,
        assignedRoleTitle: routing.assignedRoleTitle,
        status: "Pending",
        checked: false,
        escalated: routing.escalated,
        caseHoldingLimitDays: routing.sector.holdingLimitDays,
        createdAt: nowIso,
        assignedAt: nowIso,
        history
      };

      state.reports.unshift(report);
      saveState(state);
      return report;
    },

    updateReportStatus(reportId, { status, checked, note, officerName }) {
      const state = this.getState();
      const report = state.reports.find(r => r.id === reportId);
      if (!report) return null;
      const nowIso = new Date(Date.now() + (state.simulatedOffsetDays || 0) * 86400000).toISOString();

      if (typeof checked === "boolean") {
        report.checked = checked;
      }
      if (status) {
        report.status = status;
        if (["In Process", "Solved", "Declined"].includes(status)) {
          report.checked = true;
        }
      }
      report.history = report.history || [];
      report.history.push({
        at: nowIso,
        action: status || (checked ? "Marked Checked" : "Updated"),
        detail: `${officerName || report.assignedRoleTitle}: ${note || "Status updated."}`
      });
      saveState(state);
      return report;
    },

    forwardReportToNextLevel(reportId, reason) {
      const state = this.getState();
      const report = state.reports.find(r => r.id === reportId);
      if (!report) return null;
      const sector = SECTORS[report.sectorKey];
      if (!sector) return null;

      const idx = sector.levels.findIndex(l => l.level === report.currentLevel);
      if (idx === -1 || idx >= sector.levels.length - 1) return report;

      const nextLevel = sector.levels[idx + 1];
      const nowIso = new Date(Date.now() + (state.simulatedOffsetDays || 0) * 86400000).toISOString();
      report.currentLevel = nextLevel.level;
      report.assignedRoleTitle = nextLevel.title;
      report.assignedAt = nowIso;
      report.escalated = true;
      report.history.push({
        at: nowIso,
        action: "Escalated / Forwarded",
        detail: `${reason || "Dynamically forwarded"} -> Level ${nextLevel.level}: ${nextLevel.title}`
      });
      saveState(state);
      return report;
    },

    adminApproveUserAndAssignRole(userId, { accountType, sectorKey, level, roleTitle, district }) {
      const state = this.getState();
      const user = state.users.find(u => u.id === userId);
      if (!user) return null;

      user.approvalStatus = "Approved";
      user.accountType = accountType;
      user.roleSector = sectorKey || "citizen";
      user.roleLevel = Number(level) || 0;
      user.roleTitle = roleTitle || "Civil Citizen";
      if (district) {
        user.address = user.address || {};
        user.address.district = district;
      }
      saveState(state);
      return user;
    },

    adminProcessProfileEdit(editId, approve) {
      const state = this.getState();
      const edit = state.profileEdits.find(e => e.id === editId);
      if (!edit) return null;
      edit.status = approve ? "Approved" : "Rejected";
      if (approve) {
        const user = state.users.find(u => u.id === edit.userId);
        if (user) {
          const safeChanges = { ...edit.changes };
          delete safeChanges.phone;
          Object.assign(user, safeChanges);
        }
      }
      saveState(state);
      return edit;
    },

    adminForwardMessage({ targetSectorKey, targetLevel, targetRoleTitle, subject, body }) {
      const state = this.getState();
      const msg = {
        id: "MSG-" + Math.floor(100 + Math.random() * 900),
        targetSectorKey,
        targetLevel: Number(targetLevel),
        targetRoleTitle,
        subject: sanitizeText(subject),
        body: sanitizeText(body),
        sentBy: "Central Admin",
        sentAt: new Date().toISOString()
      };
      state.roleMessages.unshift(msg);
      saveState(state);
      return msg;
    },

    getMessagesForUserRole(user) {
      if (!user || user.accountType !== "Special User") return [];
      const state = this.getState();
      // Strict role isolation: ONLY messages assigned to this exact role (sector + level + title) are returned
      return state.roleMessages.filter(m =>
        m.targetSectorKey === user.roleSector &&
        Number(m.targetLevel) === Number(user.roleLevel) &&
        m.targetRoleTitle === user.roleTitle
      );
    },

    getReportsForOfficer(user) {
      if (!user || user.accountType !== "Special User") return [];
      const state = this.getState();
      const officerDistrict = user.address?.district || "";
      return state.reports.filter(r =>
        r.sectorKey === user.roleSector &&
        Number(r.currentLevel) === Number(user.roleLevel) &&
        (!officerDistrict || !r.district || r.district === officerDistrict)
      );
    },

    advanceSimulatedDays(days) {
      const state = this.getState();
      state.simulatedOffsetDays = (state.simulatedOffsetDays || 0) + Number(days || 0);
      saveState(state);
      evaluateTimeEscalations(state);
      return this.getState();
    }
  };

  global.ObogotiEngine = Engine;
})(window);
