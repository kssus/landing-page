'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function HomeSection() {
  const [showPopup, setShowPopup] = useState(true);

  return (
    <section id="home" className="section">
      <div className="main__img" id="main__img">
        <div className="main__imgItem" />
      </div>
      <div className="section__container">
        <div className="home__content">
          <h2 className="home__description">
            서울 지하철 5호선 연장 예타 통과, <br />
            더블 역세권 대단지 프리미엄
          </h2>
          <h1 className="home__title">풍무 해링턴플레이스</h1>
        </div>
        {showPopup && (
          <div className="popup__contact">
            <Image
              src="/img/meta-story.png"
              alt="메타 스토리"
              width={400}
              height={300}
            />
            <button
              type="button"
              className="btn-close"
              onClick={() => setShowPopup(false)}
            >
              창 닫기 ×
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
