"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";

const allNews: { date: string; category: string; title: string; thumbnail?: string; thumbnailPosition?: string; slug: string }[] = [
  {
    date: "2026-12-17",
    category: "取り組み",
    title: "NPO法人つむぐ様へ、お野菜を寄付しました",
    thumbnail: "/images/news/thumb/tsumugi-vegetable-donation.jpg",
    slug: "tsumugi-vegetable-donation",
  },
  {
    date: "2026-11-17",
    category: "ブログ",
    title: "【出会いに感謝】株式会社Will Heartの田中涼子様と春日井のつながりを発信！",
    thumbnail: "/images/news/thumb/will-heart.jpg",
    slug: "will-heart",
  },
  {
    date: "2026-11-13",
    category: "ブログ",
    title: "【出会いに感謝】「月刊Sing春日井」アンバサダーのP-Locoの皆様と春日井の魅力を発信！",
    thumbnail: "/images/news/thumb/p-loco-ambassador.jpg",
    slug: "p-loco-ambassador",
  },
  {
    date: "2026-11-13",
    category: "ブログ",
    title: "【出会いに感謝】株式会社中根工業の中根秀様と人を大切にする会社づくりを発信！",
    thumbnail: "/images/news/thumb/nakane-foundry.jpg",
    slug: "nakane-foundry",
  },
  {
    date: "2026-11-09",
    category: "ブログ",
    title: "【出会いに感謝】春日井書道教室の北谷りさ様と地域の魅力を発信！",
    thumbnail: "/images/news/thumb/kasugai-shodo-kitatani.jpg",
    slug: "kasugai-shodo-kitatani",
  },
  {
    date: "2026-11-06",
    category: "ブログ",
    title: "【出会いに感謝】名古屋パイプ株式会社の尾之内様と企業の魅力を発信！",
    thumbnail: "/images/news/thumb/nagoya-pipe.jpg",
    slug: "nagoya-pipe",
  },
  {
    date: "2026-11-05",
    category: "ブログ",
    title: "【出会いに感謝】CCNet春日井局の皆様と地域の魅力を発信！",
    thumbnail: "/images/news/thumb/ccnet-kasugai.jpg",
    slug: "ccnet-kasugai",
  },
  {
    date: "2026-11-04",
    category: "ブログ",
    title: "【出会いに感謝】「月刊Sing春日井」アンバサダーのサボはる様（株式会社TERASU 木下雅博様）と地域の魅力を発信！",
    thumbnail: "/images/news/thumb/saboharu-ambassador.jpg",
    slug: "saboharu-ambassador",
  },
  {
    date: "2026-11-02",
    category: "ブログ",
    title: "【出会いに感謝】「月刊Sing春日井」アンバサダーのはるこま様と地域の魅力を発信！",
    thumbnail: "/images/news/thumb/harukoma-ambassador.jpg",
    slug: "harukoma-ambassador",
  },
  {
    date: "2026-10-30",
    category: "取り組み",
    title: "初めての野菜収穫！noridaGARDEN&co.さんのレンタル畑でたくさんの小松菜を収穫しました",
    thumbnail: "/images/news/thumb/rental-farm-first-harvest.jpg",
    slug: "rental-farm-first-harvest",
  },
  {
    date: "2026-10-30",
    category: "ブログ",
    title: "サンマルシェ50周年で地域を盛り上げる！高蔵寺ニュータウンセンター開発株式会社 水谷有人様に感謝",
    thumbnail: "/images/news/thumb/sunmarche-kozoji-50th.jpg",
    slug: "sunmarche-kozoji-50th",
  },
  {
    date: "2026-10-30",
    category: "ブログ",
    title: "「でらっくす・ボーイズ（BOYS AND MEN）」の皆さんをBizreaで取材しました！",
    thumbnail: "/images/news/thumb/bizrea-boysandmen-interview.jpg",
    slug: "bizrea-boysandmen-interview",
  },
  {
    date: "2026-10-20",
    category: "取り組み",
    title: "【BALL PARK LAND 2026 ＆ 輝友杯 開催のお知らせ】12月19日・20日、愛知学院大学 日進キャンパスにて開催！",
    thumbnail: "/images/news/thumb/ball-park-land-2026.jpg",
    slug: "ball-park-land-2026",
  },
  {
    date: "2026-10-02",
    category: "ブログ",
    title: "何を食べても美味しい！春日井の中華料理「Chinese Dining 杏子楼」さんへ",
    thumbnail: "/images/news/thumb/kyoshiro-kasugai.jpg",
    slug: "kyoshiro-kasugai",
  },
  {
    date: "2026-10-02",
    category: "ブログ",
    title: "今池のお祭りへ！nobodyknows+さんのライブを楽しんできました！",
    thumbnail: "/images/news/thumb/imaike-festival-nobodyknows.jpg",
    slug: "imaike-festival-nobodyknows",
  },
  {
    date: "2026-10-02",
    category: "取り組み",
    title: "レンタル畑で野菜を植えました！大根・ロメインレタス・ガーデンレタスの成長記録！",
    thumbnail: "/images/news/thumb/rental-farm-planting.jpg",
    slug: "rental-farm-planting",
  },
  {
    date: "2026-10-02",
    category: "取り組み",
    title: "「月刊Sing春日井」が中部大学に設置スタート！",
    thumbnail: "/images/news/thumb/sing-kasugai-chubu-univ.jpg",
    slug: "sing-kasugai-chubu-univ",
  },
  {
    date: "2026-09-14",
    category: "取り組み",
    title: "Singでもレンタル畑をスタートします！",
    thumbnail: "/images/news/thumb/sing-rental-farm.jpg",
    slug: "sing-rental-farm",
  },
  {
    date: "2026-09-14",
    category: "ブログ",
    title: "11月22日開催！「関田区フェス」が篠木公園で開催されます",
    thumbnail: "/images/news/thumb/sekida-fes-2026.jpg",
    slug: "sekida-fes-2026",
  },
  {
    date: "2026-09-14",
    category: "ブログ",
    title: "「月刊Sing春日井」創刊！春日井市内の各所で配布しています",
    thumbnail: "/images/news/thumb/sing-kasugai-launch.jpg",
    slug: "sing-kasugai-launch",
  },
  {
    date: "2026-09-03",
    category: "ブログ",
    title: "「毎日が就活」ようへいさんをBizreaで取材しました！",
    thumbnail: "/images/news/thumb/bizrea-yohei-interview.jpg",
    slug: "bizrea-yohei-interview",
  },
  {
    date: "2026-08-31",
    category: "ブログ",
    title: "前田奈子さんをBizreaで取材しました！",
    thumbnail: "/images/news/thumb/bizrea-maeda-nako-interview.jpg",
    slug: "bizrea-maeda-nako-interview",
  },
  {
    date: "2026-08-31",
    category: "ブログ",
    title: "nobodyknows+ ノリ・ダ・ファンキーシビレサスさんを取材しました！",
    thumbnail: "/images/news/thumb/bizrea-nobodyknows-interview.jpg",
    slug: "bizrea-nobodyknows-interview",
  },
  {
    date: "2026-08-31",
    category: "ブログ",
    title: "【取材決定】春日井市の魅力を発信する「サボはる」さんを月刊Sing春日井で取材します！",
    thumbnail: "/images/news/thumb/sabo-haru-interview.jpg",
    slug: "sabo-haru-interview",
  },
  {
    date: "2026-08-28",
    category: "取り組み",
    title: "誠信高校サッカー部を応援しています",
    thumbnail: "/images/news/thumb/seishin-soccer-support.jpg",
    slug: "seishin-soccer-support",
  },
  {
    date: "2026-05-11",
    category: "ブログ",
    title: "健康経営優良法人認定祝賀フォーラムに参加しました",
    thumbnail: "/images/news/thumb/kenko-keiei-2026-forum.jpg",
    slug: "kenko-keiei-2026-forum",
  },
  {
    date: "2026-04-16",
    category: "取り組み",
    title: "地域と人をつなぐ挑戦。第3回かすがい郡上踊りにステージ参加します！",
    thumbnail: "/images/news/thumb/kasugai-gujo-odori-vol3.jpg",
    slug: "kasugai-gujo-odori-vol3",
  },
  {
    date: "2026-04-16",
    category: "ブログ",
    title: "【今年も出店決定】One Dining Table Fes vol.4 にSingが参加します！",
    thumbnail: "/images/news/thumb/one-dining-table-fes-vol4.jpg",
    slug: "one-dining-table-fes-vol4",
  },
  {
    date: "2026-04-15",
    category: "取り組み",
    title: "株式会社テクノシンエイ様より中部大学ラグビー部へ温かいご支援",
    thumbnail: "/images/news/thumb/technoshinei-chubu-rugby.jpg",
    slug: "technoshinei-chubu-rugby",
  },
  {
    date: "2026-04-03",
    category: "ブログ",
    title: "ホームページをリニューアルしました",
    thumbnail: "/images/news/thumb/renewal.jpg",
    slug: "renewal",
  },
];

const categories = ["すべて", "ブログ", "取り組み"];

export default function NewsPage() {
  const [activeCategory, setActiveCategory] = useState("すべて");

  const filteredNews =
    activeCategory === "すべて"
      ? allNews
      : allNews.filter((item) => item.category === activeCategory);

  return (
    <>
      <PageHeader label="NEWS" title="新着情報" />

      <section
        style={{
          backgroundColor: "#fff",
          paddingTop: 80,
          paddingBottom: 120,
        }}
      >
        <div
          style={{
            maxWidth: 900,
            margin: "0 auto",
            paddingLeft: 20,
            paddingRight: 20,
          }}
        >
          {/* Category Filter Tabs */}
          <div
            style={{
              display: "flex",
              gap: 24,
              marginBottom: 40,
            }}
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                style={{
                  background: "none",
                  border: "none",
                  borderBottom:
                    activeCategory === cat
                      ? "2px solid #C84B2F"
                      : "2px solid transparent",
                  color: activeCategory === cat ? "#C84B2F" : "#5A5A5A",
                  fontSize: 14,
                  fontWeight: 500,
                  paddingBottom: 8,
                  cursor: "pointer",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => {
                  if (activeCategory !== cat) {
                    e.currentTarget.style.color = "#C84B2F";
                  }
                }}
                onMouseLeave={(e) => {
                  if (activeCategory !== cat) {
                    e.currentTarget.style.color = "#5A5A5A";
                  }
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* News List */}
          <div>
            {filteredNews.map((item, index) => (
              <Link
                key={`${item.date}-${item.title}`}
                href={`/news/${item.slug}`}
                style={{
                  display: "block",
                  borderTop: index === 0 ? "1px solid #E8E4DE" : "none",
                  borderBottom: "1px solid #E8E4DE",
                  paddingTop: 20,
                  paddingBottom: 20,
                  textDecoration: "none",
                  color: "inherit",
                }}
              >
                {/* PC Layout */}
                <div className="news-row-pc">
                  {item.thumbnail && (
                    <div style={{ width: 160, aspectRatio: "16 / 9", flexShrink: 0, marginRight: 20, position: "relative", borderRadius: 4, overflow: "hidden" }}>
                      <Image src={item.thumbnail} alt={item.title} fill style={{ objectFit: "cover", objectPosition: item.thumbnailPosition ?? "center" }} />
                    </div>
                  )}
                  <div style={{ display: "flex", flexDirection: "column", gap: 8, flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <span
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: 14,
                          color: "#5A5A5A",
                        }}
                      >
                        {item.date}
                      </span>
                      <span
                        style={{
                          fontSize: 12,
                          color: "#C84B2F",
                          border: "1px solid #C84B2F",
                          padding: "2px 12px",
                          borderRadius: 2,
                        }}
                      >
                        {item.category}
                      </span>
                    </div>
                    <span
                      className="news-title"
                      style={{
                        fontSize: 15,
                        color: "#222",
                        transition: "color 0.2s",
                      }}
                    >
                      {item.title}
                    </span>
                  </div>
                </div>

                {/* SP Layout */}
                <div className="news-row-sp">
                  {item.thumbnail && (
                    <div style={{ width: "100%", aspectRatio: "16 / 9", position: "relative", borderRadius: 4, overflow: "hidden", marginBottom: 12 }}>
                      <Image src={item.thumbnail} alt={item.title} fill style={{ objectFit: "cover", objectPosition: item.thumbnailPosition ?? "center" }} />
                    </div>
                  )}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      marginBottom: 8,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: 14,
                        color: "#5A5A5A",
                      }}
                    >
                      {item.date}
                    </span>
                    <span
                      style={{
                        fontSize: 12,
                        color: "#C84B2F",
                        border: "1px solid #C84B2F",
                        padding: "2px 12px",
                        borderRadius: 2,
                      }}
                    >
                      {item.category}
                    </span>
                  </div>
                  <div
                    style={{
                      fontSize: 15,
                      color: "#222",
                    }}
                  >
                    {item.title}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <style jsx>{`
        @media (min-width: 768px) {
          .news-row-pc {
            display: flex;
            align-items: center;
          }
          .news-row-sp {
            display: none;
          }
        }
        @media (max-width: 767px) {
          .news-row-pc {
            display: none;
          }
          .news-row-sp {
            display: block;
          }
        }
        a:hover .news-title {
          color: #C84B2F !important;
        }
        @media (max-width: 767px) {
          div[style*="gap: 24px"] {
            gap: 16px !important;
          }
        }
      `}</style>
    </>
  );
}
