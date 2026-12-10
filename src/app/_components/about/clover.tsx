'use client';

import { useRef } from 'react';
import { BotAvatar } from 'bot-avatars';
import { useLanguage } from '../language-provider';
import { usePageMotion } from '../motion/motion';

export default function Clover() {
  const avatar = useRef<HTMLCanvasElement>(null);
  const { t } = useLanguage();
  const { paused } = usePageMotion();

  return (
    <button
      type="button"
      className="about-clover"
      aria-label={t('Say hello to Clover')}
      disabled={paused}
      onClick={(event) => {
        // Native button activation also lets keyboard users greet the canvas avatar.
        if (event.target === event.currentTarget) avatar.current?.click();
      }}
    >
      <BotAvatar
        ref={avatar}
        type="clover"
        size={88}
        color="#b5cfb5"
        ink="#253b2e"
        brightness={1}
        saturation={1}
        shading="fabric"
        theme="auto"
        speed={0.8}
        turn={0.3}
        jumpEvery={0}
        jumpHeight={14}
        jumpSpin={0}
        jumpStretch={0.3}
        seed={0.42}
        paused={paused}
        interactive={!paused}
        role="presentation"
        aria-hidden="true"
        style={{ pointerEvents: 'none' }}
      />
    </button>
  );
}
