import Image from 'next/image';

const ENVIRONMENTS = [
  {
    image: '/img/premium_2.jpg',
    title: '베스트 교육',
    description: (
      <>
        학업성취도 높은 단지 앞 <br />
        양도중, 도보권 풍무초,
        <br />
        인근 김포고, 사우고 등 김포 명문학군
        <br />
        접근성 양호한 유명 학원가
      </>
    ),
  },
  {
    image: '/img/premium_1.jpg',
    title: '서울 접근성',
    description: (
      <>
        서울 지하철 5호선 연장 예타 확정
        <br />
        더욱 가까워지는 서울 교통망,
        <br />
        최상 수혜지, 풍무 역세권
      </>
    ),
  },
  {
    image: '/img/premium_3.jpg',
    title: '생활 인프라',
    description: (
      <>
        이마트 트레이더스, 홈플러스, CGV, 풍무 국민체육센터
        <br />
        풍무도서관, 인하대학교 김포메디컬캠퍼스(예정) 등
        <br />
        다양한 생활 인프라, 풍부한 편의시설을 도보 이용
      </>
    ),
  },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="section">
      <div className="section__container">
        <article className="premium">
          <h3>메리트 분석</h3>
          <h2>풍무 해링턴플레이스 프리미엄</h2>
          <p>
            계약금 3천만 원으로 내 집 마련 기회 !
            <br />
            계약금 5% 납부로 2028년 8월 입주까지 간다 !!
            <br />
            비규제지역 자금부담 끝~~
          </p>
          <div className="about__environment">
            {ENVIRONMENTS.map((env) => (
              <div key={env.title} className="environment">
                <div className="environment__icon">
                  <Image
                    className="env__img"
                    src={env.image}
                    alt={env.title}
                    width={200}
                    height={200}
                  />
                </div>
                <h3 className="environment__title">{env.title}</h3>
                <p className="environment__description">{env.description}</p>
              </div>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}
