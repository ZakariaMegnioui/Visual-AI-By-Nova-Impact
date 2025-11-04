
import { GoogleGenAI, Modality } from '@google/genai';
import { SocialFormat, BrandInfo, GeneratedImage } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const createBlankCanvas = (format: SocialFormat): Promise<string> => {
    return new Promise((resolve) => {
        const canvas = document.createElement('canvas');
        canvas.width = format.width;
        canvas.height = format.height;
        resolve(canvas.toDataURL('image/png').split(',')[1]);
    });
};

const createImageWithLogo = (
  base64Logo: string,
  format: SocialFormat
): Promise<string> => {
  return new Promise((resolve, reject) => {
    const canvas = document.createElement('canvas');
    canvas.width = format.width;
    canvas.height = format.height;
    const ctx = canvas.getContext('2d');

    if (!ctx) {
      return reject(new Error('Could not get canvas context'));
    }

    const logo = new Image();
    logo.onload = () => {
      const padding = Math.min(format.width, format.height) * 0.05;
      const logoAspectRatio = logo.width / logo.height;
      
      const maxLogoHeight = format.height * 0.15;
      const maxLogoWidth = format.width * 0.25;

      let logoHeight = maxLogoHeight;
      let logoWidth = logoHeight * logoAspectRatio;

      if (logoWidth > maxLogoWidth) {
          logoWidth = maxLogoWidth;
          logoHeight = logoWidth / logoAspectRatio;
      }
      
      const x = canvas.width - logoWidth - padding;
      const y = padding;
      
      ctx.drawImage(logo, x, y, logoWidth, logoHeight);
      
      resolve(canvas.toDataURL('image/png').split(',')[1]);
    };
    logo.onerror = (err) => {
      console.error("Failed to load logo for canvas composition:", err);
      resolve(createBlankCanvas(format));
    };
    logo.src = `data:image/png;base64,${base64Logo}`;
  });
};

const constructPrompt = (userPrompt: string, format: SocialFormat, brandKit: BrandInfo): string => {
  // Format colors with better structure - include all colors dynamically
  const colorList = brandKit.colors.map((c, index) => {
    if (c.name && c.name.trim()) {
      return `${index + 1}. ${c.name} (${c.hex})`;
    }
    return `${index + 1}. ${c.hex}`;
  }).join('\n');
  
  const brandColors = brandKit.colors.length > 0 
    ? brandKit.colors.map(c => c.hex).join(', ')
    : '';
  
  const dominantColor = brandKit.colors[0] ? brandKit.colors[0].hex : '';
  
  const colorInstructions = brandKit.colors.length > 0
    ? `- **Palette de couleurs :** Vous DEVEZ utiliser cette palette de couleurs complète dans votre design :
${colorList}

Les couleurs disponibles sont : ${brandColors}. La couleur dominante principale doit être ${dominantColor}, mais vous pouvez et devez utiliser toutes les couleurs de la palette de manière harmonieuse.`
    : `- **Palette de couleurs :** Utilisez les couleurs de la marque JeSwitch.fr de manière professionnelle.`;
  
  const logoInstruction = brandKit.logo
    ? `**Logo :** Le logo "JeSwitch.fr" est déjà placé dans le coin supérieur droit de l'image de base. Assurez-vous qu'il reste parfaitement visible et non altéré. Votre design doit remplir le reste de l'image.`
    : `**Logo :** N'ajoutez PAS de logo. Laissez le coin supérieur droit vide ; un logo y sera ajouté plus tard.`;

  return `Vous êtes un expert en design graphique et marketing digital, créant un visuel pour les réseaux sociaux pour la marque d'assurance "JeSwitch.fr". Suivez ces instructions impérativement :

**1. Brief Créatif :**
Créez un visuel basé sur cette idée : "${userPrompt}". Le ton doit être positif, rassurant et professionnel. L'image de base est une toile vide avec les bonnes dimensions, qui peut contenir le logo de l'entreprise. Vous devez remplir cette toile.

**2. Identité de Marque (Brand Kit) :**
${colorInstructions}
- **Typographie :** Utilisez la police "${brandKit.font}" ou une police sans-serif très similaire, propre et lisible.
${logoInstruction}

**3. Spécifications Techniques ("Checklist Perfection") :**
- **Dimensions :** L'image de base fournie a DÉJÀ les bonnes dimensions (${format.width}px × ${format.height}px). Le visuel final DOIT conserver ces dimensions exactes. C'est la priorité absolue.
- **Qualité :** Le rendu doit être ultra propre, net, de haute qualité, comme s'il avait été fait par une agence de design de premier plan. Pas d'artefacts, pas de flou.
- **Lisibilité :** Tout texte ajouté doit avoir un excellent contraste (respectant les normes WCAG AA) et ne doit jamais être coupé ou tronqué sur les bords.
- **Mentions légales :** Incluez discrètement en bas du visuel, en petite taille de police, le texte : "JeSwitch.fr - Votre assurance, plus simple."

**Instruction Finale :**
Transformez l'image de base (la toile vide, potentiellement avec un logo) en un visuel marketing complet et attrayant, en respectant TOUTES les consignes ci-dessus. Le résultat doit être prêt à être publié immédiatement.`;
};

export const generateSocialVisuals = async (
  prompt: string,
  formats: SocialFormat[],
  brandKit: BrandInfo
): Promise<GeneratedImage[]> => {
  const generationPromises = formats.map(async (format) => {
    const internalPrompt = constructPrompt(prompt, format, brandKit);
    
    const baseMimeType = 'image/png';
    const baseImageData = brandKit.logo 
      ? await createImageWithLogo(brandKit.logo, format)
      : await createBlankCanvas(format);

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image-preview',
        contents: {
          parts: [
            {
              inlineData: {
                data: baseImageData,
                mimeType: baseMimeType,
              },
            },
            { text: internalPrompt },
          ],
        },
        config: {
          responseModalities: [Modality.IMAGE, Modality.TEXT],
        },
      });

      const imagePart = response.candidates?.[0]?.content?.parts.find(p => p.inlineData);
      
      if (imagePart && imagePart.inlineData) {
        return {
          id: format.id,
          name: format.name,
          url: `data:${imagePart.inlineData.mimeType};base64,${imagePart.inlineData.data}`,
        };
      } else {
        const textPart = response.candidates?.[0]?.content?.parts.find(p => p.text)?.text;
        throw new Error(`Aucune image n'a été générée. Réponse du modèle : ${textPart || 'vide'}`);
      }
    } catch (error) {
       console.error(`Error generating image for ${format.name}:`, error);
       throw new Error(`Échec de la génération pour le format ${format.name}.`);
    }
  });

  return Promise.all(generationPromises);
};
