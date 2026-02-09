import axios from 'axios';

const API_URL = 'http://localhost:8080/api/ai/chat';

export const chatWithAI = async (profileId, message) => {
  try {
    const response = await axios.post(API_URL, {
      profileId,
      message,
    });
    return response.data;
  } catch (error) {
    console.error('Error chatting with AI:', error);
    throw error;
  }
};
