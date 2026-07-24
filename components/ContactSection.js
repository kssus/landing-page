import Image from 'next/image';

export default function ContactSection() {
  return (
    <section id="contact" className="section">
      <div className="section__container">
        <div className="contact__content">
          <Image
            src="/img/white_logo.png"
            className="white-logo"
            alt="로고"
            width={220}
            height={38}
          />
          <h2>풍무 해링턴플레이스</h2>
          <div className="contact__link">
            <a href="#" aria-label="GitHub">
              <i className="fa-brands fa-github" />
            </a>
            <a href="#" aria-label="LinkedIn">
              <i className="fa-brands fa-linkedin" />
            </a>
          </div>
          <p className="contact__rights">
            2026 Dream Coding - All rights reserved
          </p>
        </div>
      </div>
      <div className="phone_box">
        <div className="phone_icon">
          <i className="fa-solid fa-phone fa-lg" />
        </div>
        <span className="phone_content">문의 및 방문예약</span>
      </div>
    </section>
  );
}
