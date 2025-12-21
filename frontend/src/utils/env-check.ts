export const checkEnv = () => {
  console.log("=== Variables d'environnement ===");
  console.log("VITE_API_URL:", import.meta.env.VITE_API_URL);
  console.log("Mode:", import.meta.env.MODE);
  console.log("Toutes les variables:", import.meta.env);
};