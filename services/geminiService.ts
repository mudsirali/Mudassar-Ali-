import { GoogleGenAI, Modality } from "@google/genai";
import { PAKISTANI_LANDMARKS } from '../constants';
import type { GeneratedImage } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const generatePrompt = (landmarkName: string, landmarkLocation: string): string => {
    return `Transform this photo into a professional studio portrait suitable for a corporate profile.
    - The person's face and identity must be preserved exactly as in the original photo.
    - Replace their clothing with a formal, neat, dark-colored traditional Pakistani shalwar kameez and a matching waistcoat. The attire should look crisp and professional.
    - Adjust the lighting to be flattering and professional, like a high-quality studio headshot with soft, directional light.
    - Completely replace the original background with a clear, photorealistic image of ${landmarkName} in ${landmarkLocation}. The background should be slightly out of focus to keep the person as the main subject.
    - The final image must look elegant, high-resolution, professional, and culturally authentic. Do not add any text or watermarks.`;
};

export const generatePortraits = async (base64ImageData: string, mimeType: string): Promise<GeneratedImage[]> => {
    const imagePart = {
        inlineData: {
            data: base64ImageData,
            mimeType: mimeType,
        },
    };

    const generationPromises = PAKISTANI_LANDMARKS.map(async (landmark) => {
        const textPart = {
            text: generatePrompt(landmark.name, landmark.location),
        };

        try {
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash-image-preview',
                contents: {
                    parts: [imagePart, textPart],
                },
                config: {
                    responseModalities: [Modality.IMAGE, Modality.TEXT],
                },
            });
            
            for (const part of response.candidates[0].content.parts) {
                if (part.inlineData) {
                    const base64ImageBytes = part.inlineData.data;
                    const outputMimeType = part.inlineData.mimeType;
                    return {
                        src: `data:${outputMimeType};base64,${base64ImageBytes}`,
                        alt: `Professional portrait at ${landmark.name}`,
                    };
                }
            }
            throw new Error(`Image generation failed for ${landmark.name}: No image part in response`);

        } catch (error) {
            console.error(`Error generating image for ${landmark.name}:`, error);
            // Return a placeholder or re-throw to let the caller handle it
            throw new Error(`Failed to generate portrait for ${landmark.name}.`);
        }
    });

    return Promise.all(generationPromises);
};