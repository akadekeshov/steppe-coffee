import { useEffect, useMemo, useState } from 'react';

const introText =
  'Steppe Coffee - городской кофейный проект с сильным комьюнити-потенциалом и фокусом на живое общение. В рамках первого этапа мы пересобрали визуальный язык бренда, усилили характер и атмосферу Steppe Coffee, а также заложили единую логику для дальнейшего развития контента и коммуникаций. Это позволило бренду выглядеть цельно и узнаваемо во всех точках контакта с аудиторией.';

const followUpText =
  'После завершения этого этапа клиент перешел на пакет Cycle - формат ежемесячного сопровождения, в рамках которого мы продолжаем развивать проект, усиливать комьюнити и последовательно масштабировать коммуникацию на базе обновленного визуального и смыслового фундамента.';

const followUpTextTwo =
  'Мы взяли на себя работу с контентом, визуальной подачей, печатными материалами и офлайн-активностями, а также участвовали в оформлении интерьера кофейни, чтобы пространство и коммуникация работали как единое целое.';

const smmText =
  'В рамках SMM мы выстроили регулярное присутствие бренда в Instagram и TikTok, переработали подачу контента и сделали акцент на живые форматы. В сентябре, несмотря на просадку охватов относительно предыдущего периода, нам удалось сохранить активность аудитории и зафиксировать рост подписчиков на 9% по сравнению с августом. Этот этап стал диагностическим: мы протестировали форматы и выявили, что наибольшую вовлеченность дают визуальные посты и контент с офлайн-жизнью кофейни.';

const octoberText =
  'Мы усилили стратегию и сместили фокус в сторону Reels и сторис, а также более плотной связки онлайна и офлайна. Результат - резкий рост ключевых метрик: охваты аккаунта выросли на 125,3%, действия в профиле - на 6,3%, посещения профиля - на 8,4%. Прирост подписчиков за месяц составил почти 12% по сравнению с концом сентября. Это подтвердило, что выбранная модель контента и темп публикаций начали работать системно.';

const communityText =
  'Отдельным направлением стала работа с комьюнити. Мы не просто анонсировали мероприятия, а выстраивали вокруг Steppe Coffee точки притяжения. За период сотрудничества были восстановлены связи с уже существующими сообществами и привлечены новые - SpacED, Language Mixer, Bookclub Almaty. В кофейне прошел арт-мастер-класс, который усилил офлайн-трафик и стал контентной опорой для социальных сетей. Такой формат позволил бренду выйти за рамки «кофейни» и закрепиться как городское пространство для встреч и идей.';

const printText =
  'Дополнительно мы занимались дизайном печатных материалов и оформлением интерьера, чтобы визуальный язык бренда был последовательно представлен и в цифровой среде, и в физическом пространстве. Это усилило узнаваемость и связало коммуникацию в соцсетях с реальным опытом гостей.';

const summaryText =
  'Итог работы с Steppe Coffee: Социальные сети стали отражением жизни кофейни, офлайн-мероприятия начали работать как инструмент привлечения и удержания аудитории, а бренд получил понятную и устойчивую коммуникационную модель, которую можно масштабировать дальше.';

const interiorNames = [
  'Property 1=Component 151.jpg',
  'Property 1=Component 152.jpg',
  'Property 1=Component 153.jpg',
  'Property 1=Component 154.jpg',
  'Property 1=Component 155.jpg',
  'Property 1=Component 156.jpg',
  'Property 1=Component 157.jpg',
  'Property 1=Component 158.jpg',
];

const posterNames = ['афиша1.png', 'афиша2.png'];

const printNames = [
  'Property 1=Group 1.png',
  'Property 1=Group 2.png',
  'Property 1=Group 3.png',
  'Property 1=Group 4.png',
];

const variantNames = [
  'Property 1=Variant1.png',
  'Property 1=Variant2.png',
  'Property 1=Variant3.png',
  'Property 1=Variant4.png',
  'Property 1=Variant5.png',
];

const fileNames = [
  'Property 1=file-001.png',
  'Property 1=file-008.png',
  'Property 1=file-009.png',
  'Property 1=file-010.png',
  'Property 1=file-012.png',
];

function IntroSection() {
  const [interiorIndex, setInteriorIndex] = useState(0);
  const interiorFrames = useMemo(
    () => interiorNames.map((name) => `/steppe/${encodeURI(name)}`),
    [],
  );

  const [posterIndex, setPosterIndex] = useState(0);
  const posterFrames = useMemo(
    () => posterNames.map((name) => `/steppe/${encodeURI(name)}`),
    [],
  );

  const [printIndex, setPrintIndex] = useState(0);
  const printFrames = useMemo(
    () => printNames.map((name) => `/steppe/${encodeURI(name)}`),
    [],
  );

  const [variantIndex, setVariantIndex] = useState(0);
  const variantFrames = useMemo(
    () => variantNames.map((name) => `/steppe/${encodeURI(name)}`),
    [],
  );

  const [fileIndex, setFileIndex] = useState(0);
  const fileFrames = useMemo(
    () => fileNames.map((name) => `/steppe/${encodeURI(name)}`),
    [],
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setInteriorIndex((prev) => (prev + 1) % interiorFrames.length);
    }, 1600);
    return () => clearInterval(interval);
  }, [interiorFrames.length]);

  useEffect(() => {
    const interval = setInterval(() => {
      setPosterIndex((prev) => (prev + 1) % posterFrames.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [posterFrames.length]);

  useEffect(() => {
    const interval = setInterval(() => {
      setPrintIndex((prev) => (prev + 1) % printFrames.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [printFrames.length]);

  useEffect(() => {
    const interval = setInterval(() => {
      setVariantIndex((prev) => (prev + 1) % variantFrames.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [variantFrames.length]);

  useEffect(() => {
  const interval = setInterval(() => {
    setFileIndex((prev) => (prev + 1) % fileFrames.length);
  }, 1500);
     return () => clearInterval(interval);
      }, [fileFrames.length]);
        useEffect(() => {
            const elements = document.querySelectorAll('.reveal');
            const observer = new IntersectionObserver(
              (entries) => {
              entries.forEach((entry) => {
              if (entry.isIntersecting) {
                                  entry.target.classList.add('is-visible');
                                          observer.unobserve(entry.target);
                                                  }
                                                        });
                                                            },
                                                                  { threshold: 0.2 },
                                                                    );
                                                                        elements.forEach((el) => observer.observe(el));
                                                                            return () => observer.disconnect();  }, []);
  const backGradient = useMemo(
    () => `url(${encodeURI('/steppe/фон.png')})`,
    [],
  );

  return (
    <section
      className="w-full overflow-hidden rounded-t-[40px] rounded-b-[40px]"
      style={{
        backgroundImage: backGradient,
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="px-4 py-10 md:px-10 md:py-12">
        <div className="rounded-[28px] p-6 md:p-10">
          <div className="mx-auto max-w-[1400px]">
            <div className="grid grid-cols-1 items-center gap-10 md:flex items-center md:gap-10">
              <div className="w-full rounded-2xl border border-white/70 bg-white/30 p-6 backdrop-blur-sm md:flex-1 md:p-8">
                <h2 className="mb-3 text-base font-semibold uppercase tracking-wide text-black/80 md:text-lg">
                  Steppe Coffee
                </h2>
                <p className="text-sm leading-relaxed text-black/80 md:text-base">
                  {introText}
                </p>
              </div>

              <div className="flex justify-center md:shrink-0 md:justify-end">
                <div className="w-[360px] rounded-2xl border border-white/70 bg-[#f7efc9] p-6 text-center lg:w-[400px]">
                  <video
                    className="w-full aspect-[9/16] rounded-2xl object-cover"
                    src={encodeURI('/steppe/какойтысайгак.mp4')}
                    autoPlay
                    loop
                    muted
                    playsInline
                  />
                </div>
              </div>
            </div>
          </div>





          <div className="reveal mt-10 grid gap-6 grid-cols-2">
            <div>
              <h3 className="mb-4 text-center text-2xl font-semibold uppercase tracking-[0.2em] text-black/70">
                до
              </h3>
              <div className="rounded-[24px] border border-white/60 bg-white/30 p-4 shadow-sm">
                <img
                  src={encodeURI('/steppe/до.png')}
                  alt="До"
                  className="h-full w-full rounded-[18px] object-cover"
                />
              </div>
            </div>

            <div>
              <h3 className="mb-4 text-center text-2xl font-semibold uppercase tracking-[0.2em] text-black/70">
                после
              </h3>
              <div className="rounded-[24px] border border-white/60 bg-white/30 p-4 shadow-sm">
                <img
                  src={encodeURI('/steppe/после.png')}
                  alt="После"
                  className="h-full w-full rounded-[18px] object-cover"
                />
              </div>
            </div>
          </div>

          <div className="reveal mt-10 grid gap-6 grid-cols-[0.9fr,1.1fr] items-stretch">
            <div className="overflow-hidden rounded-[28px]">
              <img
                src={encodeURI('/steppe/телефон.png')}
                alt="Visual"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="grid h-full grid-rows-[auto,auto,1fr] gap-5">
              <div
                className="
                  rounded-3xl border border-white/70 bg-white/30
                  p-6 md:p-7
                  text-base md:text-lg
                  leading-relaxed md:leading-loose
                  text-black/85
                "
              >
                {followUpText}
              </div>

              <div
                className="
                  rounded-3xl border border-white/70 bg-white/30
                  p-6 md:p-7
                  text-base md:text-lg
                  leading-relaxed md:leading-loose
                  text-black/85
                "
              >
                {followUpTextTwo}
              </div>

              <div className="overflow-hidden rounded-3xl">
                <img
                  src={encodeURI('/steppe/steppe-1.png')}
                  alt="steppe-1"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-2">
              <div className="relative left-1/2 right-1/2 -mx-[50vw] w-screen max-w-none">
                <div className="overflow-hidden rounded-[32px]">
                  <img
                    src={interiorFrames[interiorIndex]}
                    alt="Интерьер"
                    className="h-[520px] w-full object-cover md:h-[640px]"
                  />
                </div>
              </div>

              <div className="relative left-1/2 right-1/2 -mx-[50vw] mt-5 w-screen max-w-none px-0">
                <div className="grid grid-cols-2 gap-6 px-0">
                  <div className="h-[420px] overflow-hidden rounded-[28px] border border-white/70 bg-white/30 md:h-[520px]">
                    <img
                      src={encodeURI('/steppe/шоппер.png')}
                      alt="Шоппер"
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="h-[420px] overflow-hidden rounded-[28px] border border-white/70 bg-white/30 md:h-[520px]">
                    <img
                      src={encodeURI('/steppe/sign.png')}
                      alt="Sign"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>


          <div className="reveal mt-10 grid grid-cols-1 gap-6 md:grid-cols-5 items-stretch">
            <div className="min-w-0 md:col-span-3 flex flex-col gap-5">
              
              <div
                className="
                  rounded-3xl
                  border border-white/60
                  bg-white/30
                  p-6 md:p-7
                  text-base md:text-lg
                  leading-relaxed md:leading-loose
                  text-black/85
                  backdrop-blur-sm
                "
              >
                {smmText}
              </div>

              <div className="overflow-hidden rounded-3xl">
                <img
                  src={encodeURI('/steppe/просмотры1.png')}
                  alt="Просмотры"
                  className="
                    w-full
                    aspect-[16/9]
                    object-cover
                  "
                />
              </div>
            </div>

            <div className="min-w-0 md:col-span-2 flex items-center justify-center">
              <img
                src={encodeURI('/steppe/тел.png')}
                alt="Телефон SMM"
                className="w-full max-w-[420px] md:max-h-[560px] object-contain"
              />
            </div>
          </div>

          
          <div className="reveal mt-10 grid gap-6 md:grid-cols-5 items-stretch md:min-h-[320px]">
            <div className="min-w-0 md:col-span-2">
              <div
                className="
                  h-full
                  flex
                  items-center
                  justify-center
                  rounded-2xl
                  border border-white/70
                  bg-white/30
                  p-6 md:p-7
                  text-base md:text-lg
                  leading-relaxed md:leading-loose
                  text-black/85
                  text-center
                ">
                {octoberText}
              </div>

            </div>
            <div className="min-w-0 md:col-span-3">
              <div className="h-full overflow-hidden rounded-3xl ">
                <img
                  src={encodeURI('/steppe/просмотры2.png')}
                  alt="Просмотры Октябрь"
                  className="block h-full w-full object-contain"
                />
              </div>
            </div>
          </div>


          <div className="reveal mt-10 grid gap-6 md:grid-cols-12 items-center">
            <div className="min-w-0 overflow-hidden rounded-[24px] md:col-span-5">
              <img
                src={posterFrames[posterIndex]}
                alt="Афиша"
                className="h-full  rounded-[24px] object-cover md:h-[520px]"
              />
            </div>
            <div className="min-w-0 rounded-3xl border border-white/70 bg-white/30 p-6 text-base leading-relaxed text-black/85 md:col-span-7 md:p-7 md:text-lg md:leading-loose">
              {communityText}
            </div>
          </div>


          <div className="reveal mt-10 grid gap-6 md:grid-cols-12 items-center">
            <div className="min-w-0 rounded-2xl border border-white/70 bg-white/30 p-5 text-sm leading-relaxed text-black/80 md:col-span-7 md:p-6 md:text-base">
              {printText}
            </div>

            <div className="min-w-0 overflow-hidden rounded-[24px] md:col-span-5">
              <img
                src={printFrames[printIndex]}
                alt="Печатные материалы"
                className="h-full w-full rounded-[24px] object-contain"
              />
            </div>
          </div>


          <div className="reveal mt-10 grid gap-6 grid-cols-2">
            <div className="overflow-hidden rounded-[24px] border border-white/70 bg-white/30">
              <img
                src={encodeURI('/steppe/стикер.jpg')}
                alt="Стикеры"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-[24px] border border-white/70 bg-white/30">
              <img
                src={variantFrames[variantIndex]}
                alt="Варианты"
                className="h-full w-full object-contain"
              />
            </div>
          </div>

          <div className="reveal mt-10 rounded-[24px] border border-white/70  p-6 text-center text-sm leading-relaxed text-black/80 md:p-8 md:text-base">
            <h3 className="mb-3 text-2xl font-semibold uppercase tracking-[0.2em] text-black/70">
              Итоги
            </h3>
            <p>{summaryText}</p>
          </div>

          <div className="reveal mt-10 overflow-hidden rounded-[24px] border border-white/70 bg-white/30">
            <img
              src={fileFrames[fileIndex]}
              alt="Steppe files"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default IntroSection;



