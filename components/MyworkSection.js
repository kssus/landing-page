import Image from 'next/image';

export default function MyworkSection() {
  return (
    <section id="mywork" className="section">
      <div className="section__container">
        <article className="complex_plan">
          <h2>에버랜드 테마파크같은 환상적인 조경</h2>
          <p>
            에버랜드 테마파크 팀이 참여한 <br />
            플로팅 아일랜드와 티하우스가 함께하는 해링턴라운지, <br />
            라운드형 조형 폰드와 캐스켸이드의 역동적인 수경조경 해링턴플라자와
            아뜰리에
          </p>
          <div className="theme_plan">
            <Image
              src="/img/plan1.jpg"
              alt="단지 조경 계획 1"
              className="plan1"
              width={800}
              height={500}
            />
            <Image
              src="/img/plan2.jpg"
              alt="단지 조경 계획 2"
              className="plan2"
              width={800}
              height={500}
            />
          </div>
          <h3>로스트밸리</h3>
          <p>아이들의 상상력과 모험심을 키우는 에버랜드형 놀이공간</p>
          <h3>워터그라운드</h3>
          <p>워터건, 워터터널 등 다양한 놀이요소가 함께하는 물테마놀이터</p>
          <h3>셀티스가든</h3>
          <p>이색적인 팽나무숲 자연환경 그늘 아래에서 휴식할 수 있는 공간</p>
        </article>
      </div>
    </section>
  );
}
