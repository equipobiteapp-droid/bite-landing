/* @ds-bundle: {"format":3,"namespace":"BiteAppDesignSystem_e023b0","components":[{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"Eyebrow","sourcePath":"components/core/Eyebrow.jsx"},{"name":"Stamp","sourcePath":"components/core/Stamp.jsx"},{"name":"RatingStars","sourcePath":"components/feedback/RatingStars.jsx"},{"name":"Toast","sourcePath":"components/feedback/Toast.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Toggle","sourcePath":"components/forms/Toggle.jsx"}],"sourceHashes":{"components/core/Badge.jsx":"1563302581f0","components/core/Button.jsx":"c796a3d98722","components/core/Card.jsx":"5297dac3c424","components/core/Eyebrow.jsx":"d6753f48408c","components/core/Stamp.jsx":"6644291b46e7","components/feedback/RatingStars.jsx":"dc4d3f4fb0f5","components/feedback/Toast.jsx":"943530201fef","components/forms/Input.jsx":"28ec16b2a3c8","components/forms/Select.jsx":"1e7f6560d33b","components/forms/Toggle.jsx":"344ed6e9e3d7","ui_kits/bite-app/app.jsx":"f99456a61ae7","ui_kits/bite-app/login.jsx":"8721cd64479c","ui_kits/bite-app/nav.jsx":"29cef90181fe","ui_kits/bite-app/screens.jsx":"0c00e5ef11a3"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.BiteAppDesignSystem_e023b0 = window.BiteAppDesignSystem_e023b0 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Bite App — Badge
 * Solid status chip for operational state (order status, counts, labels).
 * Square-ish by default; set pill for capsule. This is the "serious business"
 * interior voice — flat, legible, no swagger.
 */
function Badge({
  children,
  tone = 'neutral',
  // neutral | red | yellow | blue | success | ink
  pill = false,
  dot = false,
  style = {},
  ...rest
}) {
  const tones = {
    neutral: {
      bg: 'var(--ink-100)',
      fg: 'var(--ink-800)'
    },
    red: {
      bg: 'var(--red)',
      fg: 'var(--paper)'
    },
    yellow: {
      bg: 'var(--yellow)',
      fg: 'var(--ink-900)'
    },
    blue: {
      bg: 'var(--blue)',
      fg: 'var(--paper)'
    },
    success: {
      bg: 'var(--success)',
      fg: 'var(--paper)'
    },
    ink: {
      bg: 'var(--ink-900)',
      fg: 'var(--paper)'
    }
  };
  const t = tones[tone] || tones.neutral;
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '6px',
      fontFamily: 'var(--font-sans)',
      fontWeight: 700,
      fontSize: '12px',
      letterSpacing: '0.02em',
      lineHeight: 1,
      color: t.fg,
      background: t.bg,
      padding: '5px 10px',
      borderRadius: pill ? 'var(--radius-pill)' : 'var(--radius-1)',
      whiteSpace: 'nowrap',
      ...style
    }
  }, rest), dot && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 7,
      height: 7,
      borderRadius: '50%',
      background: 'currentColor',
      opacity: 0.85,
      flex: 'none'
    }
  }), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Bite App — Button
 * Brutalist, square-by-default action. Hover darkens the fill; press shrinks
 * slightly and drops the sticker shadow ("pushed into the page").
 */
function Button({
  children,
  variant = 'primary',
  // primary | accent | ink | ghost | knockout
  size = 'md',
  // sm | md | lg
  sticker = false,
  // hard 4px offset shadow
  full = false,
  disabled = false,
  type = 'button',
  onClick,
  style = {},
  ...rest
}) {
  const [active, setActive] = React.useState(false);
  const [hover, setHover] = React.useState(false);
  const sizes = {
    sm: {
      padding: '8px 14px',
      font: '13px'
    },
    md: {
      padding: '12px 20px',
      font: '15px'
    },
    lg: {
      padding: '16px 28px',
      font: '17px'
    }
  }[size];
  const palettes = {
    primary: {
      bg: 'var(--red)',
      bgH: 'var(--red-dark)',
      fg: 'var(--paper)',
      bd: 'var(--red)'
    },
    accent: {
      bg: 'var(--yellow)',
      bgH: 'var(--yellow-dark)',
      fg: 'var(--ink-900)',
      bd: 'var(--yellow)'
    },
    ink: {
      bg: 'var(--ink-900)',
      bgH: 'var(--ink-700)',
      fg: 'var(--paper)',
      bd: 'var(--ink-900)'
    },
    knockout: {
      bg: 'var(--paper)',
      bgH: 'var(--ink-100)',
      fg: 'var(--ink-900)',
      bd: 'var(--ink-900)'
    },
    ghost: {
      bg: 'transparent',
      bgH: 'rgba(230,48,22,.08)',
      fg: 'var(--red)',
      bd: 'transparent'
    }
  };
  const p = palettes[variant] || palettes.primary;
  const base = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    fontFamily: 'var(--font-sans)',
    fontWeight: 800,
    fontSize: sizes.font,
    letterSpacing: '0.01em',
    textTransform: 'uppercase',
    padding: sizes.padding,
    width: full ? '100%' : 'auto',
    color: p.fg,
    background: hover && !disabled ? p.bgH : p.bg,
    border: `var(--bw) solid ${p.bd}`,
    borderRadius: 'var(--radius-1)',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.45 : 1,
    boxShadow: sticker && !active ? 'var(--shadow-sticker)' : 'none',
    transform: active && !disabled ? 'translate(2px,2px) scale(0.98)' : 'none',
    transition: 'background var(--dur-fast) var(--ease-snap), transform var(--dur-fast) var(--ease-snap), box-shadow var(--dur-fast) var(--ease-snap)',
    WebkitTapHighlightColor: 'transparent',
    userSelect: 'none',
    ...style
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    type: type,
    disabled: disabled,
    onClick: onClick,
    style: base,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setActive(false);
    },
    onMouseDown: () => setActive(true),
    onMouseUp: () => setActive(false)
  }, rest), children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Bite App — Card
 * Two homes: "paper" (white editorial surface, soft shadow, gentle radius —
 * product UI) and "ink" (dark surface — app chrome / marketing). "poster"
 * gives the brutalist hard-border + sticker-shadow block for marketing.
 */
function Card({
  children,
  surface = 'paper',
  // paper | ink | newsprint | poster
  pad = 'md',
  // none | sm | md | lg
  sticker = false,
  as: Tag = 'div',
  style = {},
  ...rest
}) {
  const pads = {
    none: 0,
    sm: 'var(--sp-4)',
    md: 'var(--sp-5)',
    lg: 'var(--sp-7)'
  }[pad];
  const surfaces = {
    paper: {
      background: 'var(--paper)',
      color: 'var(--ink-900)',
      border: '1px solid var(--border-paper)',
      borderRadius: 'var(--radius-2)',
      boxShadow: sticker ? 'var(--shadow-sticker)' : 'var(--shadow-card)'
    },
    newsprint: {
      background: 'var(--newsprint)',
      color: 'var(--newsprint-ink)',
      border: '1px solid rgba(26,23,18,.14)',
      borderRadius: 'var(--radius-2)',
      boxShadow: sticker ? 'var(--shadow-sticker)' : 'none'
    },
    ink: {
      background: 'var(--ink-800)',
      color: 'var(--paper)',
      border: '1px solid var(--ink-700)',
      borderRadius: 'var(--radius-2)',
      boxShadow: 'none'
    },
    poster: {
      background: 'var(--paper)',
      color: 'var(--ink-900)',
      border: 'var(--bw) solid var(--ink-900)',
      borderRadius: 'var(--radius-0)',
      boxShadow: sticker ? 'var(--shadow-sticker)' : 'none'
    }
  };
  return /*#__PURE__*/React.createElement(Tag, _extends({
    style: {
      padding: pads,
      overflow: 'hidden',
      ...surfaces[surface],
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/Eyebrow.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Bite App — Eyebrow
 * The wide-tracked, uppercase chapter label that anchors the top-left of a
 * piece ("06 · COLOR"). Pairs above display headlines.
 */
function Eyebrow({
  children,
  num,
  // optional chapter number, e.g. "06"
  tone = 'red',
  // red | yellow | ink | paper | muted
  style = {},
  ...rest
}) {
  const colors = {
    red: 'var(--red)',
    yellow: 'var(--yellow)',
    ink: 'var(--ink-900)',
    paper: 'var(--paper)',
    muted: 'var(--text-muted)'
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      fontFamily: 'var(--font-sans)',
      fontWeight: 800,
      fontSize: 'var(--fs-eyebrow)',
      textTransform: 'uppercase',
      letterSpacing: 'var(--ls-eyebrow)',
      color: colors[tone] || colors.red,
      display: 'inline-flex',
      gap: '8px',
      alignItems: 'center',
      ...style
    }
  }, rest), num != null && /*#__PURE__*/React.createElement("span", null, num), num != null && /*#__PURE__*/React.createElement("span", {
    style: {
      opacity: 0.5
    }
  }, "\xB7"), /*#__PURE__*/React.createElement("span", null, children));
}
Object.assign(__ds_scope, { Eyebrow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Eyebrow.jsx", error: String((e && e.message) || e) }); }

// components/core/Stamp.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Bite App — Stamp
 * The signature "sello / etiqueta" device from the logo. A dashed-outline
 * capsule, slightly rotated, that reads like an inked rubber stamp / sticker.
 * Use it to flag, certify or punctuate ("DEMO", "NUEVO", "CASO REAL").
 */
function Stamp({
  children,
  tone = 'red',
  // red | yellow | ink | paper
  rotate = -4,
  // degrees of tilt for the stamped feel
  size = 'md',
  // sm | md
  style = {},
  ...rest
}) {
  const tones = {
    red: {
      fg: 'var(--red)',
      bd: 'var(--red)'
    },
    yellow: {
      fg: 'var(--yellow-dark)',
      bd: 'var(--yellow-dark)'
    },
    ink: {
      fg: 'var(--ink-900)',
      bd: 'var(--ink-900)'
    },
    paper: {
      fg: 'var(--paper)',
      bd: 'var(--paper)'
    }
  };
  const t = tones[tone] || tones.red;
  const sz = {
    sm: {
      pad: '4px 10px',
      font: '10px',
      radius: 'var(--radius-pill)'
    },
    md: {
      pad: '7px 16px',
      font: '13px',
      radius: 'var(--radius-pill)'
    }
  }[size];
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '6px',
      fontFamily: 'var(--font-sans)',
      fontWeight: 800,
      fontSize: sz.font,
      textTransform: 'uppercase',
      letterSpacing: '0.12em',
      color: t.fg,
      padding: sz.pad,
      border: `var(--bw-stamp) dashed ${t.bd}`,
      borderRadius: sz.radius,
      transform: `rotate(${rotate}deg)`,
      whiteSpace: 'nowrap',
      background: 'transparent',
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Stamp });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Stamp.jsx", error: String((e && e.message) || e) }); }

// components/feedback/RatingStars.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Bite App — RatingStars
 * The brand's rating motif (★). Defaults to yellow fills on ink. Can read-only
 * display a score or be interactive. The "1-star" alert state turns red — the
 * voice of "tu servicio te cuesta estrellas".
 */
function RatingStars({
  value = 0,
  // 0..max (supports .5)
  max = 5,
  size = 22,
  tone = 'yellow',
  // yellow | red | ink | paper
  interactive = false,
  onChange,
  showValue = false,
  style = {},
  ...rest
}) {
  const [hover, setHover] = React.useState(null);
  const fills = {
    yellow: 'var(--yellow)',
    red: 'var(--red)',
    ink: 'var(--ink-900)',
    paper: 'var(--paper)'
  };
  const fill = fills[tone] || fills.yellow;
  const empty = tone === 'paper' ? 'rgba(255,255,255,.28)' : 'var(--ink-300)';
  const shown = hover != null ? hover : value;
  const Star = ({
    i
  }) => {
    const filled = shown >= i + 1;
    const half = !filled && shown >= i + 0.5;
    return /*#__PURE__*/React.createElement("span", {
      onMouseEnter: interactive ? () => setHover(i + 1) : undefined,
      onMouseLeave: interactive ? () => setHover(null) : undefined,
      onClick: interactive ? () => onChange && onChange(i + 1) : undefined,
      style: {
        position: 'relative',
        fontSize: size,
        lineHeight: 1,
        color: empty,
        cursor: interactive ? 'pointer' : 'default',
        userSelect: 'none'
      }
    }, "\u2605", (filled || half) && /*#__PURE__*/React.createElement("span", {
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        color: fill,
        overflow: 'hidden',
        width: half ? '50%' : '100%'
      }
    }, "\u2605"));
  };
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '3px',
      fontFamily: 'var(--font-sans)',
      ...style
    }
  }, rest), Array.from({
    length: max
  }).map((_, i) => /*#__PURE__*/React.createElement(Star, {
    key: i,
    i: i
  })), showValue && /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: 8,
      fontWeight: 800,
      fontSize: size * 0.7,
      color: fill
    }
  }, Number(value).toFixed(1)));
}
Object.assign(__ds_scope, { RatingStars });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/RatingStars.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Toast.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Bite App — Toast
 * Brutalist inline notice / snackbar. Ink slab with a colored left bar by tone,
 * hard square corners. Use for operational confirmations inside the product.
 */
function Toast({
  children,
  title,
  tone = 'ink',
  // ink | red | yellow | success
  onClose,
  style = {},
  ...rest
}) {
  const bars = {
    ink: 'var(--red)',
    red: 'var(--red)',
    yellow: 'var(--yellow)',
    success: 'var(--success)'
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    role: "status",
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: '12px',
      fontFamily: 'var(--font-sans)',
      background: 'var(--ink-900)',
      color: 'var(--paper)',
      borderRadius: 'var(--radius-1)',
      borderLeft: `4px solid ${bars[tone] || bars.ink}`,
      boxShadow: 'var(--shadow-sticker-sm)',
      padding: '14px 16px',
      minWidth: 280,
      maxWidth: 420,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, title && /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 800,
      fontSize: '14px',
      textTransform: 'uppercase',
      letterSpacing: '0.04em',
      marginBottom: children ? 3 : 0
    }
  }, title), children && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: '13px',
      lineHeight: 1.45,
      color: 'var(--ink-200)'
    }
  }, children)), onClose && /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onClose,
    "aria-label": "Cerrar",
    style: {
      border: 'none',
      background: 'transparent',
      color: 'var(--ink-300)',
      fontSize: '18px',
      lineHeight: 1,
      cursor: 'pointer',
      padding: 0,
      marginTop: -2
    }
  }, "\xD7"));
}
Object.assign(__ds_scope, { Toast });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Toast.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Bite App — Input
 * Clean, legible field for the product interior. Brutalist focus: a 2px ink
 * outline snaps to red on focus. Square-ish corners, no float.
 */
function Input({
  label,
  hint,
  error,
  prefix,
  suffix,
  surface = 'paper',
  // paper | ink
  style = {},
  id,
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const fid = id || React.useId();
  const onInk = surface === 'ink';
  const borderColor = error ? 'var(--red)' : focus ? 'var(--red)' : onInk ? 'var(--ink-600)' : 'var(--ink-200)';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '6px',
      fontFamily: 'var(--font-sans)',
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    htmlFor: fid,
    style: {
      fontSize: '12px',
      fontWeight: 700,
      textTransform: 'uppercase',
      letterSpacing: '0.08em',
      color: onInk ? 'var(--ink-300)' : 'var(--ink-700)'
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      background: onInk ? 'var(--ink-900)' : 'var(--paper)',
      border: `var(--bw) solid ${borderColor}`,
      borderRadius: 'var(--radius-1)',
      padding: '0 12px',
      transition: 'border-color var(--dur-fast) var(--ease-snap)',
      boxShadow: focus ? '0 0 0 3px rgba(230,48,22,.16)' : 'none'
    }
  }, prefix && /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-muted)',
      fontSize: '14px'
    }
  }, prefix), /*#__PURE__*/React.createElement("input", _extends({
    id: fid,
    onFocus: e => {
      setFocus(true);
      rest.onFocus && rest.onFocus(e);
    },
    onBlur: e => {
      setFocus(false);
      rest.onBlur && rest.onBlur(e);
    }
  }, rest, {
    style: {
      flex: 1,
      border: 'none',
      outline: 'none',
      background: 'transparent',
      fontFamily: 'var(--font-sans)',
      fontSize: '15px',
      fontWeight: 500,
      color: onInk ? 'var(--paper)' : 'var(--ink-900)',
      padding: '11px 0'
    }
  })), suffix && /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-muted)',
      fontSize: '14px'
    }
  }, suffix)), (hint || error) && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: '12px',
      color: error ? 'var(--red)' : 'var(--text-muted)'
    }
  }, error || hint));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Bite App — Select
 * Native select styled to match Input. Custom caret, red focus.
 */
function Select({
  label,
  hint,
  error,
  options = [],
  // [{value, label}] or [string]
  surface = 'paper',
  style = {},
  id,
  children,
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const fid = id || React.useId();
  const onInk = surface === 'ink';
  const borderColor = error ? 'var(--red)' : focus ? 'var(--red)' : onInk ? 'var(--ink-600)' : 'var(--ink-200)';
  const norm = options.map(o => typeof o === 'string' ? {
    value: o,
    label: o
  } : o);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '6px',
      fontFamily: 'var(--font-sans)',
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    htmlFor: fid,
    style: {
      fontSize: '12px',
      fontWeight: 700,
      textTransform: 'uppercase',
      letterSpacing: '0.08em',
      color: onInk ? 'var(--ink-300)' : 'var(--ink-700)'
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex'
    }
  }, /*#__PURE__*/React.createElement("select", _extends({
    id: fid,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false)
  }, rest, {
    style: {
      appearance: 'none',
      WebkitAppearance: 'none',
      width: '100%',
      fontFamily: 'var(--font-sans)',
      fontSize: '15px',
      fontWeight: 500,
      color: onInk ? 'var(--paper)' : 'var(--ink-900)',
      background: onInk ? 'var(--ink-900)' : 'var(--paper)',
      border: `var(--bw) solid ${borderColor}`,
      borderRadius: 'var(--radius-1)',
      padding: '12px 38px 12px 12px',
      cursor: 'pointer',
      boxShadow: focus ? '0 0 0 3px rgba(230,48,22,.16)' : 'none',
      transition: 'border-color var(--dur-fast) var(--ease-snap)'
    }
  }), children || norm.map(o => /*#__PURE__*/React.createElement("option", {
    key: o.value,
    value: o.value
  }, o.label))), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      right: 12,
      top: '50%',
      transform: 'translateY(-50%)',
      pointerEvents: 'none',
      color: onInk ? 'var(--ink-300)' : 'var(--ink-700)',
      fontSize: '11px',
      fontWeight: 800
    }
  }, "\u25BE")), (hint || error) && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: '12px',
      color: error ? 'var(--red)' : 'var(--text-muted)'
    }
  }, error || hint));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Toggle.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Bite App — Toggle
 * Hard-edged switch. On = red (or accent). Knob snaps, no bounce drift.
 */
function Toggle({
  checked,
  defaultChecked = false,
  onChange,
  tone = 'red',
  // red | ink | success
  label,
  disabled = false,
  style = {},
  ...rest
}) {
  const isControlled = checked !== undefined;
  const [on, setOn] = React.useState(defaultChecked);
  const value = isControlled ? checked : on;
  const tones = {
    red: 'var(--red)',
    ink: 'var(--ink-900)',
    success: 'var(--success)'
  };
  const toggle = () => {
    if (disabled) return;
    if (!isControlled) setOn(v => !v);
    onChange && onChange(!value);
  };
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '10px',
      fontFamily: 'var(--font-sans)',
      fontSize: '14px',
      fontWeight: 600,
      color: 'var(--ink-900)',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1,
      ...style
    }
  }, /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    role: "switch",
    "aria-checked": value,
    onClick: toggle,
    disabled: disabled,
    style: {
      position: 'relative',
      width: 46,
      height: 26,
      flex: 'none',
      background: value ? tones[tone] || tones.red : 'var(--ink-300)',
      border: 'var(--bw) solid var(--ink-900)',
      borderRadius: 'var(--radius-pill)',
      padding: 0,
      cursor: 'inherit',
      transition: 'background var(--dur-fast) var(--ease-snap)'
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 2,
      left: value ? 22 : 2,
      width: 18,
      height: 18,
      background: 'var(--paper)',
      border: 'var(--bw) solid var(--ink-900)',
      borderRadius: '50%',
      transition: 'left var(--dur-fast) var(--ease-snap)',
      boxSizing: 'border-box'
    }
  })), label && /*#__PURE__*/React.createElement("span", null, label));
}
Object.assign(__ds_scope, { Toggle });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Toggle.jsx", error: String((e && e.message) || e) }); }

// ui_kits/bite-app/app.jsx
try { (() => {
/* Bite App UI kit — app root: screen routing, order drawer, toast */

const TITLES = {
  panel: {
    title: 'Panel',
    subtitle: 'Lunes · 21:40 · servicio en curso'
  },
  mesas: {
    title: 'Mesas',
    subtitle: 'Mapa del local en vivo'
  },
  pedidos: {
    title: 'Pedidos',
    subtitle: 'Comandas hacia cocina'
  },
  menu: {
    title: 'Menú',
    subtitle: 'Carta y disponibilidad'
  },
  resenas: {
    title: 'Reseñas',
    subtitle: 'Lo que dicen tus clientes'
  },
  ajustes: {
    title: 'Ajustes',
    subtitle: 'Local, plan y QR'
  }
};
function Placeholder({
  screen
}) {
  const {
    Stamp
  } = window.BiteAppDesignSystem_e023b0;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 28
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      border: '2px dashed var(--ink-300)',
      borderRadius: 'var(--radius-2)',
      padding: '48px 32px',
      textAlign: 'center',
      color: 'var(--text-muted)',
      fontFamily: 'var(--font-sans)'
    }
  }, /*#__PURE__*/React.createElement(Stamp, {
    tone: "ink",
    rotate: -3
  }, "En construcci\xF3n"), /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: 16,
      fontSize: 14
    }
  }, "La pantalla \xAB", screen, "\xBB es parte del kit pero se dej\xF3 en blanco a prop\xF3sito (no hab\xEDa dise\xF1o de origen que copiar).")));
}
function App() {
  const [authed, setAuthed] = React.useState(false);
  const [screen, setScreen] = React.useState('panel');
  const [openTable, setOpenTable] = React.useState(null);
  const [toast, setToast] = React.useState(null);
  const {
    Toast
  } = window.BiteAppDesignSystem_e023b0;

  // keep lucide icons fresh after every render
  React.useEffect(() => {
    if (window.lucide) window.lucide.createIcons({
      nameAttr: 'data-lucide'
    });
  });
  React.useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(t);
  }, [toast]);
  const sendOrder = table => {
    setOpenTable(null);
    setToast('Mesa ' + (typeof table.id === 'number' ? table.id : table.id) + ' enviada a cocina');
  };
  if (!authed) {
    return /*#__PURE__*/React.createElement("div", {
      className: "kit-frame"
    }, /*#__PURE__*/React.createElement(Login, {
      onLogin: () => setAuthed(true)
    }));
  }
  const t = TITLES[screen];
  let body;
  if (screen === 'panel') body = /*#__PURE__*/React.createElement(Dashboard, {
    onOpenTable: setOpenTable
  });else if (screen === 'mesas') body = /*#__PURE__*/React.createElement(Mesas, {
    onOpenTable: setOpenTable
  });else if (screen === 'pedidos') body = /*#__PURE__*/React.createElement(Pedidos, null);else body = /*#__PURE__*/React.createElement(Placeholder, {
    screen: t.title
  });
  return /*#__PURE__*/React.createElement("div", {
    className: "kit-frame",
    style: {
      display: 'flex'
    }
  }, /*#__PURE__*/React.createElement(Sidebar, {
    screen: screen,
    onNav: s => {
      setScreen(s);
      setOpenTable(null);
    },
    onLogout: () => setAuthed(false)
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0,
      display: 'flex',
      flexDirection: 'column',
      background: 'var(--ink-100)',
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement(Topbar, {
    title: t.title,
    subtitle: t.subtitle
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflow: 'auto'
    }
  }, body), /*#__PURE__*/React.createElement(OrderPanel, {
    table: openTable,
    onClose: () => setOpenTable(null),
    onSend: sendOrder
  }), toast && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      right: 24,
      bottom: 24,
      zIndex: 60
    }
  }, /*#__PURE__*/React.createElement(Toast, {
    tone: "success",
    title: "Pedido enviado",
    onClose: () => setToast(null)
  }, toast))));
}
ReactDOM.createRoot(document.getElementById('root')).render(/*#__PURE__*/React.createElement(App, null));
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/bite-app/app.jsx", error: String((e && e.message) || e) }); }

// ui_kits/bite-app/login.jsx
try { (() => {
/* Bite App UI kit — Login screen (marketing poster + product form) */

function Login({
  onLogin
}) {
  const {
    Button,
    Input,
    Stamp
  } = window.BiteAppDesignSystem_e023b0;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      height: '100%',
      fontFamily: 'var(--font-sans)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      background: 'var(--ink-900)',
      color: 'var(--paper)',
      padding: 48,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      position: 'relative',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-mark-black.png",
    alt: "Bite App",
    style: {
      width: 40,
      height: 40,
      objectFit: 'contain'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 26,
      textTransform: 'uppercase'
    }
  }, "Bite", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--red)'
    }
  }, "App"))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Stamp, {
    tone: "paper",
    rotate: -4,
    style: {
      marginBottom: 22
    }
  }, "El sistema viejo"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-display)',
      textTransform: 'uppercase',
      margin: 0,
      fontSize: 'clamp(40px,5vw,72px)',
      lineHeight: 0.88,
      letterSpacing: '-0.02em'
    }
  }, "El garz\xF3n", /*#__PURE__*/React.createElement("br", null), "nunca fue", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--yellow)'
    }
  }, "el problema.")), /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: 22,
      maxWidth: 380,
      fontSize: 16,
      lineHeight: 1.5,
      color: 'var(--ink-200)'
    }
  }, "El sistema que lo obliga a ser cuello de botella, s\xED. Entra al panel y m\xEDralo en n\xFAmeros.")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'var(--ink-300)'
    }
  }, "Pedidos por QR \xB7 hecho para el rubro en Chile"), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      right: -60,
      bottom: -60,
      width: 280,
      height: 280,
      opacity: 0.08
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-mark.png",
    alt: "",
    style: {
      width: '100%',
      height: '100%'
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 440,
      flex: 'none',
      background: 'var(--paper)',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      padding: 48
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: '0 0 4px',
      fontSize: 26,
      fontWeight: 800,
      color: 'var(--ink-900)'
    }
  }, "Entrar al panel"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '0 0 28px',
      color: 'var(--text-muted)',
      fontSize: 14
    }
  }, "Gestiona tu local en tiempo real."), /*#__PURE__*/React.createElement("form", {
    onSubmit: e => {
      e.preventDefault();
      onLogin();
    },
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 18
    }
  }, /*#__PURE__*/React.createElement(Input, {
    label: "Email",
    type: "email",
    defaultValue: "hola@segreta.cl"
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Contrase\xF1a",
    type: "password",
    defaultValue: "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022"
  }), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    full: true,
    sticker: true,
    type: "submit"
  }, "Entrar"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    style: {
      border: 'none',
      background: 'transparent',
      color: 'var(--red)',
      fontWeight: 700,
      fontSize: 13,
      cursor: 'pointer',
      alignSelf: 'flex-start'
    }
  }, "\xBFOlvidaste la contrase\xF1a?"))));
}
Object.assign(window, {
  Login
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/bite-app/login.jsx", error: String((e && e.message) || e) }); }

// ui_kits/bite-app/nav.jsx
try { (() => {
/* Bite App UI kit — navigation chrome (Icon helper, Sidebar, Topbar) */

// Lucide icon helper. Renders an <i data-lucide> that the lucide UMD upgrades.
function Icon({
  name,
  size = 18,
  color,
  strokeWidth = 2,
  style = {}
}) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (ref.current && window.lucide) {
      ref.current.innerHTML = '';
      const el = document.createElement('i');
      el.setAttribute('data-lucide', name);
      ref.current.appendChild(el);
      window.lucide.createIcons({
        attrs: {
          width: size,
          height: size,
          'stroke-width': strokeWidth
        },
        nameAttr: 'data-lucide'
      });
    }
  }, [name, size, strokeWidth]);
  return /*#__PURE__*/React.createElement("span", {
    ref: ref,
    style: {
      display: 'inline-flex',
      color: color || 'currentColor',
      lineHeight: 0,
      ...style
    }
  });
}
const NAV = [{
  id: 'panel',
  label: 'Panel',
  icon: 'layout-dashboard'
}, {
  id: 'mesas',
  label: 'Mesas',
  icon: 'grid-3x3'
}, {
  id: 'pedidos',
  label: 'Pedidos',
  icon: 'receipt'
}, {
  id: 'menu',
  label: 'Menú',
  icon: 'utensils'
}, {
  id: 'resenas',
  label: 'Reseñas',
  icon: 'star'
}, {
  id: 'ajustes',
  label: 'Ajustes',
  icon: 'settings'
}];
function Sidebar({
  screen,
  onNav,
  onLogout
}) {
  return /*#__PURE__*/React.createElement("aside", {
    style: {
      width: 232,
      flex: 'none',
      background: 'var(--ink-900)',
      color: 'var(--paper)',
      display: 'flex',
      flexDirection: 'column',
      borderRight: '1px solid var(--ink-700)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '20px 20px 16px',
      display: 'flex',
      alignItems: 'center',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-mark-black.png",
    alt: "Bite App",
    style: {
      width: 34,
      height: 34,
      objectFit: 'contain'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 22,
      textTransform: 'uppercase',
      letterSpacing: '-0.01em',
      lineHeight: 1
    }
  }, "Bite", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--red)'
    }
  }, "App"))), /*#__PURE__*/React.createElement("nav", {
    style: {
      padding: '8px 12px',
      display: 'flex',
      flexDirection: 'column',
      gap: 2,
      flex: 1
    }
  }, NAV.map(n => {
    const active = screen === n.id;
    return /*#__PURE__*/React.createElement("button", {
      key: n.id,
      onClick: () => onNav(n.id),
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: '11px 12px',
        borderRadius: 'var(--radius-1)',
        border: 'none',
        cursor: 'pointer',
        textAlign: 'left',
        fontFamily: 'var(--font-sans)',
        fontSize: 14,
        fontWeight: active ? 800 : 600,
        color: active ? 'var(--ink-900)' : 'var(--ink-200)',
        background: active ? 'var(--yellow)' : 'transparent',
        transition: 'background var(--dur-fast) var(--ease-snap)'
      },
      onMouseEnter: e => {
        if (!active) e.currentTarget.style.background = 'var(--ink-700)';
      },
      onMouseLeave: e => {
        if (!active) e.currentTarget.style.background = 'transparent';
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: n.icon,
      size: 18
    }), n.label);
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 14,
      borderTop: '1px solid var(--ink-700)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 34,
      height: 34,
      borderRadius: '50%',
      background: 'var(--red)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontWeight: 800,
      fontSize: 14,
      flex: 'none'
    }
  }, "S"), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, "Bar Segreta"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--ink-300)'
    }
  }, "Plan Pro")), /*#__PURE__*/React.createElement("button", {
    onClick: onLogout,
    title: "Salir",
    style: {
      border: 'none',
      background: 'transparent',
      color: 'var(--ink-300)',
      cursor: 'pointer',
      display: 'flex'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "log-out",
    size: 18
  })))));
}
function Topbar({
  title,
  subtitle
}) {
  const {
    Stamp,
    Badge
  } = window.BiteAppDesignSystem_e023b0;
  return /*#__PURE__*/React.createElement("header", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '18px 28px',
      background: 'var(--paper)',
      borderBottom: '1px solid var(--ink-200)'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-sans)',
      fontSize: 24,
      fontWeight: 800,
      letterSpacing: '-0.01em',
      color: 'var(--ink-900)'
    }
  }, title), subtitle && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: 'var(--text-muted)',
      marginTop: 2
    }
  }, subtitle)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "red",
    dot: true,
    pill: true
  }, "Hora peak"), /*#__PURE__*/React.createElement(Stamp, {
    tone: "ink",
    size: "sm",
    rotate: -3
  }, "Demo")));
}
Object.assign(window, {
  Icon,
  Sidebar,
  Topbar,
  NAV
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/bite-app/nav.jsx", error: String((e && e.message) || e) }); }

// ui_kits/bite-app/screens.jsx
try { (() => {
/* Bite App UI kit — product screens (Dashboard, Mesas, Pedidos) + OrderPanel */

const TABLES = [{
  id: 12,
  seats: 4,
  status: 'ordering',
  total: 14300,
  items: 3,
  mins: 2
}, {
  id: 13,
  seats: 2,
  status: 'kitchen',
  total: 8900,
  items: 2,
  mins: 6
}, {
  id: 14,
  seats: 4,
  status: 'free',
  total: 0,
  items: 0,
  mins: 0
}, {
  id: 15,
  seats: 6,
  status: 'served',
  total: 41200,
  items: 9,
  mins: 18
}, {
  id: 16,
  seats: 2,
  status: 'ordering',
  total: 6200,
  items: 1,
  mins: 1
}, {
  id: 17,
  seats: 4,
  status: 'free',
  total: 0,
  items: 0,
  mins: 0
}, {
  id: 'B1',
  seats: 1,
  status: 'kitchen',
  total: 5400,
  items: 1,
  mins: 4
}, {
  id: 'B2',
  seats: 1,
  status: 'served',
  total: 12700,
  items: 3,
  mins: 22
}];
const STATUS = {
  free: {
    label: 'Libre',
    tone: 'neutral'
  },
  ordering: {
    label: 'Pidiendo',
    tone: 'yellow'
  },
  kitchen: {
    label: 'En cocina',
    tone: 'red'
  },
  served: {
    label: 'Servida',
    tone: 'success'
  }
};
const clp = n => '$' + n.toLocaleString('es-CL');
const ORDER_ITEMS = {
  12: [{
    name: 'Pizza Pepperoni',
    qty: 1,
    price: 9900
  }, {
    name: 'Piscola',
    qty: 2,
    price: 2200
  }],
  16: [{
    name: 'Tabla para picar',
    qty: 1,
    price: 6200
  }],
  13: [{
    name: 'Ramen Tonkotsu',
    qty: 1,
    price: 7400
  }, {
    name: 'Limonada',
    qty: 1,
    price: 1500
  }]
};

/* ---------- KPI ---------- */
function Kpi({
  label,
  value,
  delta,
  deltaTone = 'success',
  accent
}) {
  const {
    Card
  } = window.BiteAppDesignSystem_e023b0;
  return /*#__PURE__*/React.createElement(Card, {
    surface: "paper",
    pad: "md",
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      fontWeight: 800,
      textTransform: 'uppercase',
      letterSpacing: '0.1em',
      color: 'var(--text-muted)'
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 8,
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 38,
      lineHeight: 1,
      color: accent || 'var(--ink-900)'
    }
  }, value)), delta && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8,
      fontSize: 12,
      fontWeight: 700,
      color: deltaTone === 'success' ? 'var(--success)' : 'var(--red)'
    }
  }, delta));
}

/* ---------- Dashboard ---------- */
function Dashboard({
  onOpenTable
}) {
  const {
    Card,
    RatingStars,
    Badge
  } = window.BiteAppDesignSystem_e023b0;
  const live = TABLES.filter(t => t.status !== 'free');
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 28,
      display: 'flex',
      flexDirection: 'column',
      gap: 22
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(Kpi, {
    label: "Ventas hoy",
    value: "$842K",
    delta: "\u25B2 18% vs ayer",
    accent: "var(--ink-900)"
  }), /*#__PURE__*/React.createElement(Kpi, {
    label: "Ticket prom.",
    value: "$14.300",
    delta: "\u25B2 6%"
  }), /*#__PURE__*/React.createElement(Kpi, {
    label: "Rondas / mesa",
    value: "3.4",
    delta: "\u25B2 0.9 ronda",
    accent: "var(--red)"
  }), /*#__PURE__*/React.createElement(Kpi, {
    label: "Rese\xF1a prom.",
    value: "4.6",
    delta: "\u25B2 desde 3.8",
    accent: "var(--yellow-dark)"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1.4fr 1fr',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(Card, {
    surface: "paper",
    pad: "none"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '16px 18px',
      borderBottom: '1px solid var(--ink-200)',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 800,
      fontSize: 15
    }
  }, "Pedidos en vivo"), /*#__PURE__*/React.createElement(Badge, {
    tone: "red",
    dot: true,
    pill: true
  }, live.length, " activas")), /*#__PURE__*/React.createElement("div", null, live.map((t, i) => {
    const s = STATUS[t.status];
    return /*#__PURE__*/React.createElement("button", {
      key: t.id,
      onClick: () => onOpenTable(t),
      style: {
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        gap: 14,
        padding: '13px 18px',
        border: 'none',
        borderBottom: i < live.length - 1 ? '1px solid var(--ink-100)' : 'none',
        background: 'transparent',
        cursor: 'pointer',
        textAlign: 'left',
        fontFamily: 'var(--font-sans)'
      },
      onMouseEnter: e => e.currentTarget.style.background = 'var(--ink-100)',
      onMouseLeave: e => e.currentTarget.style.background = 'transparent'
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: 'var(--font-display)',
        fontSize: 20,
        width: 46,
        color: 'var(--ink-900)'
      }
    }, String(t.id).match(/^\d/) ? t.id : t.id), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontWeight: 700,
        fontSize: 14
      }
    }, typeof t.id === 'number' ? 'Mesa ' + t.id : 'Barra ' + t.id.slice(1)), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12,
        color: 'var(--text-muted)'
      }
    }, t.items, " \xEDtems \xB7 hace ", t.mins, " min")), /*#__PURE__*/React.createElement(Badge, {
      tone: s.tone,
      pill: true
    }, s.label), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: 'var(--font-mono)',
        fontWeight: 600,
        fontSize: 14,
        width: 78,
        textAlign: 'right'
      }
    }, clp(t.total)));
  }))), /*#__PURE__*/React.createElement(Card, {
    surface: "ink",
    pad: "lg",
    style: {
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      fontWeight: 800,
      textTransform: 'uppercase',
      letterSpacing: '0.12em',
      color: 'var(--yellow)'
    }
  }, "Rese\xF1a de hoy"), /*#__PURE__*/React.createElement("div", {
    style: {
      margin: '14px 0 10px'
    }
  }, /*#__PURE__*/React.createElement(RatingStars, {
    value: 5,
    tone: "yellow",
    size: 24
  })), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-tabloid)',
      fontSize: 19,
      lineHeight: 1.25,
      color: 'var(--paper)'
    }
  }, "\"Pedimos solo desde la mesa. No esperamos nada.\"")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 18,
      fontSize: 12,
      color: 'var(--ink-300)'
    }
  }, "\u2014 Cliente \xB7 Google Reviews"))));
}

/* ---------- Mesas (floor map) ---------- */
function Mesas({
  onOpenTable
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 28
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill,minmax(150px,1fr))',
      gap: 16
    }
  }, TABLES.map(t => {
    const s = STATUS[t.status];
    const isFree = t.status === 'free';
    const accent = {
      neutral: 'var(--ink-300)',
      yellow: 'var(--yellow)',
      red: 'var(--red)',
      success: 'var(--success)'
    }[s.tone];
    return /*#__PURE__*/React.createElement("button", {
      key: t.id,
      onClick: () => !isFree && onOpenTable(t),
      style: {
        aspectRatio: '1',
        background: 'var(--paper)',
        cursor: isFree ? 'default' : 'pointer',
        border: 'var(--bw) solid var(--ink-900)',
        borderRadius: 'var(--radius-0)',
        boxShadow: isFree ? 'none' : '4px 4px 0 ' + accent,
        padding: 14,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        textAlign: 'left',
        fontFamily: 'var(--font-sans)',
        opacity: isFree ? 0.55 : 1,
        transition: 'transform var(--dur-fast) var(--ease-snap)'
      },
      onMouseDown: e => {
        if (!isFree) e.currentTarget.style.transform = 'translate(2px,2px)';
      },
      onMouseUp: e => e.currentTarget.style.transform = 'none',
      onMouseLeave: e => e.currentTarget.style.transform = 'none'
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-display)',
        fontSize: 32,
        lineHeight: 1
      }
    }, typeof t.id === 'number' ? t.id : t.id), /*#__PURE__*/React.createElement("span", {
      style: {
        width: 12,
        height: 12,
        borderRadius: '50%',
        background: accent,
        border: '1px solid var(--ink-900)'
      }
    })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12,
        fontWeight: 700,
        color: 'var(--ink-700)'
      }
    }, s.label), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12,
        color: 'var(--text-muted)',
        marginTop: 2
      }
    }, isFree ? t.seats + ' asientos' : clp(t.total))));
  })));
}

/* ---------- Pedidos (kitchen tickets) ---------- */
function Pedidos() {
  const tickets = TABLES.filter(t => t.status === 'kitchen' || t.status === 'ordering');
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 28,
      display: 'flex',
      gap: 16,
      flexWrap: 'wrap'
    }
  }, tickets.map(t => {
    const items = ORDER_ITEMS[t.id] || [{
      name: 'Ítem',
      qty: t.items,
      price: t.total
    }];
    return /*#__PURE__*/React.createElement("div", {
      key: t.id,
      style: {
        width: 260,
        background: 'var(--newsprint)',
        border: 'var(--bw) solid var(--ink-900)',
        boxShadow: 'var(--shadow-sticker)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '12px 14px',
        borderBottom: '2px dashed var(--ink-900)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-display)',
        fontSize: 22
      }
    }, typeof t.id === 'number' ? 'MESA ' + t.id : 'BARRA ' + t.id.slice(1)), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-mono)',
        fontSize: 12
      }
    }, t.mins, "'")), /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '12px 14px',
        fontFamily: 'var(--font-mono)',
        fontSize: 13
      }
    }, items.map((it, i) => /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        display: 'flex',
        justifyContent: 'space-between',
        marginBottom: 6
      }
    }, /*#__PURE__*/React.createElement("span", null, it.qty, "\xD7 ", it.name), /*#__PURE__*/React.createElement("span", null, clp(it.price * it.qty))))));
  }));
}

/* ---------- Order panel (drawer) ---------- */
function OrderPanel({
  table,
  onClose,
  onSend
}) {
  const {
    Button,
    Badge
  } = window.BiteAppDesignSystem_e023b0;
  if (!table) return null;
  const items = ORDER_ITEMS[table.id] || [{
    name: 'Ítem del pedido',
    qty: table.items || 1,
    price: table.total
  }];
  const s = STATUS[table.status];
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClose,
    style: {
      position: 'absolute',
      inset: 0,
      background: 'rgba(11,11,11,.5)',
      display: 'flex',
      justifyContent: 'flex-end',
      zIndex: 40
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: e => e.stopPropagation(),
    style: {
      width: 380,
      background: 'var(--paper)',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      boxShadow: '-12px 0 40px rgba(0,0,0,.25)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '20px 22px',
      borderBottom: '1px solid var(--ink-200)',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 30,
      lineHeight: 1
    }
  }, typeof table.id === 'number' ? 'MESA ' + table.id : 'BARRA ' + table.id.slice(1)), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: s.tone,
    pill: true
  }, s.label))), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    style: {
      border: 'none',
      background: 'transparent',
      fontSize: 24,
      cursor: 'pointer',
      color: 'var(--ink-700)'
    }
  }, "\xD7")), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflow: 'auto',
      padding: '18px 22px'
    }
  }, items.map((it, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      padding: '12px 0',
      borderBottom: '1px solid var(--ink-100)'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 700,
      fontSize: 15
    }
  }, it.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: 'var(--text-muted)'
    }
  }, "Cant. ", it.qty)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontWeight: 600
    }
  }, clp(it.price * it.qty))))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 22,
      borderTop: '1px solid var(--ink-200)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      marginBottom: 16,
      fontSize: 15
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 700
    }
  }, "Total"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 26
    }
  }, clp(table.total))), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    full: true,
    sticker: true,
    onClick: () => onSend(table)
  }, "Enviar a cocina"))));
}
Object.assign(window, {
  Dashboard,
  Mesas,
  Pedidos,
  OrderPanel,
  TABLES,
  STATUS,
  clp
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/bite-app/screens.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Eyebrow = __ds_scope.Eyebrow;

__ds_ns.Stamp = __ds_scope.Stamp;

__ds_ns.RatingStars = __ds_scope.RatingStars;

__ds_ns.Toast = __ds_scope.Toast;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Toggle = __ds_scope.Toggle;

})();
