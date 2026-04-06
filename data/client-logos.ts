export interface ClientLogo {
  filename: string;
  alt: string;
}

export const topRow: ClientLogo[] = [
  { filename: 'extreme simulations.jpeg', alt: 'Extreme Simulations' },
  { filename: 'monto.jpeg', alt: 'Montopay' },
  { filename: 'itur_intelligence_logo.jpg', alt: 'Itur Intelligence' },
  { filename: 'detectx_logo.jpg', alt: 'DetectX' },
  { filename: 'datumate_logo.jpg', alt: 'Datumate' },
  { filename: 'corbelpay_logo.jpg', alt: 'CorbelPay' },
  { filename: 'genetika_logo.jpeg', alt: 'Genetika' },
  { filename: 'getpackage_logo.jpg', alt: 'GetPackage' },
  { filename: 'keyport.png', alt: 'Keyport' },
  { filename: 'lawflex_logo.jpeg', alt: 'LawFlex' },
  { filename: 'lightyx_logo.jpeg', alt: 'LightyX' },
  { filename: 'omnistruct_logo.jpeg', alt: 'Omnistruct' },
  { filename: 'canotera_logo.jpeg', alt: 'Canotera' },
];

export const bottomRow: ClientLogo[] = [
  { filename: 'carevature_medical_ltd__logo.jpeg', alt: 'Carevature Medical' },
  { filename: 'dolphinecare logo.jpeg', alt: 'Dolphine Care' },
  { filename: 'globein_logo.jpeg', alt: 'GlobeIn' },
  { filename: 'indieflow_logo.jpeg', alt: 'IndieFlow' },
  { filename: 'libba_logo.jpeg', alt: 'Libba' },
  { filename: 'lotoo sheli.png', alt: 'Lotoo Sheli' },
  { filename: 'moon_shot_ai_logo.jpeg', alt: 'Moon Shot AI' },
  { filename: 'p3_media_inc_logo.jpeg', alt: 'P3 Media Inc' },
  { filename: 'p3_media_nyc_logo.jpeg', alt: 'P3 Media NYC' },
  { filename: 'reininsurtech_logo.jpeg', alt: 'Rein InsurTech' },
  { filename: 'verticalfield_logo.jpeg', alt: 'VerticalField' },
  { filename: 'Zoog.jpg', alt: 'Zoog' },
];

// Combined flat list of all 25 client logos (12 bottom + 13 top)
export const allLogos: ClientLogo[] = [...topRow, ...bottomRow];
