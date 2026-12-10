module.exports = {
	content: ['./index.html', './src/**/*.{jsx, js}'],
	darkMode: 'class',
	theme: {
		extend: {
			fontFamily: {
				sans: ['"Google Sans"', 'system-ui', '-apple-system', 'sans-serif'],
				display: ['"Google Sans"', 'system-ui', '-apple-system', 'sans-serif'],
				mono: ['"Google Sans Code"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
			},
		},
	},
	plugins: [],
};
