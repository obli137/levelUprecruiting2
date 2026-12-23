// Client logos in the home carousel, shared by both languages.
// `width` and `height` are the display size: tuned by eye so all logos weigh the same.
// `brighten` keeps red text on black readable once the logo turns gray.
export const clients: {
  name: string;
  logo: string;
  width: number;
  height: number;
  brighten?: boolean;
}[] = [
  { name: "Despegar", logo: "/img/clients/despegar.webp", width: 49, height: 60 },
  { name: "Kin + Carta", logo: "/img/clients/kin-carta.webp", width: 170, height: 22 },
  { name: "Roxom", logo: "/img/clients/roxom.webp", width: 155, height: 32 },
  { name: "Digital House", logo: "/img/clients/digital-house.webp", width: 60, height: 60, brighten: true },
  { name: "Media.Monks", logo: "/img/clients/media-monks.webp", width: 165, height: 42 },
  { name: "The Agile Monkeys", logo: "/img/clients/the-agile-monkeys.webp", width: 117, height: 44 },
  { name: "Patagonian", logo: "/img/clients/patagonian.webp", width: 129, height: 60 },
  { name: "Truenorth", logo: "/img/clients/truenorth.webp", width: 171, height: 28 },
  { name: "Xcademy", logo: "/img/clients/xcademy.webp", width: 167, height: 46, brighten: true },
  { name: "Variacode", logo: "/img/clients/variacode.webp", width: 62, height: 64 },
  { name: "Mindtech", logo: "/img/clients/mindtech.webp", width: 146, height: 20 },
  { name: "Southteams", logo: "/img/clients/southteams.webp", width: 175, height: 24 },
  // Pending: company name.
  { name: "[Client name]", logo: "/img/clients/x-check.webp", width: 60, height: 60 },
];
