import Image from 'next/image';

export default function AppendixSection() {
  return (
    <section id="appendix" className="section">
      <div className="section__container">
        <Image
          className="location"
          src="/img/location.jpg"
          alt="입지 안내"
          width={1200}
          height={800}
        />
      </div>
    </section>
  );
}
