import React from 'react';
import { ArtworkVariant } from '../types/store';

interface ProductArtworkProps {
  variant: ArtworkVariant;
  accentTone?: string;
  className?: string;
}

export const ProductArtwork: React.FC<ProductArtworkProps> = ({
  variant,
  accentTone = '#EFECE6',
  className = '',
}) => {
  const bg = accentTone;

  const renderShape = () => {
    switch (variant) {
      case 'olive-oil':
      case 'vinegar-bottle':
        return (
          <>
            <ellipse cx="160" cy="204" rx="54" ry="9" fill="#0E1A2B" opacity="0.1" />
            <rect x="148" y="40" width="24" height="14" rx="2" fill="#B68D40" />
            <rect x="146" y="54" width="28" height="24" fill={variant === 'vinegar-bottle' ? '#2D1D24' : '#243020'} />
            <path
              d="M146 78 C132 88 124 102 124 122 L124 196 C124 202 132 204 160 204 C188 204 196 202 196 196 L196 122 C196 102 188 88 174 78 Z"
              fill={variant === 'vinegar-bottle' ? '#25171D' : '#1E281B'}
            />
            <rect x="132" y="114" width="56" height="64" rx="2" fill="#FAF8F4" stroke="#C5A059" strokeWidth="1.2" />
            <line x1="142" y1="134" x2="178" y2="134" stroke="#0E1A2B" strokeWidth="2.5" />
            <line x1="146" y1="146" x2="174" y2="146" stroke="#7A5A1E" strokeWidth="1.5" />
            <line x1="146" y1="158" x2="174" y2="158" stroke="#5A554C" strokeWidth="1.2" />
          </>
        );
      case 'coffee-tin':
      case 'spice-tin':
        return (
          <>
            <ellipse cx="160" cy="202" rx="64" ry="10" fill="#0E1A2B" opacity="0.1" />
            <rect x="112" y="68" width="96" height="130" rx="6" fill={variant === 'spice-tin' ? '#0E1A2B' : '#617464'} />
            <rect x="108" y="58" width="104" height="18" rx="4" fill="#B68D40" />
            <circle cx="160" cy="128" r="24" fill="none" stroke="#FAF8F4" strokeWidth="1.4" />
            <circle cx="160" cy="128" r="8" fill="#D4B06A" />
            <line x1="132" y1="168" x2="188" y2="168" stroke="#FAF8F4" strokeWidth="1.5" opacity="0.8" />
          </>
        );
      case 'honey-jar':
        return (
          <>
            <ellipse cx="160" cy="200" rx="56" ry="9" fill="#0E1A2B" opacity="0.1" />
            <rect x="120" y="68" width="80" height="16" rx="4" fill="#B68D40" />
            <rect x="114" y="84" width="92" height="110" rx="14" fill="#C78122" />
            <rect x="124" y="108" width="72" height="58" rx="3" fill="#FAF8F4" stroke="#B68D40" strokeWidth="1.2" />
            <line x1="136" y1="128" x2="184" y2="128" stroke="#0E1A2B" strokeWidth="2.5" />
            <line x1="144" y1="142" x2="176" y2="142" stroke="#7A5A1E" strokeWidth="1.5" />
          </>
        );
      case 'matcha-set':
        return (
          <>
            <ellipse cx="136" cy="196" rx="54" ry="9" fill="#0E1A2B" opacity="0.1" />
            <ellipse cx="222" cy="196" rx="24" ry="6" fill="#0E1A2B" opacity="0.1" />
            <path d="M90 124 C90 176 112 196 136 196 C160 196 182 176 182 124 Z" fill="#18221A" />
            <ellipse cx="136" cy="124" rx="46" ry="10" fill="#476640" />
            <rect x="202" y="138" width="40" height="56" rx="4" fill="#0E1A2B" />
            <rect x="200" y="130" width="44" height="10" rx="2" fill="#B68D40" />
            <rect x="215" y="74" width="14" height="44" rx="3" fill="#CBB084" />
            <path d="M210 118 L234 118 L230 144 L214 144 Z" fill="#DEC497" />
          </>
        );
      case 'sourdough-loaf':
        return (
          <>
            <ellipse cx="160" cy="186" rx="90" ry="14" fill="#0E1A2B" opacity="0.12" />
            <path d="M74 170 C74 108 112 72 160 72 C208 72 246 108 246 170 C246 182 232 184 160 184 C88 184 74 182 74 170 Z" fill="#A96C34" />
            <path d="M98 116 Q160 88 222 116" fill="none" stroke="#E8C996" strokeWidth="6" strokeLinecap="round" />
            <path d="M116 144 Q160 124 204 144" fill="none" stroke="#E8C996" strokeWidth="4.5" strokeLinecap="round" />
          </>
        );
      case 'croissant-plate':
        return (
          <>
            <ellipse cx="160" cy="184" rx="92" ry="22" fill="#FAF8F4" stroke="#B68D40" strokeWidth="1.5" />
            <path d="M92 160 C106 112 138 96 160 96 C182 96 214 112 228 160 C216 172 198 158 182 152 C168 148 152 148 138 152 C122 158 104 172 92 160 Z" fill="#B87330" />
            <path d="M132 104 L144 150 M160 96 L160 148 M188 104 L176 150" stroke="#854D19" strokeWidth="2.5" />
          </>
        );
      case 'brie-wheel':
        return (
          <>
            <ellipse cx="160" cy="184" rx="84" ry="18" fill="#0E1A2B" opacity="0.1" />
            <ellipse cx="160" cy="164" rx="76" ry="26" fill="#E3D7BD" />
            <rect x="84" y="132" width="152" height="32" fill="#EDE4CE" />
            <ellipse cx="160" cy="132" rx="76" ry="24" fill="#FAF6EC" stroke="#D3C7AD" strokeWidth="1.5" />
            <ellipse cx="160" cy="132" rx="44" ry="12" fill="none" stroke="#B68D40" strokeWidth="1.2" />
          </>
        );
      case 'butter-crock':
        return (
          <>
            <ellipse cx="160" cy="186" rx="74" ry="12" fill="#0E1A2B" opacity="0.1" />
            <rect x="92" y="156" width="136" height="20" rx="6" fill="#FAF8F4" stroke="#B68D40" strokeWidth="1.5" />
            <rect x="110" y="102" width="100" height="54" rx="8" fill="#E8C65C" />
            <rect x="106" y="88" width="108" height="22" rx="6" fill="#0E1A2B" />
            <circle cx="160" cy="84" r="7" fill="#B68D40" />
          </>
        );
      case 'milk-bottle':
        return (
          <>
            <ellipse cx="160" cy="204" rx="44" ry="8" fill="#0E1A2B" opacity="0.1" />
            <rect x="142" y="46" width="36" height="14" rx="3" fill="#B68D40" />
            <path d="M144 60 L132 104 L132 194 C132 200 140 202 160 202 C180 202 188 200 188 194 L188 104 L176 60 Z" fill="#FAF8F4" stroke="#D6CFC2" strokeWidth="2" />
            <rect x="132" y="122" width="56" height="42" fill="#0E1A2B" />
            <line x1="144" y1="140" x2="176" y2="140" stroke="#B68D40" strokeWidth="2" />
          </>
        );
      case 'dark-chocolate':
        return (
          <>
            <ellipse cx="160" cy="194" rx="76" ry="10" fill="#0E1A2B" opacity="0.1" />
            <rect x="92" y="54" width="136" height="134" rx="6" fill="#321F18" />
            <rect x="92" y="104" width="136" height="84" rx="4" fill="#0E1A2B" />
            <rect x="108" y="122" width="104" height="46" fill="none" stroke="#B68D40" strokeWidth="1.5" />
            <line x1="130" y1="68" x2="130" y2="96" stroke="#4D3228" strokeWidth="2" />
            <line x1="160" y1="68" x2="160" y2="96" stroke="#4D3228" strokeWidth="2" />
            <line x1="190" y1="68" x2="190" y2="96" stroke="#4D3228" strokeWidth="2" />
          </>
        );
      case 'spiced-nuts':
      case 'truffle-crisps':
        return (
          <>
            <ellipse cx="160" cy="188" rx="80" ry="12" fill="#0E1A2B" opacity="0.1" />
            <path d="M84 128 C84 170 114 186 160 186 C206 186 236 170 236 128 Z" fill="#B68D40" />
            <ellipse cx="160" cy="128" rx="76" ry="14" fill="#D4B06A" />
            <circle cx="136" cy="122" r="10" fill="#8C5932" />
            <circle cx="160" cy="116" r="11" fill="#A06C3E" />
            <circle cx="184" cy="122" r="10" fill="#7C4E2B" />
            <circle cx="148" cy="128" r="9" fill="#6F8052" />
            <circle cx="172" cy="128" r="9" fill="#B98A4F" />
          </>
        );
      case 'cracker-box':
        return (
          <>
            <ellipse cx="160" cy="196" rx="68" ry="10" fill="#0E1A2B" opacity="0.1" />
            <rect x="104" y="58" width="112" height="134" rx="4" fill="#F2ECE0" stroke="#B68D40" strokeWidth="1.5" />
            <rect x="122" y="84" width="76" height="82" fill="#0E1A2B" />
            <circle cx="160" cy="125" r="20" fill="none" stroke="#B68D40" strokeWidth="1.4" />
          </>
        );
      case 'heirloom-figs':
        return (
          <>
            <ellipse cx="160" cy="192" rx="76" ry="11" fill="#0E1A2B" opacity="0.1" />
            <path d="M126 96 C126 74 136 68 140 84 C148 106 168 122 168 152 C168 174 150 186 126 186 C102 186 84 174 84 152 C84 122 104 106 112 84 C116 68 126 74 126 96 Z" fill="#46283E" />
            <circle cx="196" cy="152" r="34" fill="#5D354F" />
            <circle cx="196" cy="152" r="24" fill="#B84B59" />
            <circle cx="196" cy="152" r="14" fill="#DF858A" />
          </>
        );
      case 'blood-orange':
        return (
          <>
            <ellipse cx="160" cy="192" rx="76" ry="11" fill="#0E1A2B" opacity="0.1" />
            <circle cx="132" cy="136" r="46" fill="#D96528" />
            <path d="M132 88 Q154 64 172 78 Q154 96 132 88 Z" fill="#3E6137" />
            <circle cx="196" cy="154" r="34" fill="#E8893A" />
            <circle cx="196" cy="154" r="28" fill="#A82328" />
            <line x1="170" y1="154" x2="222" y2="154" stroke="#F6C188" strokeWidth="1.5" />
            <line x1="196" y1="128" x2="196" y2="180" stroke="#F6C188" strokeWidth="1.5" />
          </>
        );
      case 'pomegranate':
        return (
          <>
            <ellipse cx="160" cy="192" rx="68" ry="11" fill="#0E1A2B" opacity="0.1" />
            <polygon points="146,72 154,58 160,68 166,58 174,72" fill="#8C232A" />
            <circle cx="160" cy="128" r="56" fill="#9E2A32" />
            <circle cx="144" cy="112" r="14" fill="#BC444B" opacity="0.45" />
          </>
        );
      case 'artichoke':
      case 'vine-tomato':
        return (
          <>
            <ellipse cx="160" cy="192" rx="64" ry="10" fill="#0E1A2B" opacity="0.1" />
            {variant === 'vine-tomato' ? (
              <>
                <path d="M104 82 Q160 72 216 92" fill="none" stroke="#3B5B32" strokeWidth="4" />
                <circle cx="122" cy="138" r="34" fill="#B83B28" />
                <circle cx="188" cy="146" r="38" fill="#C9452D" />
                <circle cx="154" cy="112" r="26" fill="#A83222" />
              </>
            ) : (
              <>
                <path d="M160 66 L192 118 L184 182 L136 182 L128 118 Z" fill="#465D41" />
                <path d="M126 116 L160 88 L194 116 L176 172 L144 172 Z" fill="#5D7452" />
                <path d="M140 128 L160 104 L180 128 L168 174 L152 174 Z" fill="#6F8664" />
              </>
            )}
          </>
        );
      case 'cashmere-knit':
        return (
          <>
            <ellipse cx="160" cy="192" rx="88" ry="11" fill="#0E1A2B" opacity="0.1" />
            <rect x="88" y="128" width="144" height="34" rx="10" fill="#C9B79C" />
            <rect x="92" y="96" width="136" height="36" rx="10" fill="#D4C4AB" />
            <path d="M132 96 Q160 118 188 96" fill="none" stroke="#B7A387" strokeWidth="4" />
            <rect x="88" y="158" width="144" height="30" rx="9" fill="#BFA98B" />
          </>
        );
      case 'wool-coat':
        return (
          <>
            <path d="M138 42 Q160 32 182 42" fill="none" stroke="#B68D40" strokeWidth="3" />
            <path d="M108 58 L142 46 L160 66 L178 46 L212 58 L228 164 L204 168 L196 96 L196 206 L124 206 L124 96 L116 168 L92 164 Z" fill="#0E1A2B" />
            <line x1="160" y1="66" x2="160" y2="206" stroke="#08101C" strokeWidth="2" />
            <circle cx="150" cy="108" r="3.5" fill="#B68D40" />
            <circle cx="170" cy="108" r="3.5" fill="#B68D40" />
            <circle cx="150" cy="134" r="3.5" fill="#B68D40" />
            <circle cx="170" cy="134" r="3.5" fill="#B68D40" />
          </>
        );
      case 'leather-loafer':
        return (
          <>
            <ellipse cx="164" cy="186" rx="84" ry="10" fill="#0E1A2B" opacity="0.1" />
            <path d="M76 154 C76 130 98 112 128 112 L152 126 C172 136 218 136 238 148 C246 153 246 166 238 172 L76 172 Z" fill="#2A1D18" />
            <rect x="74" y="170" width="166" height="10" rx="2" fill="#46332B" />
            <rect x="136" y="128" width="28" height="10" rx="2" fill="#B68D40" />
          </>
        );
      case 'dress-watch':
        return (
          <>
            <ellipse cx="160" cy="204" rx="52" ry="8" fill="#0E1A2B" opacity="0.1" />
            <rect x="142" y="34" width="36" height="170" rx="4" fill="#2A1F1B" />
            <circle cx="160" cy="119" r="44" fill="#B68D40" />
            <circle cx="160" cy="119" r="38" fill="#FAF8F4" />
            <line x1="160" y1="119" x2="160" y2="94" stroke="#0E1A2B" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="160" y1="119" x2="180" y2="119" stroke="#0E1A2B" strokeWidth="2" strokeLinecap="round" />
            <circle cx="160" cy="119" r="3" fill="#B68D40" />
          </>
        );
      case 'silk-scarf':
        return (
          <>
            <polygon points="84,72 236,72 216,184 104,184" fill="#0E1A2B" />
            <polygon points="96,84 224,84 208,172 112,172" fill="none" stroke="#B68D40" strokeWidth="2" />
            <circle cx="160" cy="128" r="28" fill="none" stroke="#B68D40" strokeWidth="1.5" />
            <path d="M160 106 L166 122 L182 128 L166 134 L160 150 L154 134 L138 128 L154 122 Z" fill="#B68D40" />
          </>
        );
      case 'studio-headphones':
        return (
          <>
            <ellipse cx="160" cy="194" rx="68" ry="10" fill="#0E1A2B" opacity="0.1" />
            <path d="M98 134 C98 76 124 54 160 54 C196 54 222 76 222 134" fill="none" stroke="#0E1A2B" strokeWidth="10" strokeLinecap="round" />
            <rect x="82" y="120" width="28" height="58" rx="12" fill="#B68D40" />
            <rect x="210" y="120" width="28" height="58" rx="12" fill="#B68D40" />
            <rect x="106" y="124" width="12" height="50" rx="6" fill="#1E293B" />
            <rect x="202" y="124" width="12" height="50" rx="6" fill="#1E293B" />
          </>
        );
      case 'mechanical-keyboard':
        return (
          <>
            <ellipse cx="160" cy="176" rx="110" ry="12" fill="#0E1A2B" opacity="0.1" />
            <rect x="46" y="76" width="228" height="96" rx="8" fill="#B68D40" />
            <rect x="54" y="84" width="212" height="80" rx="4" fill="#0E1A2B" />
            {[0, 1, 2, 3].map((row) =>
              Array.from({ length: 11 }).map((_, col) => (
                <rect
                  key={`${row}-${col}`}
                  x={60 + col * 18.5}
                  y={90 + row * 17}
                  width={row === 3 && col === 4 ? 54 : 15}
                  height={13}
                  rx="2"
                  fill={
                    row === 0 && col === 0
                      ? '#B68D40'
                      : col === 0 || col === 10
                      ? '#25344A'
                      : '#FAF8F4'
                  }
                />
              ))
            )}
          </>
        );
      case 'mirrorless-camera':
        return (
          <>
            <ellipse cx="160" cy="186" rx="88" ry="10" fill="#0E1A2B" opacity="0.1" />
            <rect x="86" y="72" width="32" height="10" rx="2" fill="#B68D40" />
            <rect x="74" y="82" width="172" height="98" rx="8" fill="#0E1A2B" />
            <rect x="74" y="82" width="172" height="24" rx="4" fill="#233146" />
            <circle cx="164" cy="134" r="42" fill="#0A111C" stroke="#B68D40" strokeWidth="3.5" />
            <circle cx="164" cy="134" r="26" fill="#17273D" />
            <circle cx="156" cy="126" r="8" fill="#7094C0" opacity="0.45" />
          </>
        );
      case 'smart-speaker':
        return (
          <>
            <ellipse cx="160" cy="194" rx="72" ry="9" fill="#0E1A2B" opacity="0.1" />
            <rect x="92" y="64" width="136" height="124" rx="14" fill="#0E1A2B" />
            <rect x="92" y="64" width="136" height="14" rx="7" fill="#B68D40" />
            <rect x="104" y="90" width="112" height="84" rx="6" fill="#1C2A3E" />
          </>
        );
      case 'pourover-kettle':
        return (
          <>
            <rect x="100" y="180" width="112" height="18" rx="3" fill="#0E1A2B" />
            <circle cx="192" cy="189" r="5" fill="#B68D40" />
            <path d="M116 178 L128 96 L184 96 L196 178 Z" fill="#C8CACD" />
            <path d="M128 96 L184 96 L176 86 L136 86 Z" fill="#B68D40" />
            <path d="M118 156 C86 152 84 114 72 98" fill="none" stroke="#B6B8BC" strokeWidth="7" strokeLinecap="round" />
            <path d="M186 106 L218 106 L214 156 L194 156" fill="none" stroke="#6F513B" strokeWidth="9" strokeLinejoin="round" />
          </>
        );
      case 'stoneware-set':
        return (
          <>
            <ellipse cx="160" cy="194" rx="90" ry="12" fill="#0E1A2B" opacity="0.1" />
            <ellipse cx="160" cy="176" rx="82" ry="16" fill="#EFEBE2" stroke="#B68D40" strokeWidth="1.5" />
            <ellipse cx="160" cy="164" rx="74" ry="14" fill="#FAF8F4" stroke="#B68D40" strokeWidth="1.2" />
            <path d="M104 114 C104 148 124 162 160 162 C196 162 216 148 216 114 Z" fill="#F2ECE0" stroke="#D1C7B6" strokeWidth="1.5" />
            <ellipse cx="160" cy="114" rx="56" ry="11" fill="#FAF8F4" stroke="#B68D40" strokeWidth="1.5" />
          </>
        );
      case 'oak-lamp':
        return (
          <>
            <ellipse cx="160" cy="198" rx="52" ry="9" fill="#0E1A2B" opacity="0.1" />
            <path d="M132 194 L144 128 L176 128 L188 194 Z" fill="#9A7248" />
            <rect x="155" y="114" width="10" height="16" fill="#B68D40" />
            <path d="M100 116 L114 48 L206 48 L220 116 Z" fill="#FAF8F4" stroke="#B68D40" strokeWidth="1.5" />
          </>
        );
      case 'crystal-carafe':
        return (
          <>
            <ellipse cx="160" cy="202" rx="48" ry="8" fill="#0E1A2B" opacity="0.1" />
            <polygon points="146,42 174,42 168,62 152,62" fill="#DCE4EC" stroke="#8CA0B5" strokeWidth="1.2" />
            <path d="M148 64 L124 128 L124 192 C124 198 134 200 160 200 C186 200 196 198 196 192 L196 128 L172 64 Z" fill="#E8EEF4" stroke="#99AFC4" strokeWidth="1.5" />
            <line x1="140" y1="130" x2="140" y2="190" stroke="#FFFFFF" strokeWidth="2" />
            <line x1="160" y1="130" x2="160" y2="190" stroke="#FFFFFF" strokeWidth="2" />
            <line x1="180" y1="130" x2="180" y2="190" stroke="#FFFFFF" strokeWidth="2" />
          </>
        );
      case 'botanical-cleanser':
        return (
          <>
            <ellipse cx="160" cy="200" rx="46" ry="8" fill="#0E1A2B" opacity="0.1" />
            <rect x="148" y="48" width="24" height="10" rx="2" fill="#B68D40" />
            <rect x="156" y="58" width="8" height="12" fill="#B68D40" />
            <rect x="128" y="80" width="64" height="118" rx="8" fill="#FAF8F4" stroke="#B68D40" strokeWidth="1.5" />
            <rect x="136" y="106" width="48" height="68" fill="#0E1A2B" />
            <line x1="146" y1="132" x2="174" y2="132" stroke="#B68D40" strokeWidth="2" />
          </>
        );
      case 'cedar-parfum':
        return (
          <>
            <ellipse cx="160" cy="200" rx="48" ry="8" fill="#0E1A2B" opacity="0.1" />
            <rect x="140" y="48" width="40" height="24" rx="2" fill="#B68D40" />
            <rect x="120" y="72" width="80" height="124" rx="6" fill="#A36829" />
            <rect x="132" y="96" width="56" height="72" fill="#FAF8F4" stroke="#B68D40" strokeWidth="1.5" />
            <line x1="142" y1="126" x2="178" y2="126" stroke="#0E1A2B" strokeWidth="2" />
          </>
        );
      case 'clay-mask':
        return (
          <>
            <ellipse cx="160" cy="194" rx="58" ry="9" fill="#0E1A2B" opacity="0.1" />
            <rect x="112" y="114" width="96" height="76" rx="8" fill="#FAF8F4" stroke="#D1C7B6" strokeWidth="1.5" />
            <rect x="108" y="94" width="104" height="22" rx="4" fill="#B68D40" />
            <rect x="126" y="132" width="68" height="40" fill="#0E1A2B" />
            <line x1="140" y1="152" x2="180" y2="152" stroke="#B68D40" strokeWidth="2" />
          </>
        );
      case 'jade-roller':
        return (
          <>
            <ellipse cx="160" cy="192" rx="64" ry="8" fill="#0E1A2B" opacity="0.1" />
            <rect x="155" y="96" width="10" height="84" rx="4" fill="#467255" />
            <rect x="136" y="72" width="48" height="22" rx="10" fill="#5A8C6A" />
            <rect x="128" y="79" width="64" height="8" rx="3" fill="#B68D40" />
          </>
        );
    }
  };

  return (
    <div className={`w-full h-full overflow-hidden ${className}`}>
      <svg viewBox="0 0 320 240" className="w-full h-full" aria-hidden="true">
        <rect width="320" height="240" fill={bg} />
        {/* Subtle royal studio hairline framing */}
        <rect
          x="10"
          y="10"
          width="300"
          height="220"
          fill="none"
          stroke="#B68D40"
          strokeWidth="0.6"
          opacity="0.35"
        />
        {renderShape()}
      </svg>
    </div>
  );
};
