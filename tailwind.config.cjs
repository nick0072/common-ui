module.exports = {
  content: ["./src/**/*.{ts,tsx}"],
  prefix: "ui-",
  theme: {
    extend: {
      colors: {
        border: "hsl(214 10% 85%)",
        input: "hsl(214 16% 97%)",
        ring: "hsl(214 84% 56%)",
        background: "#fff",
        foreground: "#0b0f19"
      },
      borderRadius: {
        lg: "0.5rem",
        md: "0.375rem",
        sm: "0.25rem"
      }
    }
  },
  corePlugins: {
    preflight: false
  },
  plugins: []
};
