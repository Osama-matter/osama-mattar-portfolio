import React, { useId } from "react";

const SIZE_MAP = {
  xs: 24,
  sm: 36,
  md: 48,
  lg: 96,
  xl: 128,
};

const Logo = ({
  variant = "full",
  size = 48,
  animate = "none",
  alt = "Osama Mattar logo",
  className = "",
}) => {
  const uid = useId().replace(/:/g, "");
  const resolvedSize = typeof size === "number" ? size : SIZE_MAP[size] ?? 48;
  const useSimplified = variant === "favicon" || resolvedSize < 48;
  const isDecorative = alt === "";

  const topId = `logo-t-${uid}`;
  const leftId = `logo-l-${uid}`;
  const rightId = `logo-r-${uid}`;

  const isOutline = variant === "outline";
  const isMonoWhite = variant === "mono-white";
  const isMonoOrange = variant === "mono-orange";
  const isMono = isMonoWhite || isMonoOrange;

  const monoColor = isMonoWhite ? "#F5F5F5" : "#f97316";
  const monoCutout = "#0d0d0f";

  const topFill = isOutline
    ? "none"
    : isMono
    ? monoColor
    : `url(#${topId})`;
  const leftFill = isOutline
    ? "none"
    : isMono
    ? monoColor
    : `url(#${leftId})`;
  const rightFill = isOutline
    ? "none"
    : isMono
    ? monoColor
    : `url(#${rightId})`;

  const outlineStroke = "#f97316";
  const outlineProps = isOutline
    ? {
        stroke: outlineStroke,
        strokeWidth: 4,
        strokeLinejoin: "round",
        strokeLinecap: "round",
      }
    : {};

  const animRootClass = animate === "float" ? "logo-float" : "";
  const animTopClass = animate === "assemble" ? "logo-face-top" : "";
  const animLeftClass = animate === "assemble" ? "logo-face-left" : "";
  const animRightClass = animate === "assemble" ? "logo-face-right" : "";

  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      viewBox='0 0 512 512'
      width={resolvedSize}
      height={resolvedSize}
      role={isDecorative ? undefined : "img"}
      aria-label={isDecorative ? undefined : alt}
      aria-hidden={isDecorative ? true : undefined}
      className={`shrink-0 ${animRootClass} ${className}`.trim()}
    >
      {!isOutline && !isMono && (
        <defs>
          <linearGradient id={topId} x1='0' y1='0' x2='0' y2='1'>
            <stop offset='0' stopColor='#ffa64d' />
            <stop offset='1' stopColor='#f97316' />
          </linearGradient>
          <linearGradient id={leftId} x1='0' y1='0' x2='0' y2='1'>
            <stop offset='0' stopColor='#e8620f' />
            <stop offset='1' stopColor='#a93c05' />
          </linearGradient>
          <linearGradient id={rightId} x1='0' y1='0' x2='0' y2='1'>
            <stop offset='0' stopColor='#ff8a2a' />
            <stop offset='1' stopColor='#d9520a' />
          </linearGradient>
        </defs>
      )}

      {/* Isometric cube base faces */}
      <g>
        <polygon
          points='60,143 256,30 452,143 256,256'
          fill={isOutline ? "none" : isMono ? monoCutout : "#2a150a"}
          stroke={isOutline ? outlineStroke : isMono ? monoColor : "#2a150a"}
          strokeWidth={isOutline ? 6 : isMono ? 6 : 10}
          strokeLinejoin='round'
          className={animTopClass}
        />
        <polygon
          points='60,143 256,256 256,482 60,369'
          fill={isOutline ? "none" : isMono ? monoCutout : "#1d0f08"}
          stroke={isOutline ? outlineStroke : isMono ? monoColor : "#1d0f08"}
          strokeWidth={isOutline ? 6 : isMono ? 6 : 10}
          strokeLinejoin='round'
          className={animLeftClass}
        />
        <polygon
          points='256,256 452,143 452,369 256,482'
          fill={isOutline ? "none" : isMono ? monoCutout : "#25130a"}
          stroke={isOutline ? outlineStroke : isMono ? monoColor : "#25130a"}
          strokeWidth={isOutline ? 6 : isMono ? 6 : 10}
          strokeLinejoin='round'
          className={animRightClass}
        />
      </g>

      {/* Top face: O / C geometric block */}
      <g
        transform='matrix(1.9600 -1.1300 1.9600 1.1300 60.0000 143.0000)'
        className={animTopClass}
      >
        {!isOutline && !isMono && (
          <>
            <rect x='12' y='12' width='76' height='76' fill='#1b0f09' />
            <rect x='48' y='40' width='30' height='30' fill='#8a3304' />
            <path
              d='M8 8H92V30H30V70H92V92H8Z'
              transform='translate(4 4)'
              fill='#8a3304'
            />
          </>
        )}
        <path
          d='M8 8H92V30H30V70H92V92H8Z'
          fill={topFill}
          {...(isOutline ? { stroke: outlineStroke, strokeWidth: 3.5, strokeLinejoin: "round" } : {})}
        />
      </g>

      {/* Left face: Server rack blades (2 simplified for <48px, 3 full for >=48px) */}
      <g
        transform='matrix(1.9600 1.1300 0.0000 2.2600 60.0000 143.0000)'
        className={animLeftClass}
      >
        {useSimplified ? (
          <>
            <rect
              x='8'
              y='10'
              width='84'
              height='34'
              rx='5'
              fill={leftFill}
              {...outlineProps}
            />
            <rect
              x='8'
              y='56'
              width='84'
              height='34'
              rx='5'
              fill={leftFill}
              {...outlineProps}
            />
          </>
        ) : (
          <>
            {/* Blade 1 */}
            {!isOutline && !isMono && (
              <rect x='7' y='11' width='86' height='24' rx='3' fill='#7a2a02' />
            )}
            <rect
              x='7'
              y='7'
              width='86'
              height='24'
              rx='3'
              fill={leftFill}
              {...outlineProps}
            />
            <rect
              x='17'
              y='15'
              width='10'
              height='8'
              rx='2'
              fill={isOutline ? "none" : isMono ? monoCutout : "#1a0d06"}
              {...(isOutline ? { stroke: outlineStroke, strokeWidth: 2 } : {})}
            />
            <rect
              x='33'
              y='15'
              width='10'
              height='8'
              rx='2'
              fill={isOutline ? "none" : isMono ? monoCutout : "#1a0d06"}
              {...(isOutline ? { stroke: outlineStroke, strokeWidth: 2 } : {})}
            />
            <rect
              x='54'
              y='17'
              width='30'
              height='4'
              rx='2'
              fill={isOutline ? "none" : isMono ? monoCutout : "#1a0d06"}
              {...(isOutline ? { stroke: outlineStroke, strokeWidth: 2 } : {})}
            />

            {/* Blade 2 */}
            {!isOutline && !isMono && (
              <rect x='7' y='42' width='86' height='24' rx='3' fill='#7a2a02' />
            )}
            <rect
              x='7'
              y='38'
              width='86'
              height='24'
              rx='3'
              fill={leftFill}
              {...outlineProps}
            />
            <rect
              x='17'
              y='46'
              width='10'
              height='8'
              rx='2'
              fill={isOutline ? "none" : isMono ? monoCutout : "#1a0d06"}
              {...(isOutline ? { stroke: outlineStroke, strokeWidth: 2 } : {})}
            />
            <rect
              x='33'
              y='46'
              width='10'
              height='8'
              rx='2'
              fill={isOutline ? "none" : isMono ? monoCutout : "#1a0d06"}
              {...(isOutline ? { stroke: outlineStroke, strokeWidth: 2 } : {})}
            />
            <rect
              x='54'
              y='48'
              width='30'
              height='4'
              rx='2'
              fill={isOutline ? "none" : isMono ? monoCutout : "#1a0d06"}
              {...(isOutline ? { stroke: outlineStroke, strokeWidth: 2 } : {})}
            />

            {/* Blade 3 */}
            {!isOutline && !isMono && (
              <rect x='7' y='73' width='86' height='24' rx='3' fill='#7a2a02' />
            )}
            <rect
              x='7'
              y='69'
              width='86'
              height='24'
              rx='3'
              fill={leftFill}
              {...outlineProps}
            />
            <rect
              x='17'
              y='77'
              width='10'
              height='8'
              rx='2'
              fill={isOutline ? "none" : isMono ? monoCutout : "#1a0d06"}
              {...(isOutline ? { stroke: outlineStroke, strokeWidth: 2 } : {})}
            />
            <rect
              x='33'
              y='77'
              width='10'
              height='8'
              rx='2'
              fill={isOutline ? "none" : isMono ? monoCutout : "#1a0d06"}
              {...(isOutline ? { stroke: outlineStroke, strokeWidth: 2 } : {})}
            />
            <rect
              x='54'
              y='79'
              width='30'
              height='4'
              rx='2'
              fill={isOutline ? "none" : isMono ? monoCutout : "#1a0d06"}
              {...(isOutline ? { stroke: outlineStroke, strokeWidth: 2 } : {})}
            />
          </>
        )}
      </g>

      {/* Right face: M */}
      <g
        transform='matrix(1.9600 -1.1300 0.0000 2.2600 256.0000 256.0000)'
        className={animRightClass}
      >
        {!isOutline && !isMono && (
          <path
            d='M9 91V9H30L50 43 70 9H91V91H73V42L50 77 27 42V91Z'
            transform='translate(-4 3)'
            fill='#6e2500'
          />
        )}
        <path
          d='M9 91V9H30L50 43 70 9H91V91H73V42L50 77 27 42V91Z'
          fill={rightFill}
          {...(isOutline ? { stroke: outlineStroke, strokeWidth: 3.5, strokeLinejoin: "round" } : {})}
        />
      </g>
    </svg>
  );
};

export default Logo;
