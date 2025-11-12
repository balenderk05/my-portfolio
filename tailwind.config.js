// /** @type {import('tailwindcss').Config} */
// export default {
//   darkMode: "class", // <-- enable dark mode using class
//   content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
//   theme: {
//     extend: {
//       fontFamily: {
//         montserrat: ["Montserrat", "sans-serif"],
//       },
//     },
//   },
//   plugins: [],
// };

export default {
darkMode: 'class', // we toggle dark mode via a 'dark' class on <html>
content: [
'./index.html',
'./src/**/*.{js,jsx,ts,tsx}',
],
theme: {
extend: {
fontFamily: {
montserrat: ['Montserrat', 'sans-serif'],
},
colors: {
// subtle customizations if you want
brand: {
500: '#4f46e5', // indigo-600-like
},
},
},
},
plugins: [],
};