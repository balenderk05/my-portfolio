import { useEffect, useState } from 'react';


export default function useDarkMode(initial = null) {
// initial: true/false to set default, null to read from localStorage
const [isDark, setIsDark] = useState(() => {
if (initial !== null) return initial;
try {
const saved = localStorage.getItem('theme');
if (saved) return saved === 'dark';
} catch (e) {}
// fallback to prefers-color-scheme
if (typeof window !== 'undefined' && window.matchMedia) {
return window.matchMedia('(prefers-color-scheme: dark)').matches;
}
return false;
});


useEffect(() => {
try {
localStorage.setItem('theme', isDark ? 'dark' : 'light');
} catch (e) {}
// apply class on html
if (isDark) document.documentElement.classList.add('dark');
else document.documentElement.classList.remove('dark');
}, [isDark]);


return [isDark, setIsDark];
}