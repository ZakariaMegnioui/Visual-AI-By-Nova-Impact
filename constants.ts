import { SocialFormat, BrandInfo, Scenario, ScenarioData } from './types';
import { InstagramIcon, XIcon, FacebookIcon, PinterestIcon } from './components/icons';

export const SOCIAL_FORMATS: SocialFormat[] = [
  { id: 'ig_square', name: 'Instagram Carré', width: 1080, height: 1080, description: '1:1', icon: InstagramIcon },
  { id: 'ig_portrait', name: 'Instagram Portrait', width: 1080, height: 1350, description: '4:5', icon: InstagramIcon },
  { id: 'ig_story', name: 'Instagram Story', width: 1080, height: 1920, description: '9:16', icon: InstagramIcon },
  { id: 'x_post', name: 'X (Twitter) Post', width: 1600, height: 900, description: '16:9', icon: XIcon },
  { id: 'fb_post', name: 'Facebook Post', width: 1200, height: 630, description: '1.91:1', icon: FacebookIcon },
  { id: 'fb_portrait', name: 'Facebook Portrait', width: 1080, height: 1350, description: '4:5', icon: FacebookIcon },
  { id: 'pinterest_pin', name: 'Pinterest Pin', width: 1000, height: 1500, description: '2:3', icon: PinterestIcon },
];

export const JESWITCH_LOGO_B64 = "iVBORw0KGgoAAAANSUhEUgAAAcIAAABECAMAAABTvt2aAAAAKlBMVEUAAAD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgBhtxOXAAAAAXRSTlMAQObYZgAAA/VJREFUeNrt3dFu2zAQRFGG////0/s2VVCyo4tsknItPTsF0eJNAbInAQAAAAAAAAAAAAAAAAAAAADgX3lA+h2Q3n8A8n7/fP/9b8A68/f3v4+rA55e/wHk/f4byPsN+P0bnPoA+v4DyPv9N5D3G7DfD8B/gD6/gLzffwN5vwH7/QD8B+j5C8j7/TeQ9xuw3w/Af4CeX0Def9/voe/3w+c34PffgN9/A36/v0A/QJ9fQN7vv4G834DdfgD+A3R+AXm//wbifgN2+wH4D9DzF5D3+28g7zfg929w6gPo+w8g7/ffQN5vwH4/AP8B+vwC8n7/DeT9Buz2A/AfoOcvIO/330De76Hv98PnN+D334DffwN+v79AP0CfX0De77+BvN+A3X4A/gN0fgF5v/8G4n4DdvvxG9CzD+gD6DsfkPf7byDv96G/n4DffgN+/w34/fsd0JegZ38h+b7/BvJ+A/b7AfgP0OMXkPf7byDvN2C3H4D/AD1/AXm//wbyfg99vw8+vwG//wY++w34/fsd0Jeg5y8g7/ffQN5vwH4/AP8BOr+AvN9/A3G/Abv9APwH6PkLyPv9N5D3G/D7Nzj1Afr+A8j7/TeQ9xuw3w/Af4A+v4C8338Def8B+/0A/Afo+QvI+/33G/D7G9D/fwD+A/Q7oM8vIO/330De76Hv98PnN+D334DffwN+v79AP0CfX0De77+BvN+A3X4A/gN0fgF5v/8G4n4DdvvxG9CzD+gD6DsfkPf7byDv96G/n4DffgN+/w34/fsd0JegZ38h+b7/BvJ+A/b7AfgP0OMXkPf7byDvN2C3H4D/AD1/AXm//wbyfg99vw8+vwG//wY++w34/fsd0Jeg5y8g7/ffQN5vwH4/AP8BOr+AvN9/A3G/Abv9APwH6PkLyPv9N5D3G/D7Nzj1Afr+A8j7/TeQ9xuw3w/Af4A+v4C8338Def8B+/0A/Afo+QvI+/33G/D7G9D/fwD+A/Q7oM8vIO/330De76Hv98PnN+D334DffwN+v79AP0CfX0De77+BvN+A3X4A/gN0fgF5v/8G4n4DdvvxG9CzD+gD6DsfkPf7byDv96G/n4DffgN+/w34/fsd0JegZ38h+b7/BvJ+A/b7AfgP0OMXkPf7byDvN2C3H4D/AD1/AXm//wbyfg99vw8+vwG//wY++w34/fsd0Jeg5y8g7/ffQN5vwH4/AP8BOr+AvN9/A3G/Abv9APwH6PkLyPv9N5D3G/D7Nzj1Afr+A8j7/TeQ9xuw3w/Af4A+v4C8338Def8B+/0AAAAAAAAAAAAAAAAAAAAAwH/yD3x3mUBjBvLSAAAAAElFTkSuQmCC";

export const BRAND_KIT: BrandInfo = {
  logo: JESWITCH_LOGO_B64,
  colors: [
    { name: 'Orange JeSwitch', hex: '#F99D25' },
    { name: 'Bleu JeSwitch', hex: '#2E67B2' },
    { name: 'Gris Foncé', hex: '#404040' },
    { name: 'Gris Clair', hex: '#F0F2F5' },
    { name: 'Blanc', hex: '#FFFFFF' },
  ],
  font: 'Poppins',
};

// A transparent 1x1 pixel PNG
export const TRANSPARENT_PIXEL_B64 = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=";

const SENIOR_COUPLE_SCENARIO: ScenarioData = {
  "scenario_title": "Couple senior heureux - Mutuelle santé JeSwitch.fr",
  "language": "fr-FR",
  "duration": "30s",
  "scenes": [
    {
      "id": 1,
      "description": "Un couple senior assis dans leur salon lumineux, ouvrant une enveloppe contenant leur contrat de mutuelle santé.",
      "visual_style": "réaliste, chaleureux, couleurs douces, ambiance rassurante",
      "voiceover": "Après des semaines de recherche, Marie et Paul viennent enfin de recevoir leur contrat de mutuelle santé."
    },
    {
      "id": 2,
      "description": "Gros plan sur leurs visages souriants, ils se regardent avec soulagement et satisfaction.",
      "visual_style": "expressions naturelles, lumière douce",
      "voiceover": "Ils ont pu le trouver facilement grâce à JeSwitch.fr."
    },
    {
      "id": 3,
      "description": "Transition fluide : capture d’écran stylisée du site JeSwitch.fr affichant la comparaison des mutuelles.",
      "visual_style": "animation clean, lisible, branding bleu/vert JeSwitch",
      "voiceover": "Un comparateur d’assurances simple, clair et neutre."
    },
    {
      "id": 4,
      "description": "Retour au couple : ils posent le contrat sur la table et lèvent leur tasse de café, le regard serein.",
      "visual_style": "moment complice, ambiance cosy",
      "voiceover": "Avec JeSwitch.fr, ils ont trouvé la mutuelle adaptée à leur budget, en toute confiance."
    },
    {
      "id": 5,
      "description": "Écran de fin : logo JeSwitch.fr + slogan + CTA",
      "visual_style": "fond clair, logo centré, texte lisible",
      "voiceover": "JeSwitch.fr — Comparez, choisissez, assurez."
    }
  ],
  "cta": {
    "text": "Devis gratuit et sans engagement sur JeSwitch.fr",
    "legal_disclaimer": "*Voir conditions et exclusions sur jeswitch.fr. Devis sans engagement.*"
  }
};

const CAR_INSURANCE_MALUS_SCENARIO: ScenarioData = {
  "scenario_title": "Assurance Auto Malus - Trouver une solution avec JeSwitch.fr",
  "language": "fr-FR",
  "duration": "30s",
  "scenes": [
    {
      "id": 1,
      "description": "Un conducteur regarde son écran d’ordinateur avec inquiétude en voyant son avis d’échéance d’assurance auto mentionnant un malus.",
      "visual_style": "réaliste, ambiance légèrement stressante mais sobre",
      "voiceover": "Avec un malus, s’assurer peut sembler compliqué…"
    },
    {
      "id": 2,
      "description": "Transition : l’écran change et affiche le site JeSwitch.fr en action avec des offres adaptées aux conducteurs malussés.",
      "visual_style": "interface claire, rassurante, logo JeSwitch bien en évidence",
      "voiceover": "Heureusement, JeSwitch.fr est là pour vous aider."
    },
    {
      "id": 3,
      "description": "Zoom sur l’écran : plusieurs offres d’assurance auto apparaissent, dont certaines précisent 'conducteur malussé accepté'.",
      "visual_style": "mise en valeur des mots clés : 'adapté', 'solution', 'comparateur gratuit et sans engagement'",
      "voiceover": "Notre comparateur d’assurances gratuit et sans engagement vous permet de trouver une couverture, même avec un malus."
    },
    {
      "id": 4,
      "description": "Le conducteur sélectionne une offre adaptée à son budget et retrouve le sourire.",
      "visual_style": "ambiance positive, musique rassurante",
      "voiceover": "En quelques clics, il compare et choisit une assurance adaptée à sa situation."
    },
    {
      "id": 5,
      "description": "Écran final : logo JeSwitch.fr, slogan et CTA clair.",
      "visual_style": "fond lumineux, logo centré, texte en surimpression",
      "voiceover": "JeSwitch.fr — Comparez gratuitement, choisissez sans engagement."
    }
  ],
  "cta": {
    "text": "Trouvez votre assurance auto malussé sur JeSwitch.fr",
    "legal_disclaimer": "*JeSwitch.fr est un comparateur d’assurances gratuit et sans engagement. Voir conditions et exclusions sur jeswitch.fr.*"
  }
};

export const SCENARIOS: Scenario[] = [
    {
        id: 'senior-couple-health',
        title: SENIOR_COUPLE_SCENARIO.scenario_title,
        data: SENIOR_COUPLE_SCENARIO,
    },
    {
        id: 'car-insurance-malus',
        title: CAR_INSURANCE_MALUS_SCENARIO.scenario_title,
        data: CAR_INSURANCE_MALUS_SCENARIO,
    }
];