import ColorsButtonCard from "./ColorsButtonCard";
function Card({
  icon,
  title,
  desc,
  stage,
  color,
  iconColor,
  badgeColor,
  textColor,
  buttonText,
  buttonVariant = "primary",
}) {
  return (
    <div className=" group relative bg-surface-container-lowest rounded-lg p-6 shadow-[0px_12px_32px_rgba(45,47,47,0.06)] hover:-translate-y-2 transition-all duration-300">

      {/* ICON */}
      <div
        className={`absolute -top-6 left-6 w-16 h-16 rounded-lg flex items-center justify-center shadow-lg group-hover:rotate-6 transition-transform ${color} ${iconColor}`}
      >
        <span
          className="cursor-pointer material-symbols-outlined text-4xl"
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          {icon}
        </span>
      </div>

      {/* CONTENT */}
      <div className="pt-8">
        <h3 className="font-headline font-extrabold text-xl mb-1">
          {title}
        </h3>

        <p className="text-on-surface-variant text-sm mb-6">
          {desc}
        </p>

        <div className="flex items-center justify-between">
          <span className={`cursor-pointer px-3 py-1 rounded-full text-xs font-bold ${badgeColor} ${textColor}`}>
            {stage}
          </span>

          <ColorsButtonCard
            buttonText={buttonText}
            variant={buttonVariant}
          />
        </div>
      </div>
    </div>
  );
}

export default Card;