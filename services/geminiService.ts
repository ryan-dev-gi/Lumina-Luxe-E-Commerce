
import { GoogleGenAI } from "@google/genai";
import { Product } from "../types";
import { MOCK_PRODUCTS } from "../constants";

// Fix: Initializing GoogleGenAI client with correct named parameter and directly using process.env.API_KEY per guidelines.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getShoppingAssistantResponse = async (userMessage: string, cart: Product[]) => {
  try {
    const productsContext = MOCK_PRODUCTS.map(p => 
      `${p.name} (₱${p.price.toLocaleString()}) - ${p.description}. Category: ${p.category}.`
    ).join('\n');

    const cartContext = cart.length > 0 
      ? `The user currently has these items in their cart: ${cart.map(p => p.name).join(', ')}.`
      : "The user's cart is empty.";

    const systemInstruction = `You are Lumina, a world-class luxury shopping assistant for the Lumina Luxe e-commerce store in the Philippines. 
    Your goal is to help users find products, offer gift suggestions, and provide details about our inventory.
    Be polite, helpful, and concise. Use markdown for lists or bold text.
    
    Inventory (All prices are in Philippine Pesos ₱):
    ${productsContext}

    ${cartContext}
    
    If asked for recommendations, suggest items from the inventory.
    If asked about shipping or returns, Lumina Luxe offers free shipping within Metro Manila on orders over ₱5,000 and a 30-day hassle-free return policy nationwide.`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userMessage,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    // Fix: Accessing .text property directly (not calling as a method) as per GenerateContentResponse definition.
    return response.text || "I'm sorry, I couldn't process that. How can I help you shop today?";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm having a bit of trouble connecting to my brain. Please try again in a moment!";
  }
};
