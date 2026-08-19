// import { useEffect, useState } from 'react';
// import { useNavigate, useSearchParams } from 'react-router-dom';
// import Icon from '../ui/Icon';

// export default function SearchBar({ onSubmitted, autoFocus, className = '' }) {
//   const navigate = useNavigate();
//   const [params] = useSearchParams();
//   const [term, setTerm] = useState(params.get('q') || '');

//   useEffect(() => setTerm(params.get('q') || ''), [params]);

//   const submit = (e) => {
//     e.preventDefault();
//     const q = term.trim();
//     navigate(q ? `/shop?q=${encodeURIComponent(q)}` : '/shop');
//     onSubmitted?.();
//   };

//   return (
//     <form onSubmit={submit} role="search" className={`relative w-full ${className}`}>
//       <Icon name="search" size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-mute" />
//       <input
//         type="search"
//         value={term}
//         autoFocus={autoFocus}
//         onChange={(e) => setTerm(e.target.value)}
//         placeholder="Search products, brands and categories"
//         aria-label="Search products"
//         className="h-11 w-full rounded-full border border-line bg-canvas pl-11 pr-24 text-sm text-ink placeholder:text-ink-mute/80 transition-colors focus:border-ink focus:bg-surface"
//       />
//       <button
//         type="submit"
//         className="absolute right-1.5 top-1/2 h-8 -translate-y-1/2 rounded-full bg-ink px-4 text-xs font-medium text-white transition-colors hover:bg-brand-600"
//       >
//         Search
//       </button>
//     </form>
//   );
// }

import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Icon from '../ui/Icon';

export default function SearchBar({
  onSubmitted,
  autoFocus,
  className = '',
}) {
  const navigate = useNavigate();
  const [params] = useSearchParams();

  const [term, setTerm] = useState(
    params.get('q') || ''
  );

  const [focused, setFocused] = useState(false);


  /* =====================================================
     SYNC SEARCH QUERY
  ===================================================== */

  useEffect(() => {
    setTerm(params.get('q') || '');
  }, [params]);


  /* =====================================================
     SUBMIT SEARCH
  ===================================================== */

  const submit = (e) => {
    e.preventDefault();

    const q = term.trim();

    navigate(
      q
        ? `/shop?q=${encodeURIComponent(q)}`
        : '/shop'
    );

    onSubmitted?.();
  };


  return (
    <form
      onSubmit={submit}
      role="search"
      className={`
        group
        relative
        w-full
        ${className}
      `}
    >

      {/* =================================================
          SEARCH BAR
      ================================================= */}

      <div
        className={`
          relative
          flex
          h-[44px]
          w-full
          items-center
          overflow-hidden
          rounded-full
          border
          border-[#2F4BF0]
          bg-white
          shadow-[0_0_0_3px_rgba(47,75,240,0.06)]
          transition-all
          duration-300
          ease-out

          ${
            focused
              ? `
                shadow-[0_0_0_4px_rgba(47,75,240,0.12),0_6px_20px_rgba(47,75,240,0.08)]
              `
              : ''
          }

          hover:shadow-[0_0_0_4px_rgba(47,75,240,0.10),0_6px_20px_rgba(47,75,240,0.07)]
        `}
      >

        {/* ===============================================
            SEARCH ICON
        =============================================== */}

        <Icon
          name="search"
          size={19}
          className={`
            pointer-events-none
            absolute
            left-4
            top-1/2
            z-10
            -translate-y-1/2
            transition-all
            duration-300

            ${
              focused
                ? 'scale-105 text-[#2F4BF0]'
                : 'text-[#2F4BF0]'
            }
          `}
        />


        {/* ===============================================
            INPUT
        =============================================== */}

        <input
          type="search"
          value={term}
          autoFocus={autoFocus}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onChange={(e) =>
            setTerm(e.target.value)
          }
          placeholder="Search products, brands & categories"
          aria-label="Search products"
          className="
            h-full
            w-full
            bg-transparent
            pl-11
            pr-[108px]
            text-[13px]
            font-medium
            tracking-[-0.01em]
            text-ink
            outline-none
            placeholder:text-[#969BA6]
          "
        />


        {/* ===============================================
            SEARCH BUTTON
        =============================================== */}

        <button
          type="submit"
          aria-label="Search"
          className="
            absolute
            right-[4px]
            top-1/2
            flex
            h-[36px]
            -translate-y-1/2
            items-center
            gap-1.5
            rounded-full
            bg-[#111111]
            px-4
            text-[12px]
            font-semibold
            text-white
            shadow-sm
            transition-all
            duration-300
            ease-out

            hover:bg-[#2F4BF0]
            hover:px-[18px]
            hover:shadow-[0_5px_14px_rgba(47,75,240,0.22)]

            active:scale-[0.96]
          "
        >

          <span>
            Search
          </span>

          <Icon
            name="arrowRight"
            size={14}
            className="
              transition-transform
              duration-300
              group-hover:translate-x-0.5
            "
          />

        </button>

      </div>

    </form>
  );
}