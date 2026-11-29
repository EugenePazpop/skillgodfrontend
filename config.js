// Frontend config for SkillGod platform
const CONFIG = {
  // Бекенд самостійно бере GEMINI_API_KEY із .env
  USE_BACKEND: true,
  BACKEND_URL: "https://skillgodbackend.onrender.com",
  // Порожній рядок = той самий хост (http://localhost:3000)
  
  // Резервний direct-режим (якщо запускається як звичайний статичний файл без бекенду)
  GEMINI_API_KEY: "",
  GEMINI_MODEL: "gemini-flash-lite-latest",
  MAX_OUTPUT_TOKENS: 1000,
  TEMPERATURE: 0.5
};
