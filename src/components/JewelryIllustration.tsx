import React, { useState, useRef } from 'react';
import { Camera, Upload, Trash2, Sparkles } from 'lucide-react';
// @ts-ignore
import yiMengMain from '../assets/images/yi_meng_main_1782472340964.jpg';

interface IllustrationProps {
  id: string;
  className?: string;
  interactive?: boolean;
  aspectClass?: string;
}

export const JewelryIllustration: React.FC<IllustrationProps> = ({ id, className = "w-full h-full", interactive = false, aspectClass }) => {
  // Common premium gradients
  const gradients = (
    <defs>
      {/* 24K Rich Gold Gradient */}
      <linearGradient id="richGold" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#DFBA6B" />
        <stop offset="30%" stopColor="#FFF1C5" />
        <stop offset="50%" stopColor="#E9C67E" />
        <stop offset="70%" stopColor="#B38A3A" />
        <stop offset="100%" stopColor="#F5DF9E" />
      </linearGradient>
      {/* Antique Warring States Gold */}
      <linearGradient id="antiqueGold" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#9C773A" />
        <stop offset="40%" stopColor="#D9B775" />
        <stop offset="70%" stopColor="#8A6328" />
        <stop offset="100%" stopColor="#C4A05E" />
      </linearGradient>
      {/* Royal Platinum */}
      <linearGradient id="platinum" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#E0E0E0" />
        <stop offset="25%" stopColor="#FFFFFF" />
        <stop offset="50%" stopColor="#D2D2D2" />
        <stop offset="75%" stopColor="#9E9E9E" />
        <stop offset="100%" stopColor="#E6E6E6" />
      </linearGradient>
      {/* Tanzanite Royal Blue */}
      <radialGradient id="tanzaniteBlue" cx="50%" cy="50%" r="50%" fx="30%" fy="30%">
        <stop offset="0%" stopColor="#98B2FF" />
        <stop offset="40%" stopColor="#3B5AFF" />
        <stop offset="80%" stopColor="#12186E" />
        <stop offset="100%" stopColor="#0B0E47" />
      </radialGradient>
      {/* Fanta Orange Gem */}
      <radialGradient id="fantaOrange" cx="50%" cy="50%" r="50%" fx="30%" fy="30%">
        <stop offset="0%" stopColor="#FFE0B2" />
        <stop offset="40%" stopColor="#FF9100" />
        <stop offset="85%" stopColor="#E65100" />
        <stop offset="100%" stopColor="#4E1500" />
      </radialGradient>
      {/* Vermilion Enamel */}
      <linearGradient id="vermilion" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#F44336" />
        <stop offset="50%" stopColor="#D32F2F" />
        <stop offset="100%" stopColor="#5D0000" />
      </linearGradient>
      {/* Deep Red Agate */}
      <radialGradient id="agateRed" cx="35%" cy="35%" r="65%">
        <stop offset="0%" stopColor="#FF7A7A" />
        <stop offset="50%" stopColor="#B21E1E" />
        <stop offset="90%" stopColor="#4A0505" />
        <stop offset="100%" stopColor="#220000" />
      </radialGradient>
      {/* Turquoise */}
      <radialGradient id="turquoise" cx="40%" cy="40%" r="60%">
        <stop offset="0%" stopColor="#C4F1F1" />
        <stop offset="45%" stopColor="#14B8A6" />
        <stop offset="90%" stopColor="#0F766E" />
        <stop offset="100%" stopColor="#115E59" />
      </radialGradient>
      {/* Soft Shadow */}
      <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="8" stdDeviation="12" floodOpacity="0.08" floodColor="#000000" />
      </filter>
      {/* Gold Glow for hover */}
      <filter id="goldGlow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="5" result="blur" />
        <feComponentTransfer in="blur" result="glow">
          <feFuncA type="linear" slope="0.3" />
        </feComponentTransfer>
        <feMerge>
          <feMergeNode in="glow" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
  );

  const drawPiece = () => {
    switch (id) {
      // 1. 《忆梦春秋·璜》 - yimy_huang
      case 'yimy_huang':
        return (
          <svg viewBox="0 0 400 400" className={className}>
            {gradients}
            <g filter="url(#softShadow)">
              {/* Suspended Silk Cord */}
              <path d="M 200 40 Q 200 120 120 180" fill="none" stroke="#7A5230" strokeWidth="3" strokeDasharray="6,3" />
              <path d="M 200 40 Q 200 120 280 180" fill="none" stroke="#7A5230" strokeWidth="3" strokeDasharray="6,3" />
              <circle cx="200" cy="40" r="6" fill="#115E59" /> {/* Turquoise bead top */}
              
              {/* Gold Accent Connector */}
              <rect x="188" y="110" width="24" height="20" rx="3" fill="url(#richGold)" />
              <line x1="188" y1="120" x2="212" y2="120" stroke="#8A6328" strokeWidth="2" />
              
              {/* The Crescent Jade-shape gold (璜) */}
              <path 
                d="M 90 200 A 110 110 0 0 0 310 200 L 285 200 A 85 85 0 0 1 115 200 Z" 
                fill="url(#antiqueGold)" 
                stroke="#6B4D1B" 
                strokeWidth="1"
              />
              
              {/* Traditional Warring States Dragon/Cloud Patterns engraved on the璜 */}
              <path 
                d="M 120 215 Q 140 235 170 220 T 200 230 T 230 220 T 280 215" 
                fill="none" 
                stroke="#4C340E" 
                strokeWidth="2.5" 
                strokeLinecap="round"
                opacity="0.7"
              />
              <path 
                d="M 105 208 Q 120 220 145 210 T 180 218 T 220 210 T 255 220 T 295 208" 
                fill="none" 
                stroke="#4C340E" 
                strokeWidth="1.5" 
                strokeLinecap="round"
                opacity="0.65"
              />
              
              {/* Tiny Tassels or Gold Hangings */}
              <path d="M 120 215 Q 120 260 115 280" fill="none" stroke="#7A5230" strokeWidth="1.5" />
              <circle cx="115" cy="285" r="4" fill="url(#richGold)" />
              <path d="M 280 215 Q 280 260 285 280" fill="none" stroke="#7A5230" strokeWidth="1.5" />
              <circle cx="285" cy="285" r="4" fill="url(#richGold)" />
            </g>
          </svg>
        );

      // AI-generated backups
      case 'yi_meng_main':
      case 'yi_meng_detail':
        return (
          <svg viewBox="0 0 400 400" className={className}>
            <image href={yiMengMain} x="0" y="0" width="400" height="400" />
          </svg>
        );

      // 2. 《扎基拉姆·前世今生》 - zjl_face (双面/半面天面法相吊坠)
      case 'zjl_face':
        return (
          <svg viewBox="0 0 400 400" className={className}>
            {gradients}
            <g filter="url(#softShadow)">
              {/* Elegant Necklace Chain */}
              <path d="M 100 0 Q 200 130 200 150" fill="none" stroke="#B38A3A" strokeWidth="1.5" strokeDasharray="3,3" />
              <path d="M 300 0 Q 200 130 200 150" fill="none" stroke="#B38A3A" strokeWidth="1.5" strokeDasharray="3,3" />
              
              {/* Bail hanger */}
              <path d="M 190 135 L 210 135 L 200 155 Z" fill="url(#richGold)" />
              <circle cx="200" cy="155" r="5" fill="#14B8A6" /> {/* Small turquoise bead */}

              {/* Main Coin Medallion */}
              <circle cx="200" cy="225" r="65" fill="url(#richGold)" stroke="#9C773A" strokeWidth="1.5" />
              <circle cx="200" cy="225" r="58" fill="none" stroke="#FFF1C5" strokeWidth="1" strokeDasharray="4,2" />

              {/* Left Side: Exquisite Sacred Face (Zha Ji Lhamo Crown and silhouette) */}
              <path 
                d="M 200 170 Q 185 173 175 185 T 165 210 T 170 235 T 188 255 T 200 265 Z" 
                fill="#C4A05E" 
                opacity="0.3" 
              />
              {/* Crown details & Crown jewels */}
              <path d="M 170 190 L 180 180 L 190 190 L 200 185" fill="none" stroke="#5D0000" strokeWidth="2" />
              <circle cx="180" cy="180" r="3" fill="#D32F2F" /> {/* Red enamel jewel on crown */}
              <circle cx="190" cy="190" r="2.5" fill="#14B8A6" /> {/* Teal jewel */}
              
              {/* Half Face features (Eye and Lip) */}
              <path d="M 180 215 Q 188 215 194 219" fill="none" stroke="#4E1500" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M 190 235 Q 195 240 198 236" fill="none" stroke="#D32F2F" strokeWidth="3" strokeLinecap="round" />
              
              {/* Right Side: Absolute Minimalist Mirror Polish (Striking Gold reflection) */}
              <path 
                d="M 200 160 A 65 65 0 0 1 200 290 Z" 
                fill="url(#richGold)" 
              />
              <path 
                d="M 210 175 L 245 245" 
                stroke="#FFFFFF" 
                strokeWidth="2" 
                strokeLinecap="round" 
                opacity="0.6" 
                filter="blur(1px)" 
              /> {/* Light reflection shine */}

              {/* Central Divider line of the coin */}
              <line x1="200" y1="160" x2="200" y2="290" stroke="#B38A3A" strokeWidth="1.5" />
            </g>
          </svg>
        );

      // 3. 《玉兰花开》 - yl_pendant (中式扇格园林玉兰花)
      case 'yl_pendant':
        return (
          <svg viewBox="0 0 400 400" className={className}>
            {gradients}
            <g filter="url(#softShadow)">
              {/* Silk necklet */}
              <path d="M 200 20 Q 200 100 200 120" fill="none" stroke="#220000" strokeWidth="2" />
              
              {/* Fan Frame (沧浪亭花窗折扇) */}
              <path 
                d="M 120 220 A 110 110 0 0 1 280 220 L 240 260 A 50 50 0 0 0 160 260 Z" 
                fill="none" 
                stroke="url(#richGold)" 
                strokeWidth="4" 
              />
              <path 
                d="M 120 220 L 160 260 M 280 220 L 240 260" 
                stroke="url(#richGold)" 
                strokeWidth="4" 
              />

              {/* Fine Window Lattice Grid (花窗网格) */}
              <path 
                d="M 140 225 L 210 255 M 260 225 L 190 255 M 170 220 L 220 258 M 230 220 L 180 258" 
                stroke="url(#antiqueGold)" 
                strokeWidth="1.2" 
                opacity="0.65" 
              />
              
              {/* Relief Magnolia Branch (立体浮雕玉兰枝) */}
              <path 
                d="M 150 265 Q 180 255 210 235 T 250 215" 
                fill="none" 
                stroke="url(#antiqueGold)" 
                strokeWidth="4" 
                strokeLinecap="round" 
              />
              
              {/* Magnolia Buds and Flowers (玉兰盛开 - 3D 浮雕哑光金效果) */}
              {/* Flower 1 */}
              <g transform="translate(200, 225) rotate(-15)">
                <path d="M 0 0 Q -10 -25 0 -35 Q 10 -25 0 0" fill="url(#richGold)" stroke="#9C773A" strokeWidth="0.5" />
                <path d="M -5 -5 Q -18 -20 -10 -30 Q 0 -18 -5 -5" fill="#FFF1C5" stroke="#9C773A" strokeWidth="0.5" opacity="0.9" />
                <path d="M 5 -5 Q 18 -20 10 -30 Q 0 -18 5 -5" fill="#FFF1C5" stroke="#9C773A" strokeWidth="0.5" opacity="0.9" />
              </g>
              {/* Flower 2 (Bud) */}
              <g transform="translate(235, 215) rotate(30)">
                <path d="M 0 0 Q -6 -15 0 -22 Q 6 -15 0 0" fill="url(#richGold)" stroke="#9C773A" strokeWidth="0.5" />
                <path d="M -2 -2 Q -10 -15 -4 -20 Q 2 -10 -2 -2" fill="#FFF1C5" stroke="#9C773A" strokeWidth="0.5" opacity="0.9" />
              </g>
              
              {/* Pendant Hanging Bail */}
              <rect x="193" y="115" width="14" height="18" rx="2" fill="url(#richGold)" />
              <circle cx="200" cy="124" r="3" fill="#D32F2F" />
            </g>
          </svg>
        );

      // 4. 《金穗》羽金戒指/耳坠 - 穗_ring
      case '穗_ring':
        return (
          <svg viewBox="0 0 400 400" className={className}>
            {gradients}
            <g filter="url(#softShadow)" transform="translate(0, -10)">
              {/* Ring base band */}
              <ellipse cx="200" cy="270" rx="60" ry="18" fill="none" stroke="url(#antiqueGold)" strokeWidth="6" />
              
              {/* Rising swirling golden wheat leaves */}
              <path 
                d="M 140 270 Q 150 220 190 190 T 260 170" 
                fill="none" 
                stroke="url(#richGold)" 
                strokeWidth="10" 
                strokeLinecap="round" 
              />
              <path 
                d="M 260 270 Q 250 210 210 180 T 140 160" 
                fill="none" 
                stroke="url(#richGold)" 
                strokeWidth="7" 
                strokeLinecap="round" 
              />

              {/* Silk-matte wheat grains (5D 丝绒拉丝效果粒片) */}
              <g transform="translate(160, 210) rotate(-45)">
                <path d="M 0 0 Q -8 -15 0 -25 Q 8 -15 0 0" fill="url(#richGold)" />
                <line x1="0" y1="0" x2="0" y2="-22" stroke="#B38A3A" strokeWidth="1" />
              </g>
              <g transform="translate(185, 185) rotate(-35)">
                <path d="M 0 0 Q -8 -15 0 -25 Q 8 -15 0 0" fill="url(#richGold)" />
                <line x1="0" y1="0" x2="0" y2="-22" stroke="#B38A3A" strokeWidth="1" />
              </g>
              <g transform="translate(215, 175) rotate(-20)">
                <path d="M 0 0 Q -8 -15 0 -25 Q 8 -15 0 0" fill="url(#richGold)" />
                <line x1="0" y1="0" x2="0" y2="-22" stroke="#B38A3A" strokeWidth="1" />
              </g>

              {/* Shimmering Marquise Cut Diamond (马眼切割锆石) */}
              <g transform="translate(210, 180) rotate(25)">
                {/* Outer stone border */}
                <path d="M 0 -18 Q -8 0 0 18 Q 8 0 0 -18 Z" fill="none" stroke="#A1A1A1" strokeWidth="0.5" />
                {/* Diamond facets */}
                <path d="M 0 -18 Q -8 0 0 18 Q 8 0 0 -18 Z" fill="#FFFFFF" opacity="0.9" />
                <path d="M 0 -18 L 0 18 M -8 0 L 8 0 M 0 0 L -4 -9 M 0 0 L 4 -9 M 0 0 L -4 9 M 0 0 L 4 9" stroke="#E0E0E0" strokeWidth="0.8" />
              </g>

              {/* Soft reflection shadow under marquise */}
              <circle cx="210" cy="180" r="15" fill="#FFFFFF" opacity="0.3" filter="blur(4px)" />
            </g>
          </svg>
        );

      // 5. 《丹青红梅》 - mei_pendant
      case 'mei_pendant':
        return (
          <svg viewBox="0 0 400 400" className={className}>
            {gradients}
            <g filter="url(#softShadow)">
              {/* Elegant thin string */}
              <path d="M 200 0 Q 200 120 200 130" fill="none" stroke="#331111" strokeWidth="1.5" />
              
              {/* Elegant hanger loop */}
              <circle cx="200" cy="134" r="5" fill="url(#richGold)" />
              <circle cx="200" cy="134" r="2" fill="#FFFFFF" />

              {/* Beautiful tear-drop Vermilion Agate base (水滴朱砂) */}
              <path 
                d="M 200 150 C 235 150 265 210 265 250 C 265 295 235 315 200 315 C 165 315 135 295 135 250 C 135 210 165 150 200 150 Z" 
                fill="url(#agateRed)" 
                stroke="#5D0000" 
                strokeWidth="1.5" 
              />
              
              {/* Glossy overlay effect for agate */}
              <path 
                d="M 160 210 Q 185 170 200 170" 
                fill="none" 
                stroke="#FFFFFF" 
                strokeWidth="3.5" 
                strokeLinecap="round" 
                opacity="0.25" 
                filter="blur(1px)" 
              />

              {/* Golden plum blossom (傲骨红梅贴金) */}
              <g transform="translate(200, 255)">
                {/* Branches */}
                <path d="M -25 25 Q -10 15 5 10 T 30 -10" fill="none" stroke="url(#antiqueGold)" strokeWidth="3.5" strokeLinecap="round" />
                <path d="M 5 10 Q 0 -5 -15 -12" fill="none" stroke="url(#antiqueGold)" strokeWidth="2" strokeLinecap="round" />
                
                {/* Golden plum blossoms - 5 rounded petals */}
                <g transform="translate(0, 8)">
                  <circle cx="0" cy="0" r="14" fill="url(#richGold)" stroke="#8A6328" strokeWidth="0.5" />
                  {/* Petal segments */}
                  <path d="M 0 0 L 0 -14 M 0 0 L 13 -5 M 0 0 L 8 11 M 0 0 L -8 11 M 0 0 L -13 -5" stroke="#4C340E" strokeWidth="1" opacity="0.4" />
                  <circle cx="0" cy="0" r="3.5" fill="#FFF1C5" /> {/* Stamen */}
                </g>
                <g transform="translate(20, -10) scale(0.65)">
                  <circle cx="0" cy="0" r="14" fill="url(#richGold)" stroke="#8A6328" strokeWidth="0.5" />
                  <path d="M 0 0 L 0 -14 M 0 0 L 13 -5 M 0 0 L 8 11 M 0 0 L -8 11 M 0 0 L -13 -5" stroke="#4C340E" strokeWidth="1" opacity="0.4" />
                  <circle cx="0" cy="0" r="3.5" fill="#FFF1C5" />
                </g>
                <g transform="translate(-15, -12) scale(0.55)">
                  <circle cx="0" cy="0" r="14" fill="url(#richGold)" stroke="#8A6328" strokeWidth="0.5" />
                  <path d="M 0 0 L 0 -14 M 0 0 L 13 -5 M 0 0 L 8 11 M 0 0 L -8 11 M 0 0 L -13 -5" stroke="#4C340E" strokeWidth="1" opacity="0.4" />
                  <circle cx="0" cy="0" r="3.5" fill="#FFF1C5" />
                </g>
              </g>
            </g>
          </svg>
        );

      // 6. 《飞鸟与果实》 - concept_bird_pin (HRD 2022亚军)
      case 'concept_bird_pin':
        return (
          <svg viewBox="0 0 400 400" className={className}>
            {gradients}
            <g filter="url(#softShadow)" transform="translate(0, -10)">
              {/* Luxurious Platinum Branches */}
              <path 
                d="M 90 290 Q 200 240 310 250" 
                fill="none" 
                stroke="url(#platinum)" 
                strokeWidth="5" 
                strokeLinecap="round" 
              />
              <path 
                d="M 200 255 Q 230 200 290 185" 
                fill="none" 
                stroke="url(#platinum)" 
                strokeWidth="3.5" 
                strokeLinecap="round" 
              />

              {/* Shimmering emerald leaves (沙弗莱石小碎叶) */}
              <path d="M 240 210 Q 255 195 250 190 Q 235 195 240 210 Z" fill="url(#turquoise)" opacity="0.9" />
              <path d="M 270 195 Q 285 180 280 175 Q 265 180 270 195 Z" fill="url(#turquoise)" opacity="0.9" />
              <path d="M 130 280 Q 140 265 135 260 Q 125 265 130 280 Z" fill="url(#turquoise)" opacity="0.9" />

              {/* Flying white bird wing background shadow */}
              <path 
                d="M 200 130 C 130 50 250 80 280 120 C 310 160 210 210 200 130 Z" 
                fill="#FFFFFF" 
                opacity="0.8" 
              />

              {/* Elegant white ivory wings (极细纹理雕刻白鸟) */}
              <g transform="translate(190, 140) rotate(-10)">
                {/* Back Wing */}
                <path 
                  d="M -5 -35 C -55 -115 5 -115 25 -75 C 35 -55 15 -35 -5 -35 Z" 
                  fill="url(#platinum)" 
                  stroke="#C0C0C0" 
                  strokeWidth="0.5" 
                />
                
                {/* Fore Wing with layered feathers */}
                <path 
                  d="M 0 0 C -75 -95 15 -115 45 -65 C 65 -35 25 10 0 0 Z" 
                  fill="#FFFFFF" 
                  stroke="#E0E0E0" 
                  strokeWidth="0.8" 
                  filter="url(#softShadow)"
                />
                
                {/* Feathers slots */}
                <path d="M -15 -45 Q 15 -65 30 -50" fill="none" stroke="#E0E0E0" strokeWidth="1.5" />
                <path d="M -30 -60 Q 5 -80 20 -65" fill="none" stroke="#E0E0E0" strokeWidth="1.5" />
                <path d="M -45 -75 Q -5 -90 10 -75" fill="none" stroke="#E0E0E0" strokeWidth="1.5" />

                {/* Sparkling diamond lining along wings */}
                <path 
                  d="M -60 -75 Q 0 -85 35 -55" 
                  fill="none" 
                  stroke="#D2D2D2" 
                  strokeWidth="3.5" 
                  strokeDasharray="4,4" 
                  strokeLinecap="round" 
                />
              </g>

              {/* Flying bird head/beak holding the Royal Tanzanite stone */}
              <path d="M 175 145 Q 155 155 145 165 L 152 169 Z" fill="url(#platinum)" stroke="#9E9E9E" strokeWidth="0.5" />
              
              {/* Massive cushion tanzanite gemstone (18克拉皇家蓝坦桑石) */}
              <g transform="translate(140, 195) rotate(15)" filter="url(#goldGlow)">
                {/* Cushion outline */}
                <rect x="-35" y="-35" width="70" height="70" rx="18" fill="url(#tanzaniteBlue)" stroke="#E0E0E0" strokeWidth="1" />
                {/* Facets mesh */}
                <path d="M -35 -17 L 35 -17 M -35 17 L 35 17 M -17 -35 L -17 35 M 17 -35 L 17 35" stroke="#FFFFFF" strokeWidth="0.7" opacity="0.35" />
                <path d="M -35 -35 L -17 -17 L 17 -17 L 35 -35 M -35 35 L -17 17 L 17 17 L 35 35" stroke="#FFFFFF" strokeWidth="0.7" opacity="0.35" />
                <rect x="-17" y="-17" width="34" height="34" rx="8" fill="none" stroke="#FFFFFF" strokeWidth="1" opacity="0.45" />
                {/* Highlight glare */}
                <ellipse cx="-12" cy="-12" rx="14" ry="7" fill="#FFFFFF" opacity="0.25" transform="rotate(-30, -12, -12)" />
              </g>

              {/* Hanging pearls (天然白珍珠) */}
              <circle cx="210" cy="270" r="7" fill="#FFFFFF" stroke="#E0E0E0" strokeWidth="0.5" />
              <circle cx="210" cy="270" r="6" fill="url(#platinum)" opacity="0.3" />
              <circle cx="255" cy="278" r="5" fill="#FFFFFF" stroke="#E0E0E0" strokeWidth="0.5" />
            </g>
          </svg>
        );

      // 7. 《向阳生长》 - concept_sunflower (大学生钻石创意赛铜奖)
      case 'concept_sunflower':
        return (
          <svg viewBox="0 0 400 400" className={className}>
            {gradients}
            <g filter="url(#softShadow)">
              {/* Background elegant sweeping silver ribbons */}
              <path 
                d="M 60 220 Q 200 60 340 220" 
                fill="none" 
                stroke="url(#platinum)" 
                strokeWidth="4" 
                opacity="0.5" 
              />
              <path 
                d="M 90 260 Q 200 110 310 260" 
                fill="none" 
                stroke="url(#platinum)" 
                strokeWidth="2.5" 
                opacity="0.4" 
              />
              <path 
                d="M 120 300 Q 200 160 280 300" 
                fill="none" 
                stroke="url(#platinum)" 
                strokeWidth="1.5" 
                opacity="0.3" 
              />

              {/* Golden Sunflower Petals radiating (梵高向日葵锤揲金叶) */}
              <g transform="translate(200, 210)">
                {/* 16 petals with beautiful gold gradients */}
                {[...Array(16)].map((_, i) => {
                  const angle = (i * 360) / 16;
                  return (
                    <g key={i} transform={`rotate(${angle})`}>
                      <path 
                        d="M 0 -22 Q -12 -55 0 -85 Q 12 -55 0 -22" 
                        fill="url(#richGold)" 
                        stroke="#B38A3A" 
                        strokeWidth="0.7" 
                      />
                      <path 
                        d="M 0 -30 Q -6 -50 0 -70 Q 6 -50 0 -30" 
                        fill="#FFF1C5" 
                        opacity="0.5" 
                      />
                    </g>
                  );
                })}

                {/* Inner flower core layer */}
                <circle cx="0" cy="0" r="30" fill="url(#antiqueGold)" stroke="#6B4D1B" strokeWidth="1" />
                <circle cx="0" cy="0" r="28" fill="none" stroke="#FFF1C5" strokeWidth="1.5" strokeDasharray="3,3" />

                {/* Master faceted Fanta Orange Gemstone (5克拉星芒切割芬达石) */}
                <g filter="url(#goldGlow)">
                  <polygon 
                    points="0,-20 17,10 -17,10" 
                    fill="url(#fantaOrange)" 
                    stroke="#FF9100" 
                    strokeWidth="1" 
                  />
                  {/* Facet lines */}
                  <line x1="0" y1="-20" x2="0" y2="0" stroke="#FFFFFF" strokeWidth="1.2" opacity="0.4" />
                  <line x1="17" y1="10" x2="0" y2="0" stroke="#FFFFFF" strokeWidth="1.2" opacity="0.4" />
                  <line x1="-17" y1="10" x2="0" y2="0" stroke="#FFFFFF" strokeWidth="1.2" opacity="0.4" />
                  <polygon 
                    points="0,-8 7,4 -7,4" 
                    fill="none" 
                    stroke="#FFFFFF" 
                    strokeWidth="0.8" 
                    opacity="0.6" 
                  />
                </g>
              </g>
            </g>
          </svg>
        );

      // 8. 《浮光跃金》 - concept_floating_gold (蓝钻金波套组)
      case 'concept_floating_gold':
        return (
          <svg viewBox="0 0 400 400" className={className}>
            {gradients}
            <g filter="url(#softShadow)">
              {/* Outer wave frame of collar */}
              <path 
                d="M 100 120 C 100 240 300 240 300 120" 
                fill="none" 
                stroke="url(#tanzaniteBlue)" 
                strokeWidth="6" 
                strokeLinecap="round" 
              />
              {/* Inner high-contrast gold layering */}
              <path 
                d="M 120 135 C 120 220 280 220 280 135" 
                fill="none" 
                stroke="url(#richGold)" 
                strokeWidth="3.5" 
              />

              {/* Floating golden ripple plates radiating downwards (浮光金片) */}
              <g transform="translate(200, 190)">
                {/* 7 sculpted waves */}
                <path d="M -60 -20 Q -65 15 -62 30" fill="none" stroke="url(#antiqueGold)" strokeWidth="6" strokeLinecap="round" />
                <path d="M -40 -12 Q -45 25 -42 45" fill="none" stroke="url(#richGold)" strokeWidth="8" strokeLinecap="round" />
                <path d="M -20 -7 Q -22 35 -18 55" fill="none" stroke="url(#antiqueGold)" strokeWidth="10" strokeLinecap="round" />
                <path d="M 0 -5 Q 0 40 5 65" fill="none" stroke="url(#richGold)" strokeWidth="12" strokeLinecap="round" />
                <path d="M 20 -7 Q 22 35 18 55" fill="none" stroke="url(#antiqueGold)" strokeWidth="10" strokeLinecap="round" />
                <path d="M 40 -12 Q 45 25 42 45" fill="none" stroke="url(#richGold)" strokeWidth="8" strokeLinecap="round" />
                <path d="M 60 -20 Q 65 15 62 30" fill="none" stroke="url(#antiqueGold)" strokeWidth="6" strokeLinecap="round" />
              </g>

              {/* Shimmering Blue Diamonds dotted along ripples */}
              <circle cx="140" cy="180" r="4.5" fill="url(#tanzaniteBlue)" stroke="#FFFFFF" strokeWidth="1" />
              <circle cx="165" cy="195" r="5" fill="url(#tanzaniteBlue)" stroke="#FFFFFF" strokeWidth="1" />
              <circle cx="202" cy="235" r="6" fill="url(#tanzaniteBlue)" stroke="#FFFFFF" strokeWidth="1" />
              <circle cx="235" cy="195" r="5" fill="url(#tanzaniteBlue)" stroke="#FFFFFF" strokeWidth="1" />
              <circle cx="260" cy="180" r="4.5" fill="url(#tanzaniteBlue)" stroke="#FFFFFF" strokeWidth="1" />

              {/* Sparkle highlights */}
              <path d="M 202 225 L 202 245 M 192 235 L 212 235" stroke="#FFFFFF" strokeWidth="1" opacity="0.8" />
            </g>
          </svg>
        );

      // 9. 《龙腾》 - concept_dragon (书法金草书龙胸针)
      case 'concept_dragon':
        return (
          <svg viewBox="0 0 400 400" className={className}>
            {gradients}
            <g filter="url(#softShadow)" transform="translate(10, 0)">
              {/* Sweeping elegant brush calligraphy cursive "龙" line */}
              <path 
                d="M 120 130 
                   Q 150 90 220 95 
                   T 260 140 
                   Q 260 210 180 230 
                   T 140 300 
                   Q 170 330 250 280 
                   T 290 190" 
                fill="none" 
                stroke="url(#richGold)" 
                strokeWidth="12" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              />
              
              {/* Inner highlight core to make it look highly polished 3D cylindrical gold */}
              <path 
                d="M 120 130 
                   Q 150 90 220 95 
                   T 260 140 
                   Q 260 210 180 230 
                   T 140 300 
                   Q 170 330 250 280 
                   T 290 190" 
                fill="none" 
                stroke="#FFF1C5" 
                strokeWidth="3.5" 
                strokeLinecap="round" 
                opacity="0.65" 
                filter="blur(0.5px)"
              />

              {/* Luminous seawater white pearl nested securely inside top cursive loop (大溪地海水珍珠) */}
              <g transform="translate(245, 125)">
                {/* 3D Pearl render using radial gradient */}
                <circle cx="0" cy="0" r="14" fill="url(#platinum)" stroke="#D2D2D2" strokeWidth="0.5" />
                <circle cx="0" cy="0" r="14" fill="url(#richGold)" opacity="0.12" /> {/* Subtle golden luster */}
                <circle cx="-4" cy="-4" r="3" fill="#FFFFFF" opacity="0.8" filter="blur(0.5px)" /> {/* Pearl reflection highlight */}
              </g>

              {/* Secure golden pin support points underneath (structural detail) */}
              <circle cx="130" cy="125" r="2" fill="#8A6328" />
              <circle cx="280" cy="205" r="2" fill="#8A6328" />
            </g>
          </svg>
        );

      // Default: Clean artistic placeholders
      default:
        return (
          <svg viewBox="0 0 400 400" className={className}>
            {gradients}
            <circle cx="200" cy="200" r="80" fill="url(#richGold)" opacity="0.1" stroke="url(#richGold)" strokeWidth="1" />
            <circle cx="200" cy="200" r="40" fill="none" stroke="url(#richGold)" strokeWidth="1.5" strokeDasharray="5,5" />
            <path d="M 150 200 L 250 200 M 200 150 L 200 250" stroke="url(#richGold)" strokeWidth="1" opacity="0.3" />
            <text x="200" y="205" textAnchor="middle" fill="#B38A3A" fontSize="14" fontFamily="monospace" letterSpacing="2">JEWELRY</text>
          </svg>
        );
    }
  };

  const [uploadedImage, setUploadedImage] = useState<string | null>(() => {
    try {
      return localStorage.getItem(`uploaded-jewelry-image-${id}`);
    } catch (e) {
      return null;
    }
  });
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const processFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('请选择有效的图片文件！');
      return;
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      if (result) {
        setUploadedImage(result);
        try {
          localStorage.setItem(`uploaded-jewelry-image-${id}`, result);
        } catch (err) {
          console.warn('LocalStorage quota exceeded or unavailable:', err);
        }
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const triggerUpload = () => {
    fileInputRef.current?.click();
  };

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    setUploadedImage(null);
    try {
      localStorage.removeItem(`uploaded-jewelry-image-${id}`);
    } catch (err) {}
  };

  return (
    <div 
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`relative ${aspectClass || 'aspect-square'} w-full h-full flex items-center justify-center bg-stone-50/50 rounded-lg overflow-hidden border border-stone-100 transition-all duration-500 group/illustration ${
        isDragging ? 'border-amber-500 bg-amber-50/10' : ''
      } ${interactive ? 'hover:scale-[1.02] hover:bg-white hover:border-stone-200' : ''}`}
    >
      {/* Hidden file input */}
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileChange} 
        accept="image/*" 
        className="hidden" 
      />

      {uploadedImage ? (
        <div className="relative w-full h-full flex items-center justify-center">
          <img 
            src={uploadedImage} 
            alt="Uploaded Illustration" 
            className="w-full h-full object-contain p-2"
            referrerPolicy="no-referrer"
          />
          {/* Action buttons on top of uploaded image */}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/illustration:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
            <button 
              onClick={triggerUpload}
              className="px-4 py-2 bg-white hover:bg-amber-50 text-stone-900 text-xs font-semibold uppercase tracking-wider rounded-full shadow-md flex items-center gap-1.5 transition-all duration-200 cursor-pointer border border-stone-200"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>更换图片</span>
            </button>
            <button 
              onClick={handleRemove}
              className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-xs font-semibold uppercase tracking-wider rounded-full shadow-md flex items-center gap-1.5 transition-all duration-200 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>重置</span>
            </button>
          </div>
        </div>
      ) : (
        <>
          {drawPiece()}
          {/* Subtle Hover overlay to upload image */}
          <div 
            onClick={triggerUpload}
            className="absolute inset-0 bg-stone-950/40 opacity-0 group-hover/illustration:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-2 cursor-pointer"
          >
            <div className="h-10 w-10 bg-white/90 rounded-full flex items-center justify-center shadow border border-stone-200/50 transform translate-y-2 group-hover/illustration:translate-y-0 transition-all duration-300">
              <Camera className="w-5 h-5 text-amber-800" />
            </div>
            <span className="text-[11px] font-medium text-white tracking-widest uppercase mt-1 transform translate-y-2 group-hover/illustration:translate-y-0 transition-all duration-300">
              点击或拖拽上传实物图
            </span>
          </div>
        </>
      )}

      {/* Upload active dragging overlay */}
      {isDragging && (
        <div className="absolute inset-0 bg-amber-50/90 backdrop-blur-sm border-2 border-dashed border-amber-600 flex flex-col items-center justify-center gap-2 z-25">
          <Upload className="w-10 h-10 text-amber-700 animate-bounce" />
          <span className="text-xs font-semibold text-amber-800 tracking-widest uppercase">
            松开鼠标上传图片
          </span>
        </div>
      )}
    </div>
  );
};
