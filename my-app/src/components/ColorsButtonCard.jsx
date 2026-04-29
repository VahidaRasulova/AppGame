function Button({ buttonText, variant = "" }) {
  const base =
    "px-6 py-2 rounded-xl font-bold shadow-md hover:scale-105 active:scale-95 transition-all";

  const variants = {
    primary: "bg-primary text-on-primary",
    secondary: "bg-secondary-container text-on-secondary-container",
    error: "bg-error text-on-error",
    tertiary: "bg-tertiary text-on-tertiary",
  };

  return (
    <button className={`${base} ${variants[variant]}`}>
      {buttonText}
    </button>
  );
}

export default Button;