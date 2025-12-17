// /** @type {import('tailwindcss').Config} */
// module.exports = {
//   content: [
//     "./src/**/*.{js,jsx}",
//   ],
//   theme: {
//     extend: {
//       colors: {
//         primary: "#00AEEF",
//         primaryDark: "#0095CC",
//         textDark: "#263238",
//         textLight: "#607D8B",
//         success: "#22C55E",
//       },
//     },
//   },
//   plugins: [],
// };

module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#02A9E0", // Figma blue
        darkText: "#263238",
      },
      boxShadow: {
        search: "0 20px 40px rgba(0,0,0,0.25)",
      },
    },
  },
  plugins: [],
};
