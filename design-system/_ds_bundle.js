/* @ds-bundle: {"format":4,"namespace":"XimenaMirandaPortfolioDesignSystem_82e726","components":[{"name":"ArrowSolid","sourcePath":"components/Arrow.jsx"},{"name":"ArrowDashed","sourcePath":"components/Arrow.jsx"},{"name":"ProjectCard","sourcePath":"components/cards/ProjectCard.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"IconBadge","sourcePath":"components/core/IconBadge.jsx"},{"name":"DataTable","sourcePath":"components/data/DataTable.jsx"},{"name":"SummaryTable","sourcePath":"components/data/SummaryTable.jsx"},{"name":"WaveField","sourcePath":"components/motion/WaveField.jsx"},{"name":"NavLink","sourcePath":"components/navigation/NavLink.jsx"},{"name":"Stepper","sourcePath":"components/navigation/Stepper.jsx"},{"name":"NdaGate","sourcePath":"components/security/NdaGate.jsx"}],"sourceHashes":{"components/Arrow.jsx":"41750a59bafe","components/cards/ProjectCard.jsx":"9ed4d0996da9","components/core/Button.jsx":"f79204eaabda","components/core/IconBadge.jsx":"2f3f8790fb71","components/data/DataTable.jsx":"dbb2216c2404","components/data/SummaryTable.jsx":"9f2fa02cb852","components/motion/WaveField.jsx":"0bb3a3e101a1","components/navigation/NavLink.jsx":"26b45ebbecf3","components/navigation/Stepper.jsx":"a6d405cd490e","components/security/NdaGate.jsx":"f0c7ea10604c"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.XimenaMirandaPortfolioDesignSystem_82e726 = window.XimenaMirandaPortfolioDesignSystem_82e726 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/Arrow.jsx
try { (() => {
// Solid and dashed arrows with square corners ending in diamond
const ArrowSolid = ({
  x1,
  y1,
  x2,
  y2,
  size = 12
}) => /*#__PURE__*/React.createElement("svg", {
  viewBox: `0 0 ${x2} ${y2}`,
  style: {
    width: '100%',
    height: 'auto',
    overflow: 'visible'
  }
}, /*#__PURE__*/React.createElement("line", {
  x1: x1,
  y1: y1,
  x2: x2 - size / 2,
  y2: y2 - size / 2,
  stroke: "currentColor",
  strokeWidth: "2"
}), /*#__PURE__*/React.createElement("polygon", {
  points: `${x2},${y2} ${x2 - size / 2},${y2 - size / 4} ${x2 - size},${y2 - size / 2} ${x2 - size / 2},${y2 - size * 0.75}`,
  fill: "currentColor"
}));
const ArrowDashed = ({
  x1,
  y1,
  x2,
  y2,
  size = 12
}) => /*#__PURE__*/React.createElement("svg", {
  viewBox: `0 0 ${x2} ${y2}`,
  style: {
    width: '100%',
    height: 'auto',
    overflow: 'visible'
  }
}, /*#__PURE__*/React.createElement("line", {
  x1: x1,
  y1: y1,
  x2: x2 - size / 2,
  y2: y2 - size / 2,
  stroke: "currentColor",
  strokeWidth: "2",
  strokeDasharray: "4,4"
}), /*#__PURE__*/React.createElement("polygon", {
  points: `${x2},${y2} ${x2 - size / 2},${y2 - size / 4} ${x2 - size},${y2 - size / 2} ${x2 - size / 2},${y2 - size * 0.75}`,
  fill: "currentColor"
}));
Object.assign(__ds_scope, { ArrowSolid, ArrowDashed });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/Arrow.jsx", error: String((e && e.message) || e) }); }

// components/cards/ProjectCard.jsx
try { (() => {
function ProjectCard({
  title,
  subtitle,
  tags = [],
  imageBackground = 'repeating-linear-gradient(135deg, rgba(63,238,176,0.35) 0 2px, #eafcf5 2px 14px)',
  imagePlaceholder = 'project image'
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      border: '1px solid var(--color-border-subtle)',
      clipPath: 'polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px)',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      fontFamily: 'var(--font-sans)',
      maxWidth: 320
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: 160,
      background: imageBackground,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: '0.06em',
      textTransform: 'uppercase',
      color: 'rgba(16,16,16,0.45)',
      fontFamily: 'monospace'
    }
  }, imagePlaceholder)), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 20,
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 19,
      fontWeight: 800,
      margin: 0,
      letterSpacing: '-0.01em'
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      color: 'var(--color-text-muted)',
      lineHeight: 1.5
    }
  }, subtitle), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 6,
      marginTop: 'auto',
      paddingTop: 10
    }
  }, tags.map(tag => /*#__PURE__*/React.createElement("div", {
    key: tag,
    style: {
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: '0.04em',
      textTransform: 'uppercase',
      background: 'var(--gray-100)',
      color: 'var(--dark-accent)',
      padding: '5px 10px',
      borderRadius: 2
    }
  }, tag)))));
}
Object.assign(__ds_scope, { ProjectCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cards/ProjectCard.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function chamfer(grow, cut) {
  const g = grow,
    c = cut;
  return `polygon(${c - g}px ${-g}px, calc(100% - ${c - g}px) ${-g}px, calc(100% + ${g}px) ${c - g}px, calc(100% + ${g}px) calc(100% - ${c - g}px), calc(100% - ${c - g}px) calc(100% + ${g}px), ${c - g}px calc(100% + ${g}px), ${-g}px calc(100% - ${c - g}px), ${-g}px ${c - g}px)`;
}
const VARIANTS = {
  primary: {
    background: 'var(--yellow)',
    color: 'var(--dark-text)',
    borderColor: 'var(--yellow)'
  },
  accent: {
    background: 'var(--mint)',
    color: 'var(--ink)',
    borderColor: 'var(--mint)'
  },
  secondary: {
    background: 'transparent',
    color: 'var(--ink)',
    borderColor: 'var(--ink)'
  }
};
const HOVER_PATTERNS = {
  primary: 'repeating-linear-gradient(45deg,var(--yellow) 0,var(--yellow) 1px,var(--white) 1px,var(--white) 8px)',
  accent: 'repeating-linear-gradient(45deg,var(--mint) 0,var(--mint) 1px,var(--white) 1px,var(--white) 8px)',
  secondary: 'repeating-linear-gradient(45deg,var(--ink) 0,var(--ink) 1px,var(--white) 1px,var(--white) 8px)'
};
function Button({
  variant = 'primary',
  children,
  onClick,
  disabled = false
}) {
  const v = VARIANTS[variant] || VARIANTS.primary;
  const [isHovered, setIsHovered] = React.useState(false);
  const [isFocused, setIsFocused] = React.useState(false);
  const pattern = HOVER_PATTERNS[variant] || HOVER_PATTERNS.primary;
  const borderWidth = variant === 'secondary' ? 2 : 2;
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    disabled: disabled,
    onMouseEnter: () => setIsHovered(true),
    onMouseLeave: () => setIsHovered(false),
    onFocus: () => setIsFocused(true),
    onBlur: () => setIsFocused(false),
    style: {
      background: isHovered ? pattern : v.background,
      color: v.color,
      border: isHovered ? `${borderWidth}px solid ${v.borderColor}` : variant === 'secondary' ? `2px solid ${v.borderColor}` : 'none',
      outline: 'none',
      boxShadow: isFocused ? `0 0 0 1px var(--mint)` : 'none',
      clipPath: isFocused ? chamfer(1, 2) : chamfer(0, 2),
      fontFamily: 'var(--font-sans)',
      fontSize: 15,
      fontWeight: 700,
      padding: variant === 'secondary' ? '12px 26px' : '14px 28px',
      cursor: disabled ? 'not-allowed' : 'pointer',
      minHeight: 44,
      opacity: disabled ? 0.5 : 1
    }
  }, children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/IconBadge.jsx
try { (() => {
function IconBadge({
  icon,
  label,
  background = 'mint',
  size = 64
}) {
  const bg = background === 'yellow' ? 'var(--yellow)' : 'var(--mint)';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 10,
      width: size + 24,
      fontFamily: 'var(--font-sans)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: size,
      height: size,
      borderRadius: '50%',
      background: bg,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: icon,
    alt: "",
    style: {
      width: size * 0.44,
      height: size * 0.44
    }
  })), label && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      fontWeight: 600,
      color: 'var(--color-text-muted)',
      textAlign: 'center'
    }
  }, label));
}
Object.assign(__ds_scope, { IconBadge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconBadge.jsx", error: String((e && e.message) || e) }); }

// components/data/DataTable.jsx
try { (() => {
function DataTable({
  headers,
  rows
}) {
  return /*#__PURE__*/React.createElement("table", {
    style: {
      width: '100%',
      borderCollapse: 'collapse',
      fontSize: 14,
      fontFamily: 'var(--font-sans)'
    }
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, headers.map(h => /*#__PURE__*/React.createElement("th", {
    key: h,
    scope: "col",
    style: {
      textAlign: 'left',
      padding: '10px 12px',
      background: 'var(--dark-accent)',
      color: 'var(--white)',
      fontWeight: 700,
      fontSize: 12,
      letterSpacing: '0.04em',
      textTransform: 'uppercase'
    }
  }, h)))), /*#__PURE__*/React.createElement("tbody", null, rows.map((row, i) => /*#__PURE__*/React.createElement("tr", {
    key: i,
    style: {
      borderBottom: '1px solid var(--gray-100)'
    }
  }, row.map((cell, j) => /*#__PURE__*/React.createElement("td", {
    key: j,
    style: {
      padding: 12,
      fontWeight: j === row.length - 1 ? 600 : 400,
      color: j === 0 ? 'var(--color-text)' : 'var(--color-text-muted)'
    }
  }, cell))))));
}
Object.assign(__ds_scope, { DataTable });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/DataTable.jsx", error: String((e && e.message) || e) }); }

// components/data/SummaryTable.jsx
try { (() => {
function SummaryTable({
  rows
}) {
  return /*#__PURE__*/React.createElement("table", {
    style: {
      width: '100%',
      borderCollapse: 'separate',
      borderSpacing: '0 2px',
      fontSize: 16,
      fontFamily: 'var(--font-sans)'
    }
  }, /*#__PURE__*/React.createElement("tbody", null, rows.map(row => /*#__PURE__*/React.createElement("tr", {
    key: row.key,
    style: {
      background: 'var(--yellow)'
    }
  }, /*#__PURE__*/React.createElement("th", {
    scope: "row",
    style: {
      textAlign: 'left',
      fontWeight: 600,
      color: 'var(--ink)',
      padding: '20px 28px',
      width: '26%',
      verticalAlign: 'top'
    }
  }, row.key), /*#__PURE__*/React.createElement("td", {
    style: {
      textAlign: 'left',
      fontWeight: 400,
      color: 'var(--ink)',
      padding: '20px 28px',
      lineHeight: 1.5
    }
  }, row.value)))));
}
Object.assign(__ds_scope, { SummaryTable });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/SummaryTable.jsx", error: String((e && e.message) || e) }); }

// components/motion/WaveField.jsx
try { (() => {
const {
  useEffect,
  useRef
} = React;
/**
 * Animated canvas background: dense, twisted dune-like contour lines with slow ambient
 * drift ("hair underwater") and spring-damped attraction toward the cursor.
 */
function WaveField({
  strandCount = 40,
  cols = 60,
  style
}) {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mouse = {
      x: -9999,
      y: -9999
    };
    let raf = null;
    let t = 0;
    let w = 0,
      h = 0,
      dpr = 1;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = window.devicePixelRatio || 1;
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const onMove = e => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };
    const onResize = () => resize();
    window.addEventListener('resize', onResize);
    canvas.addEventListener('mousemove', onMove);
    canvas.addEventListener('mouseleave', onLeave);
    const COLS = cols;
    const springX = Array.from({
      length: strandCount
    }, () => new Float32Array(COLS));
    const springY = Array.from({
      length: strandCount
    }, () => new Float32Array(COLS));
    const velX = Array.from({
      length: strandCount
    }, () => new Float32Array(COLS));
    const velY = Array.from({
      length: strandCount
    }, () => new Float32Array(COLS));
    const duneShape = x => Math.sin(x * Math.PI * 1.7 + t * 0.05) * 0.5 + Math.sin(x * Math.PI * 0.8 - t * 0.035) * 0.35;
    const fold = (u, v) => duneShape(u - v * 0.85);
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const hasCursor = mouse.x > -1000;
      const sigma = Math.max(160, Math.min(w, h) * 0.4);
      const maxPull = Math.min(w, h) * 0.16;
      const springK = 0.008;
      const damping = 0.945;
      const drift = Math.sin(t * 0.05) * 16;
      for (let i = 0; i < strandCount; i++) {
        const v = i / (strandCount - 1 || 1);
        let prevX = 0,
          prevY = 0,
          prevDepth = 0;
        for (let j = 0; j < COLS; j++) {
          const u = j / (COLS - 1);
          const depth = fold(u, v);
          const baseX = u * w + drift * u;
          const baseY = v * h + depth * h * 0.32;
          const freedom = 0.25 + 0.75 * u;
          let tx = 0,
            ty = 0;
          if (hasCursor) {
            const dx = mouse.x - baseX,
              dy = mouse.y - baseY;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const falloff = Math.exp(-(dist * dist) / (2 * sigma * sigma));
            const mag = Math.min(1, falloff) * maxPull * freedom;
            const len = dist || 1;
            tx = dx / len * mag;
            ty = dy / len * mag;
          }
          velX[i][j] += (tx - springX[i][j]) * springK;
          velY[i][j] += (ty - springY[i][j]) * springK;
          velX[i][j] *= damping;
          velY[i][j] *= damping;
          springX[i][j] += velX[i][j];
          springY[i][j] += velY[i][j];
          const x = baseX + springX[i][j];
          const y = baseY + springY[i][j];
          const localDepth = depth + Math.min(1, Math.abs(velX[i][j] + velY[i][j]) * 0.15);
          if (j > 0) {
            const dNorm = (prevDepth + localDepth) / 2 * 0.5 + 0.5;
            ctx.beginPath();
            ctx.strokeStyle = 'rgba(255,255,255,' + (0.05 + dNorm * 0.18).toFixed(3) + ')';
            ctx.lineWidth = 0.6 + dNorm * 1.1;
            ctx.moveTo(prevX, prevY);
            ctx.lineTo(x, y);
            ctx.stroke();
          }
          prevX = x;
          prevY = y;
          prevDepth = localDepth;
        }
      }
    };
    const loop = () => {
      t += 0.016;
      draw();
      raf = requestAnimationFrame(loop);
    };
    if (reduced) draw();else raf = requestAnimationFrame(loop);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      canvas.removeEventListener('mousemove', onMove);
      canvas.removeEventListener('mouseleave', onLeave);
    };
  }, [strandCount, cols]);
  return /*#__PURE__*/React.createElement("canvas", {
    ref: canvasRef,
    style: {
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      ...style
    }
  });
}
Object.assign(__ds_scope, { WaveField });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/motion/WaveField.jsx", error: String((e && e.message) || e) }); }

// components/navigation/NavLink.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const NavLink = ({
  href,
  children,
  ...props
}) => /*#__PURE__*/React.createElement("a", _extends({
  href: href,
  style: {
    color: 'var(--color-text)',
    textDecoration: 'none',
    fontSize: 'var(--font-size-body)',
    fontWeight: 'var(--weight-body)',
    transition: 'color 200ms ease',
    position: 'relative',
    display: 'inline-block',
    ...props.style
  }
}, props), children);
Object.assign(__ds_scope, { NavLink });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/NavLink.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Stepper.jsx
try { (() => {
function Stepper({
  steps,
  activeIndex = 0,
  onChange
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      border: '1px solid var(--color-border-subtle)',
      clipPath: 'polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px)',
      overflow: 'hidden',
      fontFamily: 'var(--font-sans)'
    }
  }, steps.map((label, i) => {
    const active = i === activeIndex;
    return /*#__PURE__*/React.createElement("button", {
      key: label,
      onClick: () => onChange && onChange(i),
      "aria-current": active,
      style: {
        flex: 1,
        border: 'none',
        borderRight: i < steps.length - 1 ? '1px solid var(--color-border-subtle)' : 'none',
        background: active ? 'var(--mint)' : 'var(--white)',
        color: active ? '#000000' : 'var(--ink)',
        padding: '16px 12px',
        cursor: 'pointer',
        textAlign: 'left',
        minHeight: 44
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        fontWeight: 800,
        opacity: 0.6
      }
    }, String(i + 1).padStart(2, '0')), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13,
        fontWeight: 700,
        marginTop: 2
      }
    }, label));
  }));
}
Object.assign(__ds_scope, { Stepper });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Stepper.jsx", error: String((e && e.message) || e) }); }

// components/security/NdaGate.jsx
try { (() => {
const {
  useState
} = React;
function NdaGate({
  title = 'Gated content',
  description,
  password,
  onUnlock
}) {
  const [value, setValue] = useState('');
  const [error, setError] = useState(false);
  const submit = () => {
    if (password && value === password) {
      setError(false);
      onUnlock && onUnlock();
    } else {
      setError(true);
    }
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 420,
      border: '1px solid var(--gray-200)',
      clipPath: 'polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px)',
      padding: 32,
      textAlign: 'center',
      fontFamily: 'var(--font-sans)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 800,
      letterSpacing: '0.08em',
      textTransform: 'uppercase',
      color: 'var(--dark-accent)',
      marginBottom: 10
    }
  }, title), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 14,
      color: 'var(--gray-500)',
      lineHeight: 1.5,
      margin: '0 0 20px'
    }
  }, description), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "password",
    placeholder: "Password",
    value: value,
    onChange: e => setValue(e.target.value),
    style: {
      flex: 1,
      border: error ? '1px solid #c0392b' : '1px solid #ccc',
      clipPath: 'polygon(2px 0, calc(100% - 2px) 0, 100% 2px, 100% calc(100% - 2px), calc(100% - 2px) 100%, 2px 100%, 0 calc(100% - 2px), 0 2px)',
      padding: 12,
      fontSize: 14,
      minHeight: 44
    }
  }), /*#__PURE__*/React.createElement("button", {
    onClick: submit,
    style: {
      background: 'var(--ink)',
      color: 'var(--white)',
      border: 'none',
      fontWeight: 700,
      padding: '0 20px',
      clipPath: 'polygon(2px 0, calc(100% - 2px) 0, 100% 2px, 100% calc(100% - 2px), calc(100% - 2px) 100%, 2px 100%, 0 calc(100% - 2px), 0 2px)',
      cursor: 'pointer',
      minHeight: 44
    }
  }, "Unlock")));
}
Object.assign(__ds_scope, { NdaGate });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/security/NdaGate.jsx", error: String((e && e.message) || e) }); }

__ds_ns.ArrowSolid = __ds_scope.ArrowSolid;

__ds_ns.ArrowDashed = __ds_scope.ArrowDashed;

__ds_ns.ProjectCard = __ds_scope.ProjectCard;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.IconBadge = __ds_scope.IconBadge;

__ds_ns.DataTable = __ds_scope.DataTable;

__ds_ns.SummaryTable = __ds_scope.SummaryTable;

__ds_ns.WaveField = __ds_scope.WaveField;

__ds_ns.NavLink = __ds_scope.NavLink;

__ds_ns.Stepper = __ds_scope.Stepper;

__ds_ns.NdaGate = __ds_scope.NdaGate;

})();
