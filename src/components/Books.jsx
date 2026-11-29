function BookSpine({
  x,
  width,
  top = 700,
  bottom = 1664,
  fill,
  accent,
  label,
  labelColor = "#FFFFFF",
  fontSize = 50,
  fontFamily = "Georgia, 'Times New Roman', serif",
  fontWeight = "700",
  fontStyle = "normal",
  letterSpacing = 0,
  showBadge = true,
}) {
  const height = bottom - top;
  const centerX = x + width / 2;
  // Vertical midpoint between top band and bottom badge/band
  const labelCenterY = top + height * 0.48;
  const edge = Math.max(8, width * 0.1);

  return (
    <g>
      <rect
        x={x}
        y={top}
        width={width}
        height={height}
        rx="10"
        ry="10"
        fill={fill}
      />
      <rect
        x={x}
        y={top}
        width={edge}
        height={height}
        rx="6"
        fill="#000"
        opacity="0.2"
      />
      <rect
        x={x + width - edge}
        y={top}
        width={edge}
        height={height}
        rx="6"
        fill="#FFF"
        opacity="0.14"
      />
      {accent && (
        <>
          <rect x={x} y={top + 36} width={width} height={22} fill={accent} />
          <rect
            x={x}
            y={bottom - 70}
            width={width}
            height={22}
            fill={accent}
          />
        </>
      )}
      {showBadge && accent && (
        <circle
          cx={centerX}
          cy={bottom - 130}
          r={Math.min(26, width * 0.28)}
          fill={accent}
        />
      )}
      {label && (
        <text
          x={0}
          y={0}
          fill={labelColor}
          fontFamily={fontFamily}
          fontSize={fontSize}
          fontWeight={fontWeight}
          fontStyle={fontStyle}
          letterSpacing={letterSpacing}
          textAnchor="middle"
          dominantBaseline="middle"
          transform={`translate(${centerX} ${labelCenterY}) rotate(90)`}
        >
          {label}
        </text>
      )}
    </g>
  );
}

function PageBlock({ x, width, top = 880, bottom = 1640, cover = "#2F6F8F" }) {
  const inner = width - 28;
  const pageCount = Math.max(5, Math.floor(inner / 18));
  const gap = inner / pageCount;

  return (
    <g>
      <rect
        x={x}
        y={top}
        width={14}
        height={bottom - top}
        rx="7"
        fill={cover}
      />
      <rect
        x={x + width - 14}
        y={top}
        width={14}
        height={bottom - top}
        rx="7"
        fill={cover}
      />
      <rect
        x={x + 14}
        y={top + 18}
        width={inner}
        height={bottom - top - 36}
        fill="#F4F0E6"
      />
      {Array.from({ length: pageCount }).map((_, i) => (
        <rect
          key={i}
          x={x + 18 + i * gap}
          y={top + 18}
          width="3"
          height={bottom - top - 36}
          fill="#DDD6C8"
        />
      ))}
    </g>
  );
}

function Books() {
  // Scale the whole shelf set 20% larger, anchored to the shelf floor.
  const originX = 4444;
  const originY = 1664;

  return (
    <g
      id="books"
      transform={`translate(${originX} ${originY}) scale(1.2) translate(${-originX} ${-originY})`}
    >
      <PageBlock x={3740} width={210} top={910} cover="#C4783A" />

      <BookSpine
        x={3970}
        width={98}
        top={720}
        fill="#3776AB"
        accent="#FFD43B"
        label="Python"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize={48}
        fontWeight="700"
        letterSpacing="1"
      />

      <BookSpine
        x={4080}
        width={102}
        top={690}
        fill="#3178C6"
        accent="#FFFFFF"
        label="TypeScript"
        fontFamily="'Trebuchet MS', 'Segoe UI', sans-serif"
        fontSize={40}
        fontWeight="800"
        letterSpacing="2"
      />

      <BookSpine
        x={4195}
        width={112}
        top={660}
        fill="#F0DB4F"
        accent="#323330"
        label="JavaScript"
        labelColor="#323330"
        fontFamily="'Courier New', Courier, monospace"
        fontSize={42}
        fontWeight="700"
        letterSpacing="-1"
      />

      <BookSpine
        x={4320}
        width={100}
        top={760}
        fill="#E44D26"
        accent="#F16529"
        label="HTML"
        fontFamily="Impact, Haettenschweiler, sans-serif"
        fontSize={54}
        fontWeight="400"
        letterSpacing="3"
      />

      <BookSpine
        x={4432}
        width={100}
        top={780}
        fill="#264DE4"
        accent="#2965F1"
        label="CSS"
        fontFamily="Palatino, 'Palatino Linotype', serif"
        fontSize={58}
        fontWeight="700"
        fontStyle="italic"
        letterSpacing="4"
      />

      <PageBlock x={4545} width={175} top={850} cover="#1F6B8A" />

      <BookSpine
        x={4735}
        width={88}
        top={700}
        fill="#336791"
        accent="#FFFFFF"
        label="SQL"
        fontFamily="'Lucida Console', Monaco, monospace"
        fontSize={50}
        fontWeight="400"
        letterSpacing="6"
      />

      <BookSpine
        x={4835}
        width={100}
        top={740}
        fill="#E10098"
        accent="#FFFFFF"
        label="GraphQL"
        fontFamily="'Gill Sans', 'Trebuchet MS', sans-serif"
        fontSize={42}
        fontWeight="700"
        letterSpacing="1"
      />

      <BookSpine
        x={4948}
        width={96}
        top={710}
        fill="#777BB4"
        accent="#FFFFFF"
        label="PHP"
        fontFamily="'Arial Black', Gadget, sans-serif"
        fontSize={52}
        fontWeight="900"
        letterSpacing="2"
      />

      <BookSpine
        x={5056}
        width={92}
        top={750}
        fill="#20232A"
        accent="#61DAFB"
        label="React"
        fontFamily="Verdana, Geneva, sans-serif"
        fontSize={46}
        fontWeight="700"
        fontStyle="italic"
        letterSpacing="1"
      />

      <BookSpine
        x={5160}
        width={108}
        top={680}
        fill="#0F766E"
        accent="#99F6E4"
        label="Deep Learning"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize={44}
        fontWeight="700"
        letterSpacing="0"
      />
    </g>
  );
}

export default Books;
