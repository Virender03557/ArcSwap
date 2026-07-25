import "./components.css";

export default function Slider({
  value,
  onChange,
}) {
  return (
    <div className="slider-wrapper">

      <div
        className="slider-bubble"
        style={{
          left: `calc(${value}% - 20px)`,
        }}
      >
        {value}%
      </div>

      <input
        className="custom-slider"
        type="range"
        min="0"
        max="100"
        step="1"
        value={value}
        onChange={(e) =>
          onChange(Number(e.target.value))
        }
        style={{
          "--progress": `${value}%`,
        }}
      />

    </div>
  );
}