import axios from 'axios';

const BASE_URL = '/assistant';
const $api = axios.create({ baseURL: BASE_URL });

const API_KEY = "AIzaSyBKgzsc7miVpuxieSFjaMsH-Oc4ZmCw8Cw";

export const aiApi = {
  generateDiagnosis: async (data) => {
    console.log("Sending data to AI API:", data);

    const { age, gender, symptoms } = data;

    // Convert symptoms array to string
    const symptomsText = symptoms.join(", ");

    // Create same prompt
    const prompt = `You are a medical assistant. Based on the following details:
Age: ${age}
Gender: ${gender}
Symptoms: ${symptomsText}

Provide:
1. Possible condition
2. Basic advice
3. When to see a doctor

Keep response simple and short.`;

    try {
      const response = await axios.post(
        `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=${API_KEY}`,
        {
          contents: [
            {
              role: "user",
              parts: [{ text: prompt }],
            },
          ],
        }
      );

      const result =
        response.data.candidates?.[0]?.content?.parts?.[0]?.text ||
        "No response";

      return {
        success: true,
        diagnosis: result,
      };
    } catch (error) {
      console.error("AI API Error:", error);
      return {
        success: false,
        diagnosis: "Something went wrong",
      };
    }
  },
};



// export const aiApi = {
//     generateDiagnosis: async (data) => {
//         console.log('Sending data to AI API:', data);
//         const response = await $api.post('/diagnose', data);
//         return response.data;
//     }
// };