type Props = {
  text: string;
  className?: string;
};

export default function GlitchTitle({ text, className }: Props) {
  return (
    <h1
      className={`glitch select-none tracking-tight ${className ?? ""}`}
      data-text={text}
    >
      {text}
    </h1>
  );
}


