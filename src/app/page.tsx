import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { company, contact, site } from "@/lib/site";
import { FadeInUp, StaggerContainer, HeroBackground } from "@/components/animations";
import FixedCTA from "@/components/FixedCTA";
import PvPlayer from "@/components/PvPlayer";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

const services = [
  {
    num: "01",
    title: "ツナゲル",
    video: "/videos/service-01.mp4",
    teaser: "採るだけでは、終わらせない。企業と人財の「本当の出会い」をつくる採用支援。",
  },
  {
    num: "02",
    title: "Singメディア",
    video: "/videos/service-03.mp4",
    teaser: "届けたい想いを、届くカタチに。企業の魅力を最大化する情報発信支援。",
  },
];

const naming = [
  {
    word: "Sing",
    title: "想いを響かせる",
    teaser: "一人ひとりが持つ理念や想いを社会へ届け、共感を生み、新たな価値へとつなげる。",
  },
  {
    word: "Story",
    title: "物語を紡ぐ",
    teaser: "企業が歩んできた軌跡と未来への想いを、一つのストーリーとして形にする。",
  },
  {
    word: "Start",
    title: "未来を始める",
    teaser: "一つの出会い、一つの挑戦が、新しい未来を切り拓く最初の一歩になる。",
  },
];

const initiatives = [
  {
    id: "initiative-01",
    category: "SDGs",
    title: "地域店舗・SDGs・地方創生への取り組み",
    description: "地域の持続可能な発展を目指し、企業と地域をつなぐ活動を推進しています。",
    image: "/images/initiative-01.jpg",
  },
  {
    id: "initiative-02",
    category: "Education",
    title: "若者のキャリア教育支援",
    description: "大学での特別セミナー登壇など、次世代の人財育成に取り組んでいます。",
    image: "/images/initiative-02.jpg",
  },
  {
    id: "initiative-03",
    category: "Community",
    title: "地域店舗・団体との連携",
    description: "商工会議所を通じた情報発信など、地域企業のネットワークを強化しています。",
    image: "/images/initiative-04.jpg",
  },
];

// 取引先ロゴの代替テキスト（ファイル名 → 社名）。ロゴを追加したらここにも社名を追加する
const logoAlts: Record<string, string> = {
  "T1R_edited.png": "トヨタ紡織",
  "コベルク.png": "コベルク",
  "会社ロゴpng (1).png": "マルトモ",
  "23.png": "バッファロー",
  "ジャパンエレベーター.PNG": "ジャパンエレベーターサービス（jes）",
  "企業ロゴ (35).png": "オークマ",
  "東洋樹脂ロゴ.png": "東洋樹脂",
  "企業ロゴ (26) (1).png": "長尾工業",
  "企業ロゴ (24) (1).png": "キムラユニティー",
  "一榮工業ロゴ.png": "一榮工業",
  "作成用 (2).png": "フライ・トップ",
  "1.jpg": "ゆめスタ",
  "17.png": "MARUEI",
  "18.png": "オリエントサービス",
  "19.png": "CONFEX GROUP",
  "24.png": "ユアサ商事",
  "26.png": "加藤産業",
  "尾北ロゴ_edited_edited.png": "尾北",
  "サンキョーヒカリロゴ.png": "サンキョーヒカリ",
  "新光機器ロゴ.png": "新光機器",
  "axa_logo.png": "アクサ生命",
  "27.png": "愛北産業",
  "28.png": "サカイナゴヤ",
  "29.png": "さとう建設",
  "30.png": "江南コンクリート工業",
  "竹内金型-Photoroom.png": "竹内金型製作所",
  "31.png": "ティーエヌ製作所",
  "32.png": "水谷運輸倉庫",
  "37.png": "竹内モールド",
  "logo_header01.png": "MAX Industry Corporation",
  "ワールドケミカル.png": "ワールドケミカル技研",
  "unnamed (1).jpg": "オフィス岩本",
  "企業ロゴ (27) (1).png": "ナカキ食品",
  "logo-mini-Photoroom.png": "小菱屋",
  "ゆめスタパートナーロゴ（テッペンパン）.png": "テッペンパン",
  "アイコン - 洞口克己.jpg": "テクノシンエイ",
  "稲沢機械製作所ロゴ.png": "稲沢機械製作所",
  "ゆめスタパートナーロゴ（市邨高校）.png": "学校法人市邨学園",
  "ゆめスタパートナーロゴ（国際交流音楽祭実行委員会）.png": "国際交流音楽祭実行委員会",
  "カネハチロゴ.png": "カネハチ",
  "吉澤工業ロゴ.png": "吉澤工業",
  "ゆめスタパートナーロゴ（石川深雪）.png": "素敵コンシェルジュ 石川深雪",
  "ゆめスタパートナーロゴ（モヒカン先生）.png": "愛の知から",
  "鰻処まえのロゴ.jpg": "鰻処 まえの",
};

export default function Home() {
  return (
    <main>
      {/* Section 1: Hero - fixed so next section scrolls over it */}
      <HeroBackground className="fixed inset-0 h-screen flex items-end bg-navy overflow-hidden z-0">
        {/* Background Video */}
        <div className="absolute inset-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src="/videos/hero-top.mp4" type="video/mp4" />
          </video>
        </div>

        {/* Sing text - bottom center */}
        <div className="relative z-10 w-full text-center" style={{ lineHeight: 0.85 }}>
          <h1
            className="text-white block"
            style={{
              fontFamily: "'Dela Gothic One', sans-serif",
              fontSize: "clamp(100px, 20vw, 270px)",
              letterSpacing: "0.02em",
              textTransform: "none",
              lineHeight: 0.8,
              marginBottom: "clamp(40px, 6vw, 80px)",
              transform: "scaleY(0.82)",
              transformOrigin: "bottom center",
            }}
          >
            Sing
            <span className="sr-only">株式会社Sing｜愛知県春日井市の採用支援・ブランディング</span>
          </h1>
        </div>
      </HeroBackground>

      {/* Spacer for fixed hero */}
      <div style={{ height: "100vh" }} />

      {/* Section 2: Mission */}
      <section className="relative z-10 bg-accent" style={{ padding: "120px 0 100px" }}>
        <div className="mx-auto px-5" style={{ maxWidth: "780px" }}>
          <h2
            className="text-center font-bold text-white mb-9"
            style={{
              fontSize: "clamp(28px, 5vw, 80px)",
              whiteSpace: "nowrap",
              lineHeight: 1.4,
              fontStyle: "italic",
              maxWidth: "none",
              marginLeft: "calc(-50vw + 50%)",
              marginRight: "calc(-50vw + 50%)",
            }}
          >
            人が輝けば、企業は続く。
          </h2>
          <p
            className="text-center text-white/90 font-bold"
            style={{
              fontSize: "clamp(18px, 2.5vw, 22px)",
              lineHeight: 2.0,
              marginBottom: "40px",
            }}
          >
            企業は、人によってつくられ、
            <br />
            働く人たちの想いによって次の世代へと続いていきます。
            <br />
            <br />
            しかし今、深刻な人手不足が続き、
            <br />
            採用しても、人が定着しない。育てても、活躍の場がない。
            <br />
            その課題の本質は、採用の「その先」にあると私たちは考えます。
            <br />
            <br />
            だから私たちは、
            <br />
            採用・定着・活躍を、一気通貫で。
          </p>
          <div className="flex items-center justify-center gap-6">
            <Link
              href="/message"
              className="inline-flex items-center gap-6 text-white group"
            >
              <span className="text-[18px] font-bold tracking-wide">MESSAGE</span>
              <span
                className="flex items-center justify-center rounded-full bg-white group-hover:scale-105 transition-transform"
                style={{ width: "80px", height: "80px" }}
              >
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#C41E2F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Section 2.4: Origin / 社名の由来 */}
      <section className="relative z-10" style={{ backgroundColor: "#F5F1EB", padding: "120px 0" }}>
        <div className="mx-auto px-5" style={{ maxWidth: "1000px" }}>
          <FadeInUp>
            <div style={{ marginBottom: "72px" }}>
              <p
                className="text-accent"
                style={{
                  fontSize: "clamp(18px, 2.4vw, 24px)",
                  fontFamily: "'Anton', sans-serif",
                  letterSpacing: "0.12em",
                  lineHeight: 1,
                  marginBottom: "18px",
                }}
              >
                Sing PROMOTION VIDEO
              </p>
              <PvPlayer
                src="/videos/sing_pv.mp4"
                poster="/images/pv_sing_poster.webp"
                title="株式会社Sing 採用PV"
              />
            </div>
          </FadeInUp>
          <p
            className="text-accent mb-4"
            style={{
              fontSize: "clamp(48px, 8vw, 80px)",
              fontFamily: "'Anton', sans-serif",
              letterSpacing: "0.05em",
              lineHeight: 1,
            }}
          >
            Origin
          </p>
          <p
            className="font-bold text-[#222222] mb-4"
            style={{ fontSize: "clamp(18px, 2.5vw, 24px)" }}
          >
            社名に込めた、3つの想い。
          </p>
          <p
            className="text-[#666]"
            style={{ fontSize: "15px", lineHeight: 2.0, marginBottom: "56px" }}
          >
            株式会社Singという社名には、<br className="sm:hidden" />私たちが大切にしている3つの想いが込められています。
          </p>

          {/* Three pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-6">
            {naming.map((item) => (
              <div
                key={item.word}
                className="rounded-xl"
                style={{
                  backgroundColor: "#fff",
                  border: "1px solid #EAE3D9",
                  padding: "32px 28px",
                }}
              >
                <p
                  className="text-accent"
                  style={{
                    fontFamily: "'Anton', sans-serif",
                    fontSize: "clamp(28px, 4vw, 36px)",
                    letterSpacing: "0.04em",
                    lineHeight: 1,
                    marginBottom: "14px",
                  }}
                >
                  {item.word}
                </p>
                <p
                  className="font-bold text-[#222222]"
                  style={{
                    fontSize: "17px",
                    paddingBottom: "12px",
                    marginBottom: "16px",
                    borderBottom: "2px solid #e67635",
                    display: "inline-block",
                  }}
                >
                  {item.title}
                </p>
                <p className="text-[#666]" style={{ fontSize: "13px", lineHeight: 1.9 }}>
                  {item.teaser}
                </p>
              </div>
            ))}
          </div>

          {/* -ing closing note */}
          <p
            className="text-[#555]"
            style={{ fontSize: "14px", lineHeight: 2.0, marginTop: "40px" }}
          >
            そして、Singing・Storying・Starting——<br className="sm:hidden" />完成を目指すのではなく、挑戦し、進化し続ける「現在進行形」の姿勢を大切にしています。
          </p>

          <div className="flex items-center mt-12">
            <Link
              href="/company#origin"
              className="inline-flex items-center gap-6 text-[#222222] group"
            >
              <span className="text-[18px] font-bold tracking-wide">COMPANY</span>
              <span
                className="flex items-center justify-center rounded-full bg-accent group-hover:scale-105 transition-transform"
                style={{ width: "80px", height: "80px" }}
              >
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Section 2.5: Partners / Client Logos */}
      <section className="relative z-10 bg-white" style={{ padding: "100px 0" }}>
        <div className="mx-auto px-5" style={{ maxWidth: "1200px" }}>
          <p
            className="text-center text-accent mb-3 font-bold tracking-[0.2em]"
            style={{ fontSize: "14px" }}
          >
            PARTNERS
          </p>
          <h2
            className="text-center font-bold mb-12"
            style={{
              fontSize: "clamp(24px, 3.5vw, 36px)",
              color: "#1a1a1a",
              lineHeight: 1.4,
            }}
          >
            ご縁をいただいている<br className="sm:hidden" />企業・団体の皆さま
          </h2>
          <div
            className="grid grid-cols-3 gap-3 sm:gap-6 items-center sm:[grid-template-columns:repeat(auto-fill,minmax(180px,1fr))]"
          >
            {[
              "T1R_edited.png",
              "コベルク.png",
              "会社ロゴpng (1).png",
              "23.png",
              "ジャパンエレベーター.PNG",
              "企業ロゴ (35).png",
              "東洋樹脂ロゴ.png",
              "企業ロゴ (26) (1).png",
              "企業ロゴ (24) (1).png",
              "一榮工業ロゴ.png",
              "作成用 (2).png",
              "1.jpg",
              "17.png",
              "18.png",
              "19.png",
              "24.png",
              "26.png",
              "尾北ロゴ_edited_edited.png",
              "サンキョーヒカリロゴ.png",
              "新光機器ロゴ.png",
              "axa_logo.png",
              "27.png",
              "28.png",
              "29.png",
              "30.png",
              "竹内金型-Photoroom.png",
              "31.png",
              "32.png",
              "37.png",
              "logo_header01.png",
              "ワールドケミカル.png",
              "unnamed (1).jpg",
              "企業ロゴ (27) (1).png",
              "logo-mini-Photoroom.png",
              "ゆめスタパートナーロゴ（テッペンパン）.png",
              "アイコン - 洞口克己.jpg",
              "稲沢機械製作所ロゴ.png",
              "ゆめスタパートナーロゴ（市邨高校）.png",
              "ゆめスタパートナーロゴ（国際交流音楽祭実行委員会）.png",
              "カネハチロゴ.png",
              "吉澤工業ロゴ.png",
              "ゆめスタパートナーロゴ（石川深雪）.png",
              "ゆめスタパートナーロゴ（モヒカン先生）.png",
              "鰻処まえのロゴ.jpg",
            ].map((file) => (
              <div
                key={file}
                className="flex items-center justify-center p-3"
                style={{ height: "115px" }}
              >
                <img
                  src={`/images/logos/${encodeURIComponent(file)}`}
                  alt={logoAlts[file] ?? ""}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Services */}
      <section className="relative z-10" style={{ backgroundColor: "#F5F5F5", padding: "120px 0" }}>
        <div className="mx-auto px-5" style={{ maxWidth: "1000px" }}>
          <p
            className="text-accent mb-4"
            style={{
              fontSize: "clamp(48px, 8vw, 80px)",
              fontFamily: "'Anton', sans-serif",
              letterSpacing: "0.05em",
              lineHeight: 1,
            }}
          >
            Service
          </p>
          <p
            className="font-bold text-[#222222] mb-10"
            style={{ fontSize: "clamp(18px, 2.5vw, 24px)" }}
          >
            人が輝く企業をつくるために。
          </p>

          <div className="flex flex-col gap-8 sm:grid sm:grid-cols-2 sm:gap-6">
            {services.map((svc, i) => (
              <Link
                key={svc.num}
                href="/service"
                className={`group flex items-center gap-4 sm:block ${i % 2 === 1 ? "flex-row-reverse" : ""}`}
              >
                <div
                  className="relative rounded-lg overflow-hidden transition-shadow hover:shadow-lg w-1/2 shrink-0 sm:w-full"
                  style={{ aspectRatio: "1/1" }}
                >
                  <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover"
                  >
                    <source src={svc.video} type="video/mp4" />
                  </video>
                </div>
                <div className="flex items-start gap-3 flex-1 mt-0 sm:mt-4">
                  <span className="block bg-accent shrink-0" style={{ width: "3px", height: "24px", marginTop: "4px" }} />
                  <div>
                    <h3
                      className="font-bold text-[#222222] group-hover:text-accent transition-colors"
                      style={{ fontSize: "24px" }}
                    >
                      {svc.title}
                    </h3>
                    <p className="text-[#666] mt-2" style={{ fontSize: "13px", lineHeight: 1.7 }}>
                      {svc.teaser}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="flex items-center mt-14">
            <Link
              href="/service"
              className="inline-flex items-center gap-6 text-[#222222] group"
            >
              <span className="text-[18px] font-bold tracking-wide">SERVICE</span>
              <span
                className="flex items-center justify-center rounded-full bg-accent group-hover:scale-105 transition-transform"
                style={{ width: "80px", height: "80px" }}
              >
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Section 4: Initiatives */}
      <section className="relative z-10 overflow-hidden" style={{ padding: "120px 0" }}>
        {/* Background video + dark overlay + grid */}
        <div className="absolute inset-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src="/videos/initiative-bg.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-black/80" />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
              backgroundSize: "80px 80px",
            }}
          />
        </div>

        <div className="relative z-10 mx-auto px-5 lg:px-10 text-left" style={{ maxWidth: "1000px" }}>
          {/* Title + Description */}
          <h2
            className="font-bold text-white mb-8"
            style={{
              fontSize: "clamp(32px, 6vw, 72px)",
              lineHeight: 1.4,
            }}
          >
            人と地域の未来のために。
          </h2>
          <p
            className="text-white/75 mb-10"
            style={{ fontSize: "15px", lineHeight: 2.0 }}
          >
            Singは、企業の成長支援だけでなく、地域社会や次世代の人財育成にも積極的に取り組んでいます。若者へのキャリア教育、障がい者就労支援、地域企業との連携など、人と企業、そして地域がつながる活動を通して、人が長く活躍できる社会づくりに貢献しています。
          </p>

          {/* 応援バナー（ゆめスタパートナーズ／P-Loco） */}
          <div className="mb-14 flex flex-wrap gap-4">
            <a
              href="https://yumesuta-partners.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-[300px] max-w-full md:w-[min(400px,calc(50%_-_8px))]"
              aria-label="一般社団法人ゆめスタパートナーズを応援しています"
            >
              <img
                src="/images/yumesuta-support-banner.webp"
                alt="一般社団法人ゆめスタパートナーズを応援しています。"
                width={1200}
                height={373}
                loading="lazy"
                className="block h-auto w-full rounded-[10px] shadow-lg"
              />
            </a>
            <a
              href="https://p-loco.jp/"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-[300px] max-w-full md:w-[min(400px,calc(50%_-_8px))]"
              aria-label="株式会社SingはP-Locoを応援しています"
            >
              <img
                src="/images/ploco-support-banner.webp"
                alt="株式会社SingはP-Locoを応援しています。"
                width={1200}
                height={373}
                loading="lazy"
                className="block h-auto w-full rounded-[10px] shadow-lg"
              />
            </a>
          </div>

          {/* List items */}
          <div className="text-left">
            {initiatives.map((item, i) => (
              <Link
                key={i}
                href={`/initiatives#${item.id}`}
                className="flex items-center gap-6 group"
                style={{
                  padding: "20px 0",
                  borderBottom: "1px solid rgba(255,255,255,0.12)",
                }}
              >
                {/* Thumbnail - square */}
                <div
                  className="relative shrink-0 rounded overflow-hidden bg-white/10"
                  style={{ width: "72px", height: "72px" }}
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Text content */}
                <div className="flex-1">
                  <span className="text-white/50" style={{ fontSize: "11px", letterSpacing: "0.05em" }}>
                    {item.category}
                  </span>
                  <p
                    className="text-white font-bold group-hover:text-white/80 transition-colors"
                    style={{ fontSize: "18px", lineHeight: 1.6, borderBottom: "1px solid rgba(255,255,255,0.2)", paddingBottom: "8px", marginTop: "2px" }}
                  >
                    {item.title}
                  </p>
                  <p className="text-white/50" style={{ fontSize: "12px", lineHeight: 1.6, marginTop: "6px" }}>
                    {item.description}
                  </p>
                </div>

                {/* Arrow - matching button design */}
                <span
                  className="shrink-0 flex items-center justify-center rounded-full bg-white group-hover:scale-105 transition-transform"
                  style={{ width: "56px", height: "56px" }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C41E2F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </Link>
            ))}
          </div>

        </div>
      </section>

      {/* Section 5: Why Sing */}
      <section className="relative z-10 pt-[120px] pb-20 lg:pb-[120px]" style={{ backgroundColor: "#F5F5F5" }}>
        <div className="mx-auto px-5 lg:px-10" style={{ maxWidth: "1200px" }}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 items-center">
            {/* Text */}
            <div className="order-1 lg:order-none lg:col-start-1 lg:row-start-1">
              <p
                className="text-accent mb-3"
                style={{
                  fontSize: "clamp(48px, 8vw, 80px)",
                  fontFamily: "'Anton', sans-serif",
                  letterSpacing: "0.05em",
                  lineHeight: 1,
                }}
              >
                Why Sing
              </p>
              <h2
                className="font-bold text-[#222222] mb-8"
                style={{
                  fontSize: "clamp(22px, 3vw, 30px)",
                  lineHeight: 1.4,
                }}
              >
                私たちが選ばれる理由
              </h2>
              <p
                className="text-[#222222]"
                style={{ fontSize: "15px", lineHeight: 2.0 }}
              >
                Singの支援は、単なる採用支援やコンサルティングではありません。
                <br />
                採用から定着、そして活躍までを見据え、企業の人づくりに深く入り込みながら伴走します。
                <br />
                <br />
                現場のリアルな課題に向き合う実行力、経営者としての実体験から生まれた実践的ノウハウ、
                <br className="hidden lg:inline" />
                さらに高校連携や地域活動で得た若者のリアルな価値観。
                <br />
                <br />
                そしてオンラインとオフラインを組み合わせたブランディング支援。
                <br />
                <br />
                これらを掛け合わせることで、
                <br />
                企業が人とともに成長し続ける仕組みづくりを支援しています。
              </p>
            </div>

            {/* Image */}
            <div className="order-2 lg:order-none w-full mt-12 lg:mt-0 lg:col-start-2 lg:row-start-1 lg:row-span-2">
              <div className="relative rounded-lg overflow-hidden" style={{ aspectRatio: "4/3" }}>
                <Image
                  src="/images/why-sing.jpg"
                  alt="Singが選ばれる理由"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Button */}
            <div className="order-3 lg:order-none flex items-center mt-10 lg:col-start-1 lg:row-start-2">
              <Link
                href="/service#why-sing"
                className="inline-flex items-center gap-6 text-[#222222] group"
              >
                <span className="text-[18px] font-bold tracking-wide">MORE</span>
                <span
                  className="flex items-center justify-center rounded-full bg-accent group-hover:scale-105 transition-transform"
                  style={{ width: "80px", height: "80px" }}
                >
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Join Us */}
      <section className="relative z-10 pt-20 pb-[120px] lg:pt-[120px]" style={{ backgroundColor: "#F5F1EB" }}>
        <div className="mx-auto px-5 lg:px-10" style={{ maxWidth: "1200px" }}>
          <div className="bg-[#1A2E44] rounded-2xl flex flex-col lg:flex-row items-center gap-12 lg:gap-16" style={{ padding: "clamp(24px, 3vw, 40px) clamp(32px, 5vw, 64px)" }}>
            {/* Left: Photo */}
            <div className="lg:w-[45%] w-full self-stretch">
              <div className="relative rounded-lg overflow-hidden bg-white/10 h-full">
                <Image
                  src="/images/join-us.jpg"
                  alt="ミーティング風景"
                  fill
                  className="object-cover object-left"
                />
              </div>
            </div>

            {/* Right: Text */}
            <div className="lg:w-[55%]">
              <p
                className="text-white mb-3"
                style={{
                  fontSize: "clamp(48px, 8vw, 72px)",
                  fontFamily: "'Anton', sans-serif",
                  letterSpacing: "0.05em",
                  lineHeight: 1,
                }}
              >
                Join Us
              </p>
              <h2
                className="font-bold text-white mb-6"
                style={{
                  fontSize: "clamp(20px, 3vw, 26px)",
                  lineHeight: 1.5,
                }}
              >
                一緒に、地域の未来をつくる仲間へ。
              </h2>
              <p
                className="text-white/75 mb-10"
                style={{ fontSize: "15px", lineHeight: 2.0 }}
              >
                企業と若者をつなぎ、人が育つ社会をつくる。
                <br />
                あなたの企画力と情熱が、誰かの人生を変える仕事です。
                <br />
                <br />
                特別なスキルや経験は問いません。
                <br />
                必要なのは、「誰かの役に立ちたい」という素直な気持ちと、
                <br className="hidden lg:inline" />
                成長し続ける意欲だけです。
              </p>
              <Link
                href="/recruit"
                className="inline-flex items-center gap-6 text-white group"
              >
                <span className="text-[18px] font-bold tracking-wide">RECRUIT</span>
                <span
                  className="flex items-center justify-center rounded-full bg-white group-hover:scale-105 transition-transform"
                  style={{ width: "80px", height: "80px" }}
                >
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#C41E2F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>


      {/* Section 7: Blog / News */}
      <section className="relative z-10" style={{ backgroundColor: "#fff", padding: "120px 0" }}>
        <div className="mx-auto px-5" style={{ maxWidth: "1000px" }}>
          <p
            className="text-accent mb-4"
            style={{
              fontSize: "clamp(48px, 8vw, 80px)",
              fontFamily: "'Anton', sans-serif",
              letterSpacing: "0.05em",
              lineHeight: 1,
            }}
          >
            Blog
          </p>
          <p
            className="font-bold text-[#222222] mb-10"
            style={{ fontSize: "clamp(18px, 2.5vw, 24px)" }}
          >
            最新の情報をお届けします。
          </p>

          {/* Blog Card */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <Link href="/news/tsumugi-vegetable-donation" className="group block" style={{ textDecoration: "none", color: "inherit" }}>
              <div
                className="relative rounded-lg overflow-hidden"
                style={{ aspectRatio: "16/9" }}
              >
                <Image
                  src="/images/news/thumb/tsumugi-vegetable-donation.jpg"
                  alt="NPO法人つむぐ様へ、お野菜を寄付しました"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div style={{ marginTop: 16 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: "#5A5A5A" }}>
                    2026-12-17
                  </span>
                  <span
                    style={{
                      fontSize: 11,
                      color: "#C84B2F",
                      border: "1px solid #C84B2F",
                      padding: "2px 10px",
                      borderRadius: 2,
                    }}
                  >
                    取り組み
                  </span>
                </div>
                <p
                  className="font-bold group-hover:text-accent transition-colors"
                  style={{ fontSize: 15, color: "#222", lineHeight: 1.6 }}
                >
                  NPO法人つむぐ様へ、お野菜を寄付しました
                </p>
              </div>
            </Link>
            <Link href="/news/will-heart" className="group block" style={{ textDecoration: "none", color: "inherit" }}>
              <div
                className="relative rounded-lg overflow-hidden"
                style={{ aspectRatio: "16/9" }}
              >
                <Image
                  src="/images/news/thumb/will-heart.jpg"
                  alt="【出会いに感謝】株式会社Will Heartの田中涼子様と春日井のつながりを発信！"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div style={{ marginTop: 16 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: "#5A5A5A" }}>
                    2026-11-17
                  </span>
                  <span
                    style={{
                      fontSize: 11,
                      color: "#C84B2F",
                      border: "1px solid #C84B2F",
                      padding: "2px 10px",
                      borderRadius: 2,
                    }}
                  >
                    ブログ
                  </span>
                </div>
                <p
                  className="font-bold group-hover:text-accent transition-colors"
                  style={{ fontSize: 15, color: "#222", lineHeight: 1.6 }}
                >
                  【出会いに感謝】株式会社Will Heartの田中涼子様と春日井のつながりを発信！
                </p>
              </div>
            </Link>
            <Link href="/news/p-loco-ambassador" className="group block" style={{ textDecoration: "none", color: "inherit" }}>
              <div
                className="relative rounded-lg overflow-hidden"
                style={{ aspectRatio: "16/9" }}
              >
                <Image
                  src="/images/news/thumb/p-loco-ambassador.jpg"
                  alt="【出会いに感謝】「月刊Sing春日井」アンバサダーのP-Locoの皆様と春日井の魅力を発信！"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div style={{ marginTop: 16 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: "#5A5A5A" }}>
                    2026-11-13
                  </span>
                  <span
                    style={{
                      fontSize: 11,
                      color: "#C84B2F",
                      border: "1px solid #C84B2F",
                      padding: "2px 10px",
                      borderRadius: 2,
                    }}
                  >
                    ブログ
                  </span>
                </div>
                <p
                  className="font-bold group-hover:text-accent transition-colors"
                  style={{ fontSize: 15, color: "#222", lineHeight: 1.6 }}
                >
                  【出会いに感謝】「月刊Sing春日井」アンバサダーのP-Locoの皆様と春日井の魅力を発信！
                </p>
              </div>
            </Link>
            <Link href="/news/nakane-foundry" className="group block" style={{ textDecoration: "none", color: "inherit" }}>
              <div
                className="relative rounded-lg overflow-hidden"
                style={{ aspectRatio: "16/9" }}
              >
                <Image
                  src="/images/news/thumb/nakane-foundry.jpg"
                  alt="【出会いに感謝】株式会社中根工業の中根秀様と人を大切にする会社づくりを発信！"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div style={{ marginTop: 16 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: "#5A5A5A" }}>
                    2026-11-13
                  </span>
                  <span
                    style={{
                      fontSize: 11,
                      color: "#C84B2F",
                      border: "1px solid #C84B2F",
                      padding: "2px 10px",
                      borderRadius: 2,
                    }}
                  >
                    ブログ
                  </span>
                </div>
                <p
                  className="font-bold group-hover:text-accent transition-colors"
                  style={{ fontSize: 15, color: "#222", lineHeight: 1.6 }}
                >
                  【出会いに感謝】株式会社中根工業の中根秀様と人を大切にする会社づくりを発信！
                </p>
              </div>
            </Link>
            <Link href="/news/kasugai-shodo-kitatani" className="group block" style={{ textDecoration: "none", color: "inherit" }}>
              <div
                className="relative rounded-lg overflow-hidden"
                style={{ aspectRatio: "16/9" }}
              >
                <Image
                  src="/images/news/thumb/kasugai-shodo-kitatani.jpg"
                  alt="【出会いに感謝】春日井書道教室の北谷りさ様と地域の魅力を発信！"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div style={{ marginTop: 16 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: "#5A5A5A" }}>
                    2026-11-09
                  </span>
                  <span
                    style={{
                      fontSize: 11,
                      color: "#C84B2F",
                      border: "1px solid #C84B2F",
                      padding: "2px 10px",
                      borderRadius: 2,
                    }}
                  >
                    ブログ
                  </span>
                </div>
                <p
                  className="font-bold group-hover:text-accent transition-colors"
                  style={{ fontSize: 15, color: "#222", lineHeight: 1.6 }}
                >
                  【出会いに感謝】春日井書道教室の北谷りさ様と地域の魅力を発信！
                </p>
              </div>
            </Link>
            <Link href="/news/nagoya-pipe" className="group block" style={{ textDecoration: "none", color: "inherit" }}>
              <div
                className="relative rounded-lg overflow-hidden"
                style={{ aspectRatio: "16/9" }}
              >
                <Image
                  src="/images/news/thumb/nagoya-pipe.jpg"
                  alt="【出会いに感謝】名古屋パイプ株式会社の尾之内様と企業の魅力を発信！"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div style={{ marginTop: 16 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: "#5A5A5A" }}>
                    2026-11-06
                  </span>
                  <span
                    style={{
                      fontSize: 11,
                      color: "#C84B2F",
                      border: "1px solid #C84B2F",
                      padding: "2px 10px",
                      borderRadius: 2,
                    }}
                  >
                    ブログ
                  </span>
                </div>
                <p
                  className="font-bold group-hover:text-accent transition-colors"
                  style={{ fontSize: 15, color: "#222", lineHeight: 1.6 }}
                >
                  【出会いに感謝】名古屋パイプ株式会社の尾之内様と企業の魅力を発信！
                </p>
              </div>
            </Link>
            <Link href="/news/ccnet-kasugai" className="group block" style={{ textDecoration: "none", color: "inherit" }}>
              <div
                className="relative rounded-lg overflow-hidden"
                style={{ aspectRatio: "16/9" }}
              >
                <Image
                  src="/images/news/thumb/ccnet-kasugai.jpg"
                  alt="【出会いに感謝】CCNet春日井局の皆様と地域の魅力を発信！"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div style={{ marginTop: 16 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: "#5A5A5A" }}>
                    2026-11-05
                  </span>
                  <span
                    style={{
                      fontSize: 11,
                      color: "#C84B2F",
                      border: "1px solid #C84B2F",
                      padding: "2px 10px",
                      borderRadius: 2,
                    }}
                  >
                    ブログ
                  </span>
                </div>
                <p
                  className="font-bold group-hover:text-accent transition-colors"
                  style={{ fontSize: 15, color: "#222", lineHeight: 1.6 }}
                >
                  【出会いに感謝】CCNet春日井局の皆様と地域の魅力を発信！
                </p>
              </div>
            </Link>
            <Link href="/news/saboharu-ambassador" className="group block" style={{ textDecoration: "none", color: "inherit" }}>
              <div
                className="relative rounded-lg overflow-hidden"
                style={{ aspectRatio: "16/9" }}
              >
                <Image
                  src="/images/news/thumb/saboharu-ambassador.jpg"
                  alt="【出会いに感謝】「月刊Sing春日井」アンバサダーのサボはる様（株式会社TERASU 木下雅博様）と地域の魅力を発信！"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div style={{ marginTop: 16 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: "#5A5A5A" }}>
                    2026-11-04
                  </span>
                  <span
                    style={{
                      fontSize: 11,
                      color: "#C84B2F",
                      border: "1px solid #C84B2F",
                      padding: "2px 10px",
                      borderRadius: 2,
                    }}
                  >
                    ブログ
                  </span>
                </div>
                <p
                  className="font-bold group-hover:text-accent transition-colors"
                  style={{ fontSize: 15, color: "#222", lineHeight: 1.6 }}
                >
                  【出会いに感謝】「月刊Sing春日井」アンバサダーのサボはる様（株式会社TERASU 木下雅博様）と地域の魅力を発信！
                </p>
              </div>
            </Link>
            <Link href="/news/harukoma-ambassador" className="group block" style={{ textDecoration: "none", color: "inherit" }}>
              <div
                className="relative rounded-lg overflow-hidden"
                style={{ aspectRatio: "16/9" }}
              >
                <Image
                  src="/images/news/thumb/harukoma-ambassador.jpg"
                  alt="【出会いに感謝】「月刊Sing春日井」アンバサダーのはるこま様と地域の魅力を発信！"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div style={{ marginTop: 16 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: "#5A5A5A" }}>
                    2026-11-02
                  </span>
                  <span
                    style={{
                      fontSize: 11,
                      color: "#C84B2F",
                      border: "1px solid #C84B2F",
                      padding: "2px 10px",
                      borderRadius: 2,
                    }}
                  >
                    ブログ
                  </span>
                </div>
                <p
                  className="font-bold group-hover:text-accent transition-colors"
                  style={{ fontSize: 15, color: "#222", lineHeight: 1.6 }}
                >
                  【出会いに感謝】「月刊Sing春日井」アンバサダーのはるこま様と地域の魅力を発信！
                </p>
              </div>
            </Link>
            <Link href="/news/rental-farm-first-harvest" className="group block" style={{ textDecoration: "none", color: "inherit" }}>
              <div
                className="relative rounded-lg overflow-hidden"
                style={{ aspectRatio: "16/9" }}
              >
                <Image
                  src="/images/news/thumb/rental-farm-first-harvest.jpg"
                  alt="初めての野菜収穫！noridaGARDEN&co.さんのレンタル畑でたくさんの小松菜を収穫しました"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div style={{ marginTop: 16 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: "#5A5A5A" }}>
                    2026-10-30
                  </span>
                  <span
                    style={{
                      fontSize: 11,
                      color: "#C84B2F",
                      border: "1px solid #C84B2F",
                      padding: "2px 10px",
                      borderRadius: 2,
                    }}
                  >
                    取り組み
                  </span>
                </div>
                <p
                  className="font-bold group-hover:text-accent transition-colors"
                  style={{ fontSize: 15, color: "#222", lineHeight: 1.6 }}
                >
                  初めての野菜収穫！noridaGARDEN&amp;co.さんのレンタル畑でたくさんの小松菜を収穫しました
                </p>
              </div>
            </Link>
            <Link href="/news/sunmarche-kozoji-50th" className="group block" style={{ textDecoration: "none", color: "inherit" }}>
              <div
                className="relative rounded-lg overflow-hidden"
                style={{ aspectRatio: "16/9" }}
              >
                <Image
                  src="/images/news/thumb/sunmarche-kozoji-50th.jpg"
                  alt="サンマルシェ50周年で地域を盛り上げる！高蔵寺ニュータウンセンター開発株式会社 水谷有人様に感謝"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div style={{ marginTop: 16 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: "#5A5A5A" }}>
                    2026-10-30
                  </span>
                  <span
                    style={{
                      fontSize: 11,
                      color: "#C84B2F",
                      border: "1px solid #C84B2F",
                      padding: "2px 10px",
                      borderRadius: 2,
                    }}
                  >
                    ブログ
                  </span>
                </div>
                <p
                  className="font-bold group-hover:text-accent transition-colors"
                  style={{ fontSize: 15, color: "#222", lineHeight: 1.6 }}
                >
                  サンマルシェ50周年で地域を盛り上げる！高蔵寺ニュータウンセンター開発株式会社 水谷有人様に感謝
                </p>
              </div>
            </Link>
            <Link href="/news/bizrea-boysandmen-interview" className="group block" style={{ textDecoration: "none", color: "inherit" }}>
              <div
                className="relative rounded-lg overflow-hidden"
                style={{ aspectRatio: "16/9" }}
              >
                <Image
                  src="/images/news/thumb/bizrea-boysandmen-interview.jpg"
                  alt="「でらっくす・ボーイズ（BOYS AND MEN）」の皆さんをBizreaで取材しました！"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div style={{ marginTop: 16 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: "#5A5A5A" }}>
                    2026-10-30
                  </span>
                  <span
                    style={{
                      fontSize: 11,
                      color: "#C84B2F",
                      border: "1px solid #C84B2F",
                      padding: "2px 10px",
                      borderRadius: 2,
                    }}
                  >
                    ブログ
                  </span>
                </div>
                <p
                  className="font-bold group-hover:text-accent transition-colors"
                  style={{ fontSize: 15, color: "#222", lineHeight: 1.6 }}
                >
                  「でらっくす・ボーイズ（BOYS AND MEN）」の皆さんをBizreaで取材しました！
                </p>
              </div>
            </Link>
            <Link href="/news/ball-park-land-2026" className="group block" style={{ textDecoration: "none", color: "inherit" }}>
              <div
                className="relative rounded-lg overflow-hidden"
                style={{ aspectRatio: "16/9" }}
              >
                <Image
                  src="/images/news/thumb/ball-park-land-2026.jpg"
                  alt="【BALL PARK LAND 2026 ＆ 輝友杯 開催のお知らせ】12月19日・20日、愛知学院大学 日進キャンパスにて開催！"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div style={{ marginTop: 16 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: "#5A5A5A" }}>
                    2026-10-20
                  </span>
                  <span
                    style={{
                      fontSize: 11,
                      color: "#C84B2F",
                      border: "1px solid #C84B2F",
                      padding: "2px 10px",
                      borderRadius: 2,
                    }}
                  >
                    取り組み
                  </span>
                </div>
                <p
                  className="font-bold group-hover:text-accent transition-colors"
                  style={{ fontSize: 15, color: "#222", lineHeight: 1.6 }}
                >
                  【BALL PARK LAND 2026 ＆ 輝友杯 開催のお知らせ】12月19日・20日、愛知学院大学 日進キャンパスにて開催！
                </p>
              </div>
            </Link>
            <Link href="/news/kyoshiro-kasugai" className="group block" style={{ textDecoration: "none", color: "inherit" }}>
              <div
                className="relative rounded-lg overflow-hidden"
                style={{ aspectRatio: "16/9" }}
              >
                <Image
                  src="/images/news/thumb/kyoshiro-kasugai.jpg"
                  alt="何を食べても美味しい！春日井の中華料理「Chinese Dining 杏子楼」さんへ"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div style={{ marginTop: 16 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: "#5A5A5A" }}>
                    2026-10-02
                  </span>
                  <span
                    style={{
                      fontSize: 11,
                      color: "#C84B2F",
                      border: "1px solid #C84B2F",
                      padding: "2px 10px",
                      borderRadius: 2,
                    }}
                  >
                    ブログ
                  </span>
                </div>
                <p
                  className="font-bold group-hover:text-accent transition-colors"
                  style={{ fontSize: 15, color: "#222", lineHeight: 1.6 }}
                >
                  何を食べても美味しい！春日井の中華料理「Chinese Dining 杏子楼」さんへ
                </p>
              </div>
            </Link>
            <Link href="/news/imaike-festival-nobodyknows" className="group block" style={{ textDecoration: "none", color: "inherit" }}>
              <div
                className="relative rounded-lg overflow-hidden"
                style={{ aspectRatio: "16/9" }}
              >
                <Image
                  src="/images/news/thumb/imaike-festival-nobodyknows.jpg"
                  alt="今池のお祭りへ！nobodyknows+さんのライブを楽しんできました！"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div style={{ marginTop: 16 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: "#5A5A5A" }}>
                    2026-10-02
                  </span>
                  <span
                    style={{
                      fontSize: 11,
                      color: "#C84B2F",
                      border: "1px solid #C84B2F",
                      padding: "2px 10px",
                      borderRadius: 2,
                    }}
                  >
                    ブログ
                  </span>
                </div>
                <p
                  className="font-bold group-hover:text-accent transition-colors"
                  style={{ fontSize: 15, color: "#222", lineHeight: 1.6 }}
                >
                  今池のお祭りへ！nobodyknows+さんのライブを楽しんできました！
                </p>
              </div>
            </Link>
            <Link href="/news/rental-farm-planting" className="group block" style={{ textDecoration: "none", color: "inherit" }}>
              <div
                className="relative rounded-lg overflow-hidden"
                style={{ aspectRatio: "16/9" }}
              >
                <Image
                  src="/images/news/thumb/rental-farm-planting.jpg"
                  alt="レンタル畑で野菜を植えました！大根・ロメインレタス・ガーデンレタスの成長記録！"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div style={{ marginTop: 16 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: "#5A5A5A" }}>
                    2026-10-02
                  </span>
                  <span
                    style={{
                      fontSize: 11,
                      color: "#C84B2F",
                      border: "1px solid #C84B2F",
                      padding: "2px 10px",
                      borderRadius: 2,
                    }}
                  >
                    取り組み
                  </span>
                </div>
                <p
                  className="font-bold group-hover:text-accent transition-colors"
                  style={{ fontSize: 15, color: "#222", lineHeight: 1.6 }}
                >
                  レンタル畑で野菜を植えました！大根・ロメインレタス・ガーデンレタスの成長記録！
                </p>
              </div>
            </Link>
            <Link href="/news/sing-kasugai-chubu-univ" className="group block" style={{ textDecoration: "none", color: "inherit" }}>
              <div
                className="relative rounded-lg overflow-hidden"
                style={{ aspectRatio: "16/9" }}
              >
                <Image
                  src="/images/news/thumb/sing-kasugai-chubu-univ.jpg"
                  alt="「月刊Sing春日井」が中部大学に設置スタート！"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div style={{ marginTop: 16 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: "#5A5A5A" }}>
                    2026-10-02
                  </span>
                  <span
                    style={{
                      fontSize: 11,
                      color: "#C84B2F",
                      border: "1px solid #C84B2F",
                      padding: "2px 10px",
                      borderRadius: 2,
                    }}
                  >
                    取り組み
                  </span>
                </div>
                <p
                  className="font-bold group-hover:text-accent transition-colors"
                  style={{ fontSize: 15, color: "#222", lineHeight: 1.6 }}
                >
                  「月刊Sing春日井」が中部大学に設置スタート！
                </p>
              </div>
            </Link>
            <Link href="/news/sing-rental-farm" className="group block" style={{ textDecoration: "none", color: "inherit" }}>
              <div
                className="relative rounded-lg overflow-hidden"
                style={{ aspectRatio: "16/9" }}
              >
                <Image
                  src="/images/news/thumb/sing-rental-farm.jpg"
                  alt="Singでもレンタル畑をスタートします！"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div style={{ marginTop: 16 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: "#5A5A5A" }}>
                    2026-09-14
                  </span>
                  <span
                    style={{
                      fontSize: 11,
                      color: "#C84B2F",
                      border: "1px solid #C84B2F",
                      padding: "2px 10px",
                      borderRadius: 2,
                    }}
                  >
                    取り組み
                  </span>
                </div>
                <p
                  className="font-bold group-hover:text-accent transition-colors"
                  style={{ fontSize: 15, color: "#222", lineHeight: 1.6 }}
                >
                  Singでもレンタル畑をスタートします！
                </p>
              </div>
            </Link>
            <Link href="/news/sekida-fes-2026" className="group block" style={{ textDecoration: "none", color: "inherit" }}>
              <div
                className="relative rounded-lg overflow-hidden"
                style={{ aspectRatio: "16/9" }}
              >
                <Image
                  src="/images/news/thumb/sekida-fes-2026.jpg"
                  alt="11月22日開催！「関田区フェス」が篠木公園で開催されます"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div style={{ marginTop: 16 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: "#5A5A5A" }}>
                    2026-09-14
                  </span>
                  <span
                    style={{
                      fontSize: 11,
                      color: "#C84B2F",
                      border: "1px solid #C84B2F",
                      padding: "2px 10px",
                      borderRadius: 2,
                    }}
                  >
                    ブログ
                  </span>
                </div>
                <p
                  className="font-bold group-hover:text-accent transition-colors"
                  style={{ fontSize: 15, color: "#222", lineHeight: 1.6 }}
                >
                  11月22日開催！「関田区フェス」が篠木公園で開催されます
                </p>
              </div>
            </Link>
            <Link href="/news/sing-kasugai-launch" className="group block" style={{ textDecoration: "none", color: "inherit" }}>
              <div
                className="relative rounded-lg overflow-hidden"
                style={{ aspectRatio: "16/9" }}
              >
                <Image
                  src="/images/news/thumb/sing-kasugai-launch.jpg"
                  alt="「月刊Sing春日井」創刊！春日井市内の各所で配布しています"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div style={{ marginTop: 16 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: "#5A5A5A" }}>
                    2026-09-14
                  </span>
                  <span
                    style={{
                      fontSize: 11,
                      color: "#C84B2F",
                      border: "1px solid #C84B2F",
                      padding: "2px 10px",
                      borderRadius: 2,
                    }}
                  >
                    ブログ
                  </span>
                </div>
                <p
                  className="font-bold group-hover:text-accent transition-colors"
                  style={{ fontSize: 15, color: "#222", lineHeight: 1.6 }}
                >
                  「月刊Sing春日井」創刊！春日井市内の各所で配布しています
                </p>
              </div>
            </Link>
            <Link href="/news/bizrea-yohei-interview" className="group block" style={{ textDecoration: "none", color: "inherit" }}>
              <div
                className="relative rounded-lg overflow-hidden"
                style={{ aspectRatio: "16/9" }}
              >
                <Image
                  src="/images/news/thumb/bizrea-yohei-interview.jpg"
                  alt="「毎日が就活」ようへいさんをBizreaで取材しました！"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div style={{ marginTop: 16 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: "#5A5A5A" }}>
                    2026-09-03
                  </span>
                  <span
                    style={{
                      fontSize: 11,
                      color: "#C84B2F",
                      border: "1px solid #C84B2F",
                      padding: "2px 10px",
                      borderRadius: 2,
                    }}
                  >
                    ブログ
                  </span>
                </div>
                <p
                  className="font-bold group-hover:text-accent transition-colors"
                  style={{ fontSize: 15, color: "#222", lineHeight: 1.6 }}
                >
                  「毎日が就活」ようへいさんをBizreaで取材しました！
                </p>
              </div>
            </Link>
            <Link href="/news/bizrea-maeda-nako-interview" className="group block" style={{ textDecoration: "none", color: "inherit" }}>
              <div
                className="relative rounded-lg overflow-hidden"
                style={{ aspectRatio: "16/9" }}
              >
                <Image
                  src="/images/news/thumb/bizrea-maeda-nako-interview.jpg"
                  alt="前田奈子さんをBizreaで取材しました！"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div style={{ marginTop: 16 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: "#5A5A5A" }}>
                    2026-08-31
                  </span>
                  <span
                    style={{
                      fontSize: 11,
                      color: "#C84B2F",
                      border: "1px solid #C84B2F",
                      padding: "2px 10px",
                      borderRadius: 2,
                    }}
                  >
                    ブログ
                  </span>
                </div>
                <p
                  className="font-bold group-hover:text-accent transition-colors"
                  style={{ fontSize: 15, color: "#222", lineHeight: 1.6 }}
                >
                  前田奈子さんをBizreaで取材しました！
                </p>
              </div>
            </Link>
            <Link href="/news/bizrea-nobodyknows-interview" className="group block" style={{ textDecoration: "none", color: "inherit" }}>
              <div
                className="relative rounded-lg overflow-hidden"
                style={{ aspectRatio: "16/9" }}
              >
                <Image
                  src="/images/news/thumb/bizrea-nobodyknows-interview.jpg"
                  alt="nobodyknows+ ノリ・ダ・ファンキーシビレサスさんを取材しました！"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div style={{ marginTop: 16 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: "#5A5A5A" }}>
                    2026-08-31
                  </span>
                  <span
                    style={{
                      fontSize: 11,
                      color: "#C84B2F",
                      border: "1px solid #C84B2F",
                      padding: "2px 10px",
                      borderRadius: 2,
                    }}
                  >
                    ブログ
                  </span>
                </div>
                <p
                  className="font-bold group-hover:text-accent transition-colors"
                  style={{ fontSize: 15, color: "#222", lineHeight: 1.6 }}
                >
                  nobodyknows+ ノリ・ダ・ファンキーシビレサスさんを取材しました！
                </p>
              </div>
            </Link>
            <Link href="/news/sabo-haru-interview" className="group block" style={{ textDecoration: "none", color: "inherit" }}>
              <div
                className="relative rounded-lg overflow-hidden"
                style={{ aspectRatio: "16/9" }}
              >
                <Image
                  src="/images/news/thumb/sabo-haru-interview.jpg"
                  alt="【取材決定】春日井市の魅力を発信する「サボはる」さんを月刊Sing春日井で取材します！"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div style={{ marginTop: 16 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: "#5A5A5A" }}>
                    2026-08-31
                  </span>
                  <span
                    style={{
                      fontSize: 11,
                      color: "#C84B2F",
                      border: "1px solid #C84B2F",
                      padding: "2px 10px",
                      borderRadius: 2,
                    }}
                  >
                    ブログ
                  </span>
                </div>
                <p
                  className="font-bold group-hover:text-accent transition-colors"
                  style={{ fontSize: 15, color: "#222", lineHeight: 1.6 }}
                >
                  【取材決定】春日井市の魅力を発信する「サボはる」さんを月刊Sing春日井で取材します！
                </p>
              </div>
            </Link>
            <Link href="/news/seishin-soccer-support" className="group block" style={{ textDecoration: "none", color: "inherit" }}>
              <div
                className="relative rounded-lg overflow-hidden"
                style={{ aspectRatio: "16/9" }}
              >
                <Image
                  src="/images/news/thumb/seishin-soccer-support.jpg"
                  alt="誠信高校サッカー部を応援しています"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div style={{ marginTop: 16 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: "#5A5A5A" }}>
                    2026-08-28
                  </span>
                  <span
                    style={{
                      fontSize: 11,
                      color: "#C84B2F",
                      border: "1px solid #C84B2F",
                      padding: "2px 10px",
                      borderRadius: 2,
                    }}
                  >
                    取り組み
                  </span>
                </div>
                <p
                  className="font-bold group-hover:text-accent transition-colors"
                  style={{ fontSize: 15, color: "#222", lineHeight: 1.6 }}
                >
                  誠信高校サッカー部を応援しています
                </p>
              </div>
            </Link>
            <Link href="/news/kenko-keiei-2026-forum" className="group block" style={{ textDecoration: "none", color: "inherit" }}>
              <div
                className="relative rounded-lg overflow-hidden"
                style={{ aspectRatio: "16/9" }}
              >
                <Image
                  src="/images/news/thumb/kenko-keiei-2026-forum.jpg"
                  alt="健康経営優良法人認定祝賀フォーラムに参加しました"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div style={{ marginTop: 16 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: "#5A5A5A" }}>
                    2026-05-11
                  </span>
                  <span
                    style={{
                      fontSize: 11,
                      color: "#C84B2F",
                      border: "1px solid #C84B2F",
                      padding: "2px 10px",
                      borderRadius: 2,
                    }}
                  >
                    ブログ
                  </span>
                </div>
                <p
                  className="font-bold group-hover:text-accent transition-colors"
                  style={{ fontSize: 15, color: "#222", lineHeight: 1.6 }}
                >
                  健康経営優良法人認定祝賀フォーラムに参加しました
                </p>
              </div>
            </Link>
            <Link href="/news/kasugai-gujo-odori-vol3" className="group block" style={{ textDecoration: "none", color: "inherit" }}>
              <div
                className="relative rounded-lg overflow-hidden"
                style={{ aspectRatio: "16/9" }}
              >
                <Image
                  src="/images/news/thumb/kasugai-gujo-odori-vol3.jpg"
                  alt="地域と人をつなぐ挑戦。第3回かすがい郡上踊りにステージ参加します！"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div style={{ marginTop: 16 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: "#5A5A5A" }}>
                    2026-04-16
                  </span>
                  <span
                    style={{
                      fontSize: 11,
                      color: "#C84B2F",
                      border: "1px solid #C84B2F",
                      padding: "2px 10px",
                      borderRadius: 2,
                    }}
                  >
                    取り組み
                  </span>
                </div>
                <p
                  className="font-bold group-hover:text-accent transition-colors"
                  style={{ fontSize: 15, color: "#222", lineHeight: 1.6 }}
                >
                  地域と人をつなぐ挑戦。第3回かすがい郡上踊りにステージ参加します！
                </p>
              </div>
            </Link>
            <Link href="/news/one-dining-table-fes-vol4" className="group block" style={{ textDecoration: "none", color: "inherit" }}>
              <div
                className="relative rounded-lg overflow-hidden"
                style={{ aspectRatio: "16/9" }}
              >
                <Image
                  src="/images/news/thumb/one-dining-table-fes-vol4.jpg"
                  alt="【今年も出店決定】One Dining Table Fes vol.4 にSingが参加します！"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div style={{ marginTop: 16 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: "#5A5A5A" }}>
                    2026-04-16
                  </span>
                  <span
                    style={{
                      fontSize: 11,
                      color: "#C84B2F",
                      border: "1px solid #C84B2F",
                      padding: "2px 10px",
                      borderRadius: 2,
                    }}
                  >
                    ブログ
                  </span>
                </div>
                <p
                  className="font-bold group-hover:text-accent transition-colors"
                  style={{ fontSize: 15, color: "#222", lineHeight: 1.6 }}
                >
                  【今年も出店決定】One Dining Table Fes vol.4 にSingが参加します！
                </p>
              </div>
            </Link>
            <Link href="/news/technoshinei-chubu-rugby" className="group block" style={{ textDecoration: "none", color: "inherit" }}>
              <div
                className="relative rounded-lg overflow-hidden"
                style={{ aspectRatio: "16/9" }}
              >
                <Image
                  src="/images/news/thumb/technoshinei-chubu-rugby.jpg"
                  alt="株式会社テクノシンエイ様より中部大学ラグビー部へ温かいご支援"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div style={{ marginTop: 16 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: "#5A5A5A" }}>
                    2026-04-15
                  </span>
                  <span
                    style={{
                      fontSize: 11,
                      color: "#C84B2F",
                      border: "1px solid #C84B2F",
                      padding: "2px 10px",
                      borderRadius: 2,
                    }}
                  >
                    取り組み
                  </span>
                </div>
                <p
                  className="font-bold group-hover:text-accent transition-colors"
                  style={{ fontSize: 15, color: "#222", lineHeight: 1.6 }}
                >
                  株式会社テクノシンエイ様より中部大学ラグビー部へ温かいご支援
                </p>
              </div>
            </Link>
            <Link href="/news/renewal" className="group block" style={{ textDecoration: "none", color: "inherit" }}>
              <div
                className="relative rounded-lg overflow-hidden"
                style={{ aspectRatio: "16/9" }}
              >
                <Image
                  src="/images/news/thumb/renewal.jpg"
                  alt="ホームページをリニューアルしました"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div style={{ marginTop: 16 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: "#5A5A5A" }}>
                    2026-04-03
                  </span>
                  <span
                    style={{
                      fontSize: 11,
                      color: "#C84B2F",
                      border: "1px solid #C84B2F",
                      padding: "2px 10px",
                      borderRadius: 2,
                    }}
                  >
                    ブログ
                  </span>
                </div>
                <p
                  className="font-bold group-hover:text-accent transition-colors"
                  style={{ fontSize: 15, color: "#222", lineHeight: 1.6 }}
                >
                  ホームページをリニューアルしました
                </p>
              </div>
            </Link>
          </div>

          <div className="flex items-center mt-14">
            <Link
              href="/news"
              className="inline-flex items-center gap-6 text-[#222222] group"
            >
              <span className="text-[18px] font-bold tracking-wide">NEWS</span>
              <span
                className="flex items-center justify-center rounded-full bg-accent group-hover:scale-105 transition-transform"
                style={{ width: "80px", height: "80px" }}
              >
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Fixed CTA (SP only) */}
      <FixedCTA />
    </main>
  );
}
