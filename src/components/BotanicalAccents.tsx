export function OliveBranchCorner({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 360 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Main graceful stem */}
      <path
        d="M368 8C295 36 226 68 158 106C106 135 66 164 26 196"
        stroke="#4A5A2A"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.7"
      />
      {/* Secondary upper twig */}
      <path
        d="M254 58C226 30 198 16 162 12"
        stroke="#556634"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.65"
      />
      {/* Secondary lower twig */}
      <path
        d="M204 82C200 120 182 152 154 184"
        stroke="#556634"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.65"
      />
      {/* Leaves cluster 1 */}
      <path
        d="M320 26C300 4 268 4 252 24C276 38 302 36 320 26Z"
        fill="#6A7C45"
        opacity="0.72"
      />
      <path
        d="M306 32C322 58 312 88 286 102C278 76 286 50 306 32Z"
        fill="#536434"
        opacity="0.65"
      />
      <path
        d="M256 56C240 84 214 96 184 94C198 68 228 54 256 56Z"
        fill="#7D8E58"
        opacity="0.72"
      />
      <path
        d="M218 40C194 26 168 30 150 50C176 62 204 58 218 40Z"
        fill="#5E703B"
        opacity="0.6"
      />
      <path
        d="M196 108C170 112 148 130 138 156C166 154 188 136 196 108Z"
        fill="#6A7C45"
        opacity="0.62"
      />
      <path
        d="M150 110C128 96 102 98 84 114C108 128 134 126 150 110Z"
        fill="#7D8E58"
        opacity="0.66"
      />
      <path
        d="M112 140C106 168 88 190 60 202C58 174 78 148 112 140Z"
        fill="#536434"
        opacity="0.58"
      />
      <path
        d="M72 162C52 142 26 140 6 154C28 172 54 176 72 162Z"
        fill="#6A7C45"
        opacity="0.54"
      />
      {/* Delicate olive fruits */}
      <ellipse cx="268" cy="48" rx="9" ry="12" transform="rotate(-24 268 48)" fill="#8B9968" opacity="0.78" />
      <ellipse cx="186" cy="86" rx="8" ry="11" transform="rotate(18 186 86)" fill="#4D5B2B" opacity="0.72" />
      <ellipse cx="128" cy="126" rx="7" ry="9.5" transform="rotate(-32 128 126)" fill="#8B9968" opacity="0.68" />
      {/* Leaf veins */}
      <path d="M316 26L258 23" stroke="#DCE5D3" strokeWidth="0.9" opacity="0.65" />
      <path d="M250 58L192 90" stroke="#DCE5D3" strokeWidth="0.9" opacity="0.6" />
      <path d="M144 110L90 114" stroke="#DCE5D3" strokeWidth="0.9" opacity="0.55" />
    </svg>
  );
}

export function BotanicalSketch({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 168C48 134 94 98 148 64C172 48 192 34 210 18"
        stroke="#172900"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M52 134C38 110 38 86 50 64C68 82 70 110 52 134Z"
        stroke="#172900"
        strokeWidth="1.1"
      />
      <path
        d="M62 124C88 126 112 138 128 160C100 162 76 150 62 124Z"
        stroke="#172900"
        strokeWidth="1.1"
      />
      <path
        d="M96 98C82 74 86 48 102 28C118 50 118 76 96 98Z"
        stroke="#172900"
        strokeWidth="1.1"
      />
      <path
        d="M110 88C136 92 158 106 172 126C146 128 124 114 110 88Z"
        stroke="#172900"
        strokeWidth="1.1"
      />
      <path
        d="M148 64C142 40 150 20 168 8C178 28 172 50 148 64Z"
        stroke="#172900"
        strokeWidth="1.1"
      />
      <path
        d="M160 56C184 58 202 70 212 88C188 90 170 78 160 56Z"
        stroke="#172900"
        strokeWidth="1.1"
      />
    </svg>
  );
}
