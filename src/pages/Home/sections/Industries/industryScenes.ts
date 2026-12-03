export type IndustryRoute = readonly [
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
];

interface IndustryScene {
  title: string;
  description: string;
  labels: readonly [string, string, string];
  routes: readonly [
    IndustryRoute,
    IndustryRoute,
    IndustryRoute,
    IndustryRoute,
    IndustryRoute,
  ];
}

export const industryScenes: readonly IndustryScene[] = [
  {
    title: "financial services",
    description:
      "Transaction processing, enterprise integration, financial data and operational automation.",

    labels: ["instructions", "validation", "settlement"],

    routes: [
      [24, 65, 100, 65, 145, 65, 190, 65, 290, 65, 380, 65, 476, 65],
      [24, 112, 100, 112, 145, 112, 190, 112, 290, 112, 380, 112, 476, 112],
      [24, 160, 100, 160, 145, 160, 190, 160, 290, 160, 380, 160, 476, 160],
      [24, 208, 100, 208, 145, 208, 190, 208, 290, 208, 380, 208, 476, 208],
      [24, 255, 100, 255, 145, 255, 190, 255, 290, 255, 380, 255, 476, 255],
    ],
  },

  {
    title: "professional and business services",
    description:
      "Business systems, workflow automation, information management and service delivery.",

    labels: ["requests", "workflows", "delivery"],

    routes: [
      [24, 65, 95, 65, 120, 65, 170, 65, 240, 65, 240, 160, 300, 160],
      [24, 112, 100, 112, 100, 160, 170, 160, 275, 160, 365, 160, 476, 160],
      [24, 208, 100, 208, 100, 160, 170, 160, 270, 160, 365, 160, 476, 160],
      [170, 160, 230, 160, 230, 255, 300, 255, 360, 255, 420, 255, 476, 255],
      [170, 160, 230, 160, 230, 65, 300, 65, 360, 65, 420, 65, 476, 65],
    ],
  },

  {
    title: "media and publishing",
    description:
      "Digital publishing, content management, distribution and audience platforms.",

    labels: ["content", "publishing", "distribution"],

    routes: [
      [24, 160, 95, 160, 130, 160, 210, 160, 300, 160, 350, 38, 476, 38],
      [24, 160, 95, 160, 130, 160, 210, 160, 300, 160, 350, 99, 476, 99],
      [24, 160, 95, 160, 130, 160, 210, 160, 300, 160, 380, 160, 476, 160],
      [24, 160, 95, 160, 130, 160, 210, 160, 300, 160, 350, 221, 476, 221],
      [24, 160, 95, 160, 130, 160, 210, 160, 300, 160, 350, 282, 476, 282],
    ],
  },

  {
    title: "technology and digital platforms",
    description:
      "Software platforms, cloud infrastructure, intelligent applications and scalable systems.",

    labels: ["services", "orchestration", "infrastructure"],

    routes: [
      [70, 42, 180, 42, 320, 42, 430, 42, 430, 110, 430, 245, 430, 278],
      [70, 278, 70, 200, 70, 120, 70, 42, 180, 42, 320, 42, 430, 42],
      [130, 95, 210, 95, 290, 95, 370, 95, 370, 150, 370, 220, 370, 225],
      [130, 225, 130, 180, 130, 140, 130, 95, 210, 95, 290, 95, 370, 95],
      [70, 278, 180, 278, 320, 278, 430, 278, 430, 200, 430, 120, 430, 42],
    ],
  },
];

export function createRoutePath(points: readonly number[]): string {
  return [
    `M ${points[0]} ${points[1]}`,
    `C ${points.slice(2, 8).join(" ")}`,
    `C ${points.slice(8, 14).join(" ")}`,
  ].join(" ");
}
