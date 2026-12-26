export type Project = {
  _id?: string;
  title: string;
  category?: string;
  summary?: string;
  detail?: string;
  coverImage?: unknown;
};

export const fallbackProjects: Project[] = [
  {
    title: "National (BSTI) Bangla Keyboard for macOS",
    category: "Typography",
    summary: "A native Bangla keyboard experience designed for macOS.",
    coverImage: "https://lh3.googleusercontent.com/blogger_img_proxy/AEn0k_sNGGF-MkgIu_N7TorVkBmqMaVorkvGJVoPGNOy_YqYLZ_Yg_5XQ5nSOUiDHPpxen48LSVCOekdjJrRmPTj1yCtoFrZk8wykl2ppyMBAl-4Kle2PZ3KNXJLNBfevcM1Q5wkjiSz15iRUm4M=w380"
  },
  {
    title: "STRIKE Fishing Reel Oil & Grease Packaging",
    category: "Packaging",
    summary: "A bold packaging system for a premium fishing oil and grease range.",
    coverImage: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgCNr4HUHmOYofSOat-fItJ4fDlnnbUeyW1G7VNv6q60AB5w28m_Y_WnFh-piuz-IhV4BU9neoAaQCkBPGGSfEMpbY0qiWMKXdckz_QQy0_qdFzKLTANH_zvni8lDFi-azZZP-b34jpKbw_tdEqjaV_ixmIS1-Ygo_ANDE53Wh91fENzv_oO_H833KULW0/w380/Strike-COBRA-SW-Oil-Grease-Cover.jpg"
  },
  {
    title: "Fishing Metal Jig Design",
    category: "Graphic Design",
    summary: "Visual design and artwork for a fishing metal jig product.",
    coverImage: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh_HhPpxuGEUwABDzXGGvpCQuKISgr_cH2aig459OUZ0Hf3Cc8oYkMzx_yPdC62X3CJd_Lvh__zVFoV2vtqyQU3DzLe3aw-UAdUQqjtU5Y8aL26hHWnrcpwzqiJig5In0aDj0fkczxrYrwgX9yTgi-bncfnctzp3hCq1cr6BzSEmhEud9wTocFm_CWwywc/w380/Fishing-Metal-Jig-Design.jpg"
  },
  {
    title: "EDO Fishing Lure Catalogue",
    category: "Editorial",
    summary: "A catalogue designed to present products with clarity and impact.",
    coverImage: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiwycqeT21ybgUA_UwIshlmR-w1skmYEOTa_0etGC8X1SoirrFpF3sLFzcxnlxXMjVqGlPtiZ15gXlFT66IncpK0XMUOYtu02WFM6Xhv0haGR7ktTpmX8q9pKUDWV25fO3w5Nfkg9fzLg13bD9PlnAOIwfkaKrnZDtgHjGaBTBE6e5OsLKS0R6w9lGnqCI/w380/Opened_Top.jpg"
  },
  {
    title: "Business Management System",
    category: "UI/UX",
    summary: "A practical management interface for an operations-focused product.",
    coverImage: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi_ivjl33g8hzUgPd97lrA7klfuAyd3-Zygb6emd7W_58Q9E4cP45Hv3GyhuAlf6pAZ8TcmsTJBnHXz7Pvzklfn6XTdv-8SLGebUAtnTiLFza0kVT8tnaobpfY0sUW6s4AURnLFoUR8CIWrkJK6MJi9PIC9pLLhNw74rwDj04SHffKUJ7_vVOLCPN83yfI/w380/according-software%20(3).png"
  },
  {
    title: "Ideal Gesture Advertising",
    category: "Web Design",
    summary: "A complete website design and development project for a Jeddah agency.",
    coverImage: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEju7Fnzff147h8Qy7CeVE5vyPx8womlfNqyqAStS4YlnEXLI-d3o3xMe91fqBectgynGSUJziPBfqp6rRWS_U4Yp6BCD0VrhNCJlxR3JrWyHgbU_q0BtGeDY4YmXCOpCoYEyFDM_1yqm5tQs7lbytXkwHVEaIkSTcogOs98jE0Y5DhF08COXKEX-6OepiA/w380/Ideal%20Gesture.JPG"
  }
];
