"use client";

import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";

const articles: Record<
  string,
  { date: string; category: string; title: string; thumbnail: string; thumbnailPosition?: string; body: React.ReactNode }
> = {
  "tsumugi-vegetable-donation": {
    date: "2026-12-17",
    category: "取り組み",
    title: "NPO法人つむぐ様へ、お野菜を寄付しました",
    thumbnail: "/images/news/thumb/tsumugi-vegetable-donation.jpg",
    body: (
      <>
        <p>
          このたび株式会社Singは、大根・じゃがいも・ロメインレタスをNPO法人つむぐ様へ寄付させていただきました。
        </p>

        <p>
          これらのお野菜は、noridaGARDEN&amp;Co.さんの畑で育ちました。Singもここで畑をお借りして、お野菜づくりに関わらせてもらっています。
        </p>

        <div className="article-gallery article-gallery--pair">
          <div className="article-image">
            <Image
              src="/images/news/tsumugi-daikon.jpg"
              alt="収穫したての大根"
              width={1206}
              height={904}
              sizes="(max-width: 780px) 50vw, 390px"
              style={{ width: "100%", height: "auto" }}
            />
          </div>
          <div className="article-image">
            <Image
              src="/images/news/tsumugi-potato.jpg"
              alt="ころんと実ったじゃがいも"
              width={1206}
              height={904}
              sizes="(max-width: 780px) 50vw, 390px"
              style={{ width: "100%", height: "auto" }}
            />
          </div>
        </div>

        <p>
          noridaGARDEN&amp;Co.さんは「農業を、ツールに。」を掲げ、企業向けに畑を使ったさまざまな活動を手がけています。
        </p>
        <ul>
          <li>社員同士の交流や福利厚生：収穫体験や、社員の家族も参加できるイベント</li>
          <li>地域とのつながり：マルシェの開催や、収穫したお野菜の寄付</li>
          <li>会社の発信：畑での活動をそのままSNSや採用広報の材料にできる</li>
        </ul>
        <p>
          畑の使い方はアイデア次第で無限大です。「こんなことできるかな？」という思いつきから、その会社らしい活用法を一緒に形にしてくれるのも魅力です。
        </p>
        <p>
          土づくりや水やりなど毎日の手入れは、すべてお任せできます。そのため、収穫やイベントのときに気軽に足を運ぶだけで、旬のお野菜がしっかり育ちます。今回の大根やじゃがいもも、丁寧に育てていただいたおかげで、立派に実りました。
        </p>

        <div className="article-gallery">
          <div className="article-image">
            <Image
              src="/images/news/tsumugi-box.jpg"
              alt="ロメインレタスと大根を箱に詰めて"
              width={1206}
              height={904}
              sizes="(max-width: 780px) 100vw, 780px"
              style={{ width: "100%", height: "auto" }}
            />
          </div>
        </div>

        <h3>■畑から、地域の食卓へ</h3>
        <p>
          大切にされているのは、畑を通じて「人と、企業と、地域をつなぐ」こと。Singも収穫したお野菜を地域に届けたいと考え、今回つむぐ様へお渡しすることにしました。地域の方々の食卓に少しでも役立てていただければうれしいです。
        </p>
        <p>NPO法人つむぐ様、受け取っていただきありがとうございました。</p>

        <h3>■畑を活用してみたい企業の方へ</h3>
        <p>
          会社の目的に合わせて、畑の使い方を一緒に考えてもらえます。最初の相談は無料です。
        </p>
        <p>
          【noridaGARDEN&amp;Co.】
          <br />
          <a href="https://noridagardenco.com/" target="_blank" rel="noopener noreferrer">
            https://noridagardenco.com/
          </a>
        </p>
      </>
    ),
  },
  "will-heart": {
    date: "2026-11-17",
    category: "ブログ",
    title: "【出会いに感謝】株式会社Will Heartの田中涼子様と春日井のつながりを発信！",
    thumbnail: "/images/news/thumb/will-heart.jpg",
    body: (
      <>
        <p>いつもお世話になっている、株式会社Will Heart 代表取締役 田中涼子様！</p>
        <p>いつも本当にありがとうございます！</p>
        <p>春日井YEGでの活動を通じて、さまざまなご縁や交流の機会をいただき、心から感謝しております！</p>
        <p>地域の未来を考え、春日井をもっと盛り上げていこうとする活動の中で、こうしてご一緒できることをとても嬉しく思っています！</p>
        <p>また、介護を通じて「その人らしい暮らし」を支える株式会社Will Heart様。</p>
        <p>人とのつながりや、一人ひとりを大切にする想いがとても素敵です！</p>
        <p>私たちも、人と人、企業と地域をつなぎながら、春日井の魅力をもっと多くの方々に届けていきたいと思います！</p>
        <p>田中様、いつも本当にありがとうございます！</p>
        <p>これからもどうぞよろしくお願いいたします！</p>
        <p>感謝！感謝です！</p>
        <p>
          株式会社Will Heartのホームページはこちら
          <br />
          <a href="https://willheart-inc.com/" target="_blank" rel="noopener noreferrer">
            https://willheart-inc.com/
          </a>
        </p>
        <p>
          株式会社Will HeartのInstagramはこちら
          <br />
          <a href="https://www.instagram.com/will_heart_co.ltd_/" target="_blank" rel="noopener noreferrer">
            @will_heart_co.ltd_
          </a>
        </p>
      </>
    ),
  },
  "p-loco-ambassador": {
    date: "2026-11-13",
    category: "ブログ",
    title: "【出会いに感謝】「月刊Sing春日井」アンバサダーのP-Locoの皆様と春日井の魅力を発信！",
    thumbnail: "/images/news/thumb/p-loco-ambassador.jpg",
    body: (
      <>
        <p>いつもお世話になっている、名古屋を中心に活動するアイドルグループ「P-Loco」の皆様！</p>
        <p>
          小林あい様
          <br />
          藤堂月ヨ様
          <br />
          佐々木明音様
        </p>
        <p>いつも本当にありがとうございます！</p>
        <p>
          「月刊Sing春日井」のアンバサダーとしてご協力いただき、さらにSNS撮影でもご一緒させていただけることを、とても嬉しく思っています！
        </p>
        <p>いつも明るい笑顔と元気で撮影を盛り上げてくださる皆様！</p>
        <p>こうした素敵な出会いやつながりに、心から感謝しています！</p>
        <p>これからも一緒に春日井の魅力を発信し、地域を盛り上げていけたら嬉しいです！</p>
        <p>P-Locoの皆様、いつも本当にありがとうございます！</p>
        <p>これからもどうぞよろしくお願いいたします！</p>
        <p>感謝！感謝です！</p>
        <p>
          P-Loco OfficeのInstagramはこちら
          <br />
          <a href="https://www.instagram.com/ploco8826/" target="_blank" rel="noopener noreferrer">
            @ploco8826
          </a>
        </p>
        <p>
          小林あい様
          <br />
          <a href="https://www.instagram.com/p_loco_ai/" target="_blank" rel="noopener noreferrer">
            @p_loco_ai
          </a>
        </p>
        <p>
          藤堂月ヨ様
          <br />
          <a href="https://www.instagram.com/p_locotsukiyo/" target="_blank" rel="noopener noreferrer">
            @p_locotsukiyo
          </a>
        </p>
        <p>
          佐々木明音様
          <br />
          <a href="https://www.instagram.com/akn_ssk1115/" target="_blank" rel="noopener noreferrer">
            @akn_ssk1115
          </a>
        </p>
      </>
    ),
  },
  "nakane-foundry": {
    date: "2026-11-13",
    category: "ブログ",
    title: "【出会いに感謝】株式会社中根工業の中根秀様と人を大切にする会社づくりを発信！",
    thumbnail: "/images/news/thumb/nakane-foundry.jpg",
    body: (
      <>
        <p>いつもお世話になっている、株式会社中根工業の中根秀様！</p>
        <p>いつも本当にありがとうございます！</p>
        <p>愛知県西尾市で鋳物づくりに取り組まれている中根工業様！</p>
        <p>
          人財育成や組織開発を通じてご一緒させていただき、人を大切にする会社づくりに関わらせていただけることを、とても嬉しく思っています！
        </p>
        <p>企業の成長を支えるのは、そこで働く一人ひとりの力。</p>
        <p>これからも人が育ち、活躍できる組織づくりを一緒に目指していけたら嬉しいです！</p>
        <p>こうした素敵なご縁に、心から感謝しています！</p>
        <p>中根様、いつも本当にありがとうございます！</p>
        <p>これからもどうぞよろしくお願いいたします！</p>
        <p>感謝！感謝です！</p>
        <p>
          株式会社中根工業のホームページはこちら
          <br />
          <a href="https://nakane-foundry.co.jp/" target="_blank" rel="noopener noreferrer">
            https://nakane-foundry.co.jp/
          </a>
        </p>
      </>
    ),
  },
  "kasugai-shodo-kitatani": {
    date: "2026-11-09",
    category: "ブログ",
    title: "【出会いに感謝】春日井書道教室の北谷りさ様と地域の魅力を発信！",
    thumbnail: "/images/news/thumb/kasugai-shodo-kitatani.jpg",
    body: (
      <>
        <p>いつもお世話になっている、春日井書道教室の北谷りさ様！</p>
        <p>いつも本当にありがとうございます！</p>
        <p>
          書道を通じた子どもたちへの活動や、春日井の地域に貢献する取り組みなど、さまざまな形で地域を盛り上げていらっしゃる北谷様！
        </p>
        <p>子どもたちの成長を大切にしながら、地域のために活動されている姿がとても素敵です！</p>
        <p>私たちも、地域で頑張る方々の想いや活動をもっと多くの人に届け、春日井の魅力を広げていきたいと思います！</p>
        <p>こうして素敵なご縁をいただけたことに、心から感謝しております！</p>
        <p>北谷様、いつも本当にありがとうございます！</p>
        <p>これからもどうぞよろしくお願いいたします！</p>
        <p>感謝！感謝です！</p>
        <p>
          北谷様のInstagramはこちら
          <br />
          <a href="https://www.instagram.com/noutore_shodo_risa/" target="_blank" rel="noopener noreferrer">
            @noutore_shodo_risa
          </a>
        </p>
      </>
    ),
  },
  "nagoya-pipe": {
    date: "2026-11-06",
    category: "ブログ",
    title: "【出会いに感謝】名古屋パイプ株式会社の尾之内様と企業の魅力を発信！",
    thumbnail: "/images/news/thumb/nagoya-pipe.jpg",
    body: (
      <>
        <p>いつもお世話になっている、名古屋パイプ株式会社の尾之内様！</p>
        <p>いつも本当にありがとうございます！</p>
        <p>
          採用支援をはじめ、ホームページ制作やプロモーション動画制作など、さまざまな形でご一緒させていただき、心から感謝しております！
        </p>
        <p>企業が持つ魅力や強み、そこで働く人たちの想いを、もっと多くの方々に届けたい。</p>
        <p>そんな想いを大切にしながら、これからも名古屋パイプ株式会社様の魅力を発信していきたいと思います！</p>
        <p>現在は新しいホームページも制作中！完成が今から楽しみです！</p>
        <p>尾之内様、いつも本当にありがとうございます！</p>
        <p>これからもどうぞよろしくお願いいたします！</p>
        <p>
          名古屋パイプ株式会社のホームページはこちら
          <br />
          <a href="http://www.meipai.co.jp/company/" target="_blank" rel="noopener noreferrer">
            http://www.meipai.co.jp/company/
          </a>
          <br />
          ※現在、新しいホームページを制作中です。
        </p>
      </>
    ),
  },
  "ccnet-kasugai": {
    date: "2026-11-05",
    category: "ブログ",
    title: "【出会いに感謝】CCNet春日井局の皆様と地域の魅力を発信！",
    thumbnail: "/images/news/thumb/ccnet-kasugai.jpg",
    body: (
      <>
        <p>いつもお世話になっている、CCNet春日井局の皆様！</p>
        <p>
          稲吉智章様
          <br />
          小林 隆様
          <br />
          山田勝之様
        </p>
        <p>いつも本当にありがとうございます！</p>
        <p>
          番組の企画についてのお話や、春日井の街をもっと盛り上げていくためのアイデアなど、いつも素敵なお話をさせていただき、感謝の気持ちでいっぱいです！
        </p>
        <p>地域の魅力を発信し、人と人、企業と地域をつないでいく。</p>
        <p>そんな想いを共有できる皆様とのご縁を、これからも大切にしていきたいと思います！</p>
        <p>これからも一緒に春日井を盛り上げていけたら嬉しいです！</p>
        <p>CCNet春日井局の皆様、いつも本当にありがとうございます！</p>
        <p>
          CCNetのInstagramはこちら
          <br />
          <a href="https://www.instagram.com/ccnet.official/" target="_blank" rel="noopener noreferrer">
            @ccnet.official
          </a>
        </p>
      </>
    ),
  },
  "saboharu-ambassador": {
    date: "2026-11-04",
    category: "ブログ",
    title: "【出会いに感謝】「月刊Sing春日井」アンバサダーのサボはる様（株式会社TERASU 木下雅博様）と地域の魅力を発信！",
    thumbnail: "/images/news/thumb/saboharu-ambassador.jpg",
    body: (
      <>
        <p>いつもお世話になっている、株式会社TERASU 代表取締役「サボはる」の木下雅博様！</p>
        <p>
          「月刊Sing春日井」のアンバサダーとして、いつも地域の魅力を一緒に発信していただき、本当にありがとうございます！
        </p>
        <p>
          さらに、先日開催された「サンマルシェ高蔵寺50周年イベント」でもご一緒させていただき、素敵な時間を共有することができました！
        </p>
        <p>こうした素敵な出会いやつながりに、心から感謝しています！</p>
        <p>これからも一緒に春日井の魅力を発信し、地域を盛り上げていけたら嬉しいです！</p>
        <p>サボはるさん、いつも本当にありがとうございます！</p>
        <p>
          サボはるさんのInstagramはこちら
          <br />
          <a href="https://www.instagram.com/saboharu_kasugai/" target="_blank" rel="noopener noreferrer">
            @saboharu_kasugai
          </a>
        </p>
      </>
    ),
  },
  "harukoma-ambassador": {
    date: "2026-11-02",
    category: "ブログ",
    title: "【出会いに感謝】「月刊Sing春日井」アンバサダーのはるこま様と地域の魅力を発信！",
    thumbnail: "/images/news/thumb/harukoma-ambassador.jpg",
    body: (
      <>
        <p>いつもお世話になっている、はるこま様！</p>
        <p>
          「月刊Sing春日井」のアンバサダーとして、いつも地域の魅力を一緒に発信していただき、本当にありがとうございます！
        </p>
        <p>
          さらに、先日開催された「サンマルシェ高蔵寺50周年イベント」でもご一緒させていただき、素敵な時間を過ごすことができました！
        </p>
        <p>こうした出会いやつながりに、感謝の気持ちでいっぱいです！</p>
        <p>これからも一緒に春日井・小牧の魅力を発信し、地域を盛り上げていけたら嬉しいです！</p>
        <p>はるこま様、いつも本当にありがとうございます！</p>
        <p>
          はるこま様のInstagramはこちら
          <br />
          <a href="https://www.instagram.com/harukoma_kasugai.komaki/" target="_blank" rel="noopener noreferrer">
            @harukoma_kasugai.komaki
          </a>
        </p>
      </>
    ),
  },
  "rental-farm-first-harvest": {
    date: "2026-10-30",
    category: "取り組み",
    title: "初めての野菜収穫！noridaGARDEN&co.さんのレンタル畑でたくさんの小松菜を収穫しました",
    thumbnail: "/images/news/thumb/rental-farm-first-harvest.jpg",
    body: (
      <>
        <p>
          この度、noridaGARDEN&amp;co.さんのレンタル畑で、初めての野菜を収穫していただきました！
        </p>
        <p>記念すべき初収穫は、なんとこんなにたくさんの小松菜！</p>
        <p>大切に育てていただいた野菜を実際に収穫できることは、とてもうれしいですね。</p>
        <p>
          土に触れ、育て、収穫する。
          <br />
          そんな一つひとつの経験を大切にしながら、これからも新しい挑戦を楽しんでいきたいと思います！
        </p>
        <p>noridaGARDEN&amp;co.さん、素敵な小松菜をありがとうございました！</p>
        <p>これからの収穫も楽しみです。みんなでおいしくいただきます！</p>
        <p>
          noridaGARDEN&amp;co.さんのInstagramはこちら
          <br />
          <a href="https://www.instagram.com/noridagarden/" target="_blank" rel="noopener noreferrer">
            https://www.instagram.com/noridagarden/
          </a>
        </p>
      </>
    ),
  },
  "sunmarche-kozoji-50th": {
    date: "2026-10-30",
    category: "ブログ",
    title: "サンマルシェ50周年で地域を盛り上げる！高蔵寺ニュータウンセンター開発株式会社 水谷有人様に感謝",
    thumbnail: "/images/news/thumb/sunmarche-kozoji-50th.jpg",
    body: (
      <>
        <p>
          いつもお世話になっている、サンマルシェを運営する高蔵寺ニュータウンセンター開発株式会社の水谷有人様に、サンマルシェ50周年イベントや雑誌の企画にご協力いただきました！
        </p>
        <p>
          地域を盛り上げる素敵な取り組みにご一緒できることを、とてもうれしく思っています。
        </p>
        <p>水谷様、いつも本当にありがとうございます！</p>
        <p>
          サンマルシェ高蔵寺の最新情報は、公式Instagramからご覧いただけます。
          <br />
          <a href="https://www.instagram.com/sunmarche_kozoji/" target="_blank" rel="noopener noreferrer">
            @sunmarche_kozoji
          </a>
        </p>
        <p>
          Singでは、これからも地域の皆さまとのご縁を大切にしながら、春日井のまちを盛り上げる取り組みを発信してまいります。
        </p>
      </>
    ),
  },
  "bizrea-boysandmen-interview": {
    date: "2026-10-30",
    category: "ブログ",
    title: "「でらっくす・ボーイズ（BOYS AND MEN）」の皆さんをBizreaで取材しました！",
    thumbnail: "/images/news/thumb/bizrea-boysandmen-interview.jpg",
    body: (
      <>
        <p>
          この度、「でらっくす・ボーイズ（BOYS AND MEN）」の皆さんに、Bizreaの取材にご協力いただきました！
        </p>
        <p>
          今回はメンバー全員へのインタビューに加え、Bizreaの雑誌の表紙も飾っていただきました。素敵な出会いに、心より感謝申し上げます。
        </p>
        <p>
          皆さんの想いや魅力がたっぷり詰まった取材となりました。その内容を、Bizreaを通してお届けできることを大変うれしく思っています。
        </p>
        <p>取材内容の詳細は、今後Bizreaにて公開予定です。ぜひ公開を楽しみにお待ちください！</p>

        <h3>■ご協力いただいたメンバー</h3>
        <ul>
          <li>
            本田剛文さん（
            <a href="https://www.instagram.com/boymen_honda/" target="_blank" rel="noopener noreferrer">
              @boymen_honda
            </a>
            ）
          </li>
          <li>
            吉原雅斗さん（
            <a href="https://www.instagram.com/boymen_yoshi/" target="_blank" rel="noopener noreferrer">
              @boymen_yoshi
            </a>
            ）
          </li>
          <li>
            平松賢人さん（
            <a href="https://www.instagram.com/boymen_kento/" target="_blank" rel="noopener noreferrer">
              @boymen_kento
            </a>
            ）
          </li>
          <li>
            田村侑久さん（
            <a href="https://www.instagram.com/boymen_tamura/" target="_blank" rel="noopener noreferrer">
              @boymen_tamura
            </a>
            ）
          </li>
          <li>
            辻本達規さん（
            <a href="https://www.instagram.com/tsujimoto.tatsunori.camp/" target="_blank" rel="noopener noreferrer">
              @tsujimoto.tatsunori.camp
            </a>
            ）
          </li>
        </ul>

        <p>
          Singでは、これからもさまざまな分野で活躍する方々にスポットを当て、その人ならではの想いや魅力を発信してまいります。
        </p>
      </>
    ),
  },
  "ball-park-land-2026": {
    date: "2026-10-20",
    category: "取り組み",
    title: "【BALL PARK LAND 2026 ＆ 輝友杯 開催のお知らせ】12月19日・20日、愛知学院大学 日進キャンパスにて開催！",
    thumbnail: "/images/news/thumb/ball-park-land-2026.jpg",
    body: (
      <>
        <p>
          12月19日（土）・20日（日）、愛知学院大学 日進キャンパスにて家族で1日楽しめる大型ファミリーイベント
          <strong>「BALL PARK LAND 2026」</strong>を開催します！
        </p>
        <p>テーマ「冒険がいっぱい！遊びの王国が2日間だけ現れる！」</p>

        <h3>■イベント概要</h3>
        <p style={{ marginBottom: 8 }}>・開催日：2026年12月19日（土）・20日（日）</p>
        <p style={{ marginBottom: 8 }}>・時間：10:30〜16:00</p>
        <p style={{ marginBottom: 8 }}>・会場：愛知学院大学 日進キャンパス</p>
        <p style={{ marginBottom: 8 }}>・入場：無料</p>
        <p>・対象：ご家族・お子さま・お友達同士で楽しめます</p>

        <p>会場では、こんなコンテンツが楽しめます。</p>
        <ul>
          <li>誰でも楽しめるスポーツアクティビティ</li>
          <li>体験コンテンツに挑戦して冒険スタンプを集めよう！</li>
          <li>キッチンカーで食べて楽しむ！</li>
          <li>愛知県の有名駄菓子がいっぱいもらえるエリアも！</li>
          <li>野外ステージでキッズダンス！</li>
          <li>Nintendo Switch 2などが当たる豪華抽選会も開催！</li>
        </ul>

        <h3>■輝友杯 2026 NISSHIN NAGAKUTE DIVISION</h3>
        <p>
          さらに、同会場では<strong>「輝友杯 2026 NISSHIN NAGAKUTE DIVISION」</strong>も開催します。
        </p>
        <ul>
          <li>12月19日（土）：バスケットボール</li>
          <li>12月20日（日）：サッカー</li>
          <li>対象：小学4〜6年生</li>
          <li>勝敗だけではなく「スポーツって楽しい！」を大切にした大会</li>
          <li>個人エントリー制</li>
          <li>お友達同士など複数人でのエントリーも可能</li>
        </ul>
        <p>
          参加をご希望の方は、下記チラシ内の各競技エントリーQRコードよりお申し込みください。
          <br />
          もしくは、URLよりアクセスをお願いします。
        </p>
        <p>
          【サッカー版輝友杯に興味がある方はコチラ】
          <br />
          <a href="https://kiyuhai2026soccer.peatix.com" target="_blank" rel="noopener noreferrer">
            https://kiyuhai2026soccer.peatix.com
          </a>
        </p>
        <p>
          【バスケ版輝友杯に興味がある方はコチラ】
          <br />
          <a href="https://kiyuhai2026basketball.peatix.com" target="_blank" rel="noopener noreferrer">
            https://kiyuhai2026basketball.peatix.com
          </a>
        </p>

        <p>ぜひご家族・ご友人と一緒に、12月19日・20日は“遊びの王国”へ！</p>

        <div className="article-gallery">
          <div className="article-image">
            <Image
              src="/images/news/ball-park-land-2026.jpg"
              alt="BALL PARK LAND 2026 ＆ 輝友杯 2026 NISSHIN NAGAKUTE DIVISION チラシ"
              width={1414}
              height={2000}
              sizes="(max-width: 780px) 100vw, 780px"
              style={{ width: "100%", height: "auto" }}
            />
          </div>
        </div>
      </>
    ),
  },
  "kyoshiro-kasugai": {
    date: "2026-10-02",
    category: "ブログ",
    title: "何を食べても美味しい！春日井の中華料理「Chinese Dining 杏子楼」さんへ",
    thumbnail: "/images/news/thumb/kyoshiro-kasugai.jpg",
    body: (
      <>
        <p>
          今回は、いつもお世話になっている中華料理のお店、<strong>「Chinese Dining 杏子楼」</strong>さんへ行ってきました！🥟✨
        </p>
        <p>
          春日井市如意申町にある「Chinese Dining 杏子楼」さんは、中華料理を楽しめるお店です。私たちもいつも美味しい中華料理をたくさんいただいています！
        </p>
        <p>
          杏子楼さんの魅力は、なんといっても美味しい料理！いろいろな料理をいただいていますが、「何を食べても美味しい！」と思える、そんなお気に入りのお店です😋✨美味しい料理をいただきながら、楽しい時間を過ごさせていただいています。
        </p>
        <p>
          そして、いつも温かく迎えてくださる大将！美味しい料理をいただけることはもちろんですが、こうしてお店の方とお話ししたり、楽しい時間を過ごせるのも嬉しいですね😊
        </p>
        <p>
          大将！いつもありがとうございます！
          <br />
          これからも美味しい中華料理を楽しみにしています！
        </p>
        <p>
          春日井で中華料理を食べたい方は、ぜひ「Chinese Dining 杏子楼」さんへ！ランチ・ディナーともに営業されており、予約も可能です。最新の営業時間や営業日は、来店前に店舗情報をご確認ください。
        </p>
        <p>美味しい料理と大将の温かい雰囲気を、ぜひ皆さんも楽しんでみてください🥟✨</p>
        <p>
          📍Chinese Dining 杏子楼
          <br />
          愛知県春日井市如意申町7-12-5
        </p>
        <p>
          【食べログ】
          <br />
          <a href="https://s.tabelog.com/aichi/A2303/A230301/23095544/" target="_blank" rel="noopener noreferrer">
            https://s.tabelog.com/aichi/A2303/A230301/23095544/
          </a>
        </p>
      </>
    ),
  },
  "imaike-festival-nobodyknows": {
    date: "2026-10-02",
    category: "ブログ",
    title: "今池のお祭りへ！nobodyknows+さんのライブを楽しんできました！",
    thumbnail: "/images/news/thumb/imaike-festival-nobodyknows.jpg",
    body: (
      <>
        <p>9月21日、今池で開催されたお祭りに遊びに行ってきました！🏮✨</p>
        <p>
          今回のお目当てのひとつは、<strong>nobodyknows+さんのライブ</strong>！会場はたくさんの方で盛り上がっていて、音楽とお祭りの熱気を一緒に楽しむことができました🎤🔥
        </p>
        <p>
          そしていつもお仕事でもご一緒させていただいているノリさんに、無事にお会いすることができました😊普段のお仕事の場とはまた違い、お祭りの会場でお会いすると、なんだか新鮮な感じがしますね！
        </p>
        <p>ノリさん、いつもありがとうございます！</p>
        <p>
          音楽を楽しんだり、お祭りの雰囲気を味わったり。とても楽しく、充実した一日になりました✨
        </p>
        <p>
          こうした地域のお祭りやイベントに足を運ぶと、普段とは違った出会いや楽しみがありますね。これからも地域のイベントに参加しながら、楽しい出来事や素敵な出会いをお届けしていきたいと思います！
        </p>
        <p>今池のお祭り、最高でした！🏮✨</p>
        <p>
          そして改めて、
          <br />
          ノリさん、いつもありがとうございます！
        </p>
      </>
    ),
  },
  "rental-farm-planting": {
    date: "2026-10-02",
    category: "取り組み",
    title: "レンタル畑で野菜を植えました！大根・ロメインレタス・ガーデンレタスの成長記録！",
    thumbnail: "/images/news/thumb/rental-farm-planting.jpg",
    body: (
      <>
        <p>私たちが借りているレンタル畑。</p>
        <p>
          今回は、その畑の近況をご紹介します🌱
          <br />
          少しずつ畑の準備を進めながら、今回は新しい野菜を植えました！
        </p>
        <p>今回植えたのは、こちらの3種類です🥬 🥕</p>
        <ul>
          <li>大根</li>
          <li>ロメインレタス</li>
          <li>ガーデンレタス</li>
        </ul>
        <p>
          これからそれぞれがどんな風に成長していくのか、今から楽しみです。特に大根は、土の中でどんどん成長していくので、収穫のときにどんな大きさになっているのかワクワクしますね！ロメインレタスやガーデンレタスも、葉が少しずつ大きくなっていく様子を見ながら、成長を楽しみたいと思います🌿
        </p>
        <p>
          レンタル畑の魅力は、実際に土に触れながら、自分たちで野菜を育てられること。種をまいたり、苗を植えたり、水やりをしたり。普段何気なく食べている野菜が、どのように育っていくのかを実際に見ることができるのも、畑ならではの楽しみです。
        </p>
        <p>
          これから気温や天候によって、野菜たちも少しずつ変化していきます。無事に大きく育ってくれることを願いながら、畑のお手入れを続けていきたいと思います😊
        </p>
        <p>
          これから芽が出て、葉が大きくなって、そして収穫へ。野菜たちの成長を追いながら、レンタル畑の様子をこれからもご紹介していきます。
        </p>
        <p>次回の畑の成長記録もお楽しみに！</p>
      </>
    ),
  },
  "sing-kasugai-chubu-univ": {
    date: "2026-10-02",
    category: "取り組み",
    title: "「月刊Sing春日井」が中部大学に設置スタート！",
    thumbnail: "/images/news/thumb/sing-kasugai-chubu-univ.jpg",
    body: (
      <>
        <p>
          このたび、地域情報誌<strong>「月刊Sing春日井」</strong>が、中部大学に設置されることになりました！
        </p>
        <p>
          春日井市を中心に、地域のさまざまな情報をお届けしている「月刊Sing春日井」。今回、中部大学への設置がスタートし、これまで以上に学生の皆さんや大学とのつながりを深めていけることになりました。
        </p>
        <p>
          今後は、月刊Sing春日井の誌面を通して、中部大学に関するさまざまな情報を掲載していく予定です。大学でのイベントや学生の皆さんの活動を地域の皆さんに知ってもらうことで、「大学と地域をつなぐ」きっかけにもなればと考えています。
        </p>
        <p>中部大学にお立ち寄りの際は、ぜひ「月刊Sing春日井」を探してみてください📖✨</p>
        <p>これから始まる「月刊Sing春日井×中部大学」の新しい取り組みに、ぜひご注目ください！</p>
        <p>今後の掲載もお楽しみに！</p>
      </>
    ),
  },
  "sing-rental-farm": {
    date: "2026-09-14",
    category: "取り組み",
    title: "Singでもレンタル畑をスタートします！",
    thumbnail: "/images/news/thumb/sing-rental-farm.jpg",
    body: (
      <>
        <p>
          この度、株式会社Singでは、春日井で農業を通じた新しい取り組みを行っている<strong>「noridaGARDEN&amp;co.」さんのレンタル畑</strong>をお借りすることになりました！
        </p>
        <p>
          noridaGARDEN&amp;co.さんでは、企業などが畑をレンタルし、野菜を育てたり、農業体験を行ったり、収穫した野菜を地域へ届けたりと、さまざまな形で畑を活用できる取り組みを行っています。
        </p>
        <p>
          また、畑の日々の管理をお任せできるため、農業の知識や経験がなくても、気軽に畑を活用できるのも魅力のひとつです。
        </p>
        <p>
          Singでも、これから実際に畑を活用しながら、社員での農業体験をはじめ、地域のみなさまとの交流や新しいつながりづくりへと広げていきたいと考えています。
        </p>
        <p>
          野菜を育てることだけでなく、畑を通して人と人がつながるきっかけをつくり、Singらしい新しい取り組みにしていければと思っています。
        </p>
        <p>今後は、畑での活動や野菜の成長の様子なども随時発信してまいります。</p>
        <p>新しい取り組みを、ぜひ楽しみにしていてください！🌱</p>
        <p>
          【noridaGARDEN&amp;co.（Instagram）】
          <br />
          <a href="https://www.instagram.com/noridagarden/" target="_blank" rel="noopener noreferrer">
            https://www.instagram.com/noridagarden/
          </a>
        </p>
      </>
    ),
  },
  "sekida-fes-2026": {
    date: "2026-09-14",
    category: "ブログ",
    title: "11月22日開催！「関田区フェス」が篠木公園で開催されます",
    thumbnail: "/images/news/thumb/sekida-fes-2026.jpg",
    body: (
      <>
        <p>
          11月22日、春日井市の篠木公園にて、<strong>「関田区フェス」</strong>が開催されます！
        </p>
        <p>地域のみなさんに楽しんでいただけるイベントとして、当日はさまざまな企画を予定しています。</p>
        <p>
          現在、イベント内容や当日の企画について準備を進めており、詳しい内容については改めてお知らせする予定です。
        </p>
        <p>会場は篠木公園です。</p>
        <p>
          地域のみなさんが集まり、楽しい時間を過ごせるイベントになる予定ですので、ぜひ楽しみにお待ちください！
        </p>
        <p>
          今後、企画内容や詳細が決まり次第、SingのホームページやSNSでも順次ご紹介していきます。
        </p>
        <p>11月22日は、ぜひ「関田区フェス」へお越しください！</p>
      </>
    ),
  },
  "sing-kasugai-launch": {
    date: "2026-09-14",
    category: "ブログ",
    title: "「月刊Sing春日井」創刊！春日井市内の各所で配布しています",
    thumbnail: "/images/news/thumb/sing-kasugai-launch.jpg",
    body: (
      <>
        <p>
          この度、グループ会社の一般社団法人春日井ツナガルミライ協会より、地域情報誌「月刊Sing春日井」を創刊しました！
        </p>
        <p>
          「月刊Sing春日井」は、春日井の「人・仕事・お店・まち」にスポットを当て、地域の魅力をより多くの方に知っていただくための地域マガジンです。
        </p>
        <p>
          創刊号では、春日井で活躍する方々や地域のお店、企業などを取り上げ、それぞれの背景にある想いや魅力をご紹介しています。
        </p>
        <p>
          現在、春日井市内の商工会議所、飲食店、商業施設など、さまざまな場所に設置させていただいています。
        </p>
        <p>また、関田公民館にも設置させていただきました！</p>
        <p>見かけた際は、ぜひお手に取ってご覧ください。</p>
        <p>
          これからも「月刊Sing春日井」を通して、まだ知られていない春日井の魅力や、地域で活躍する人・企業・お店の想いを発信し、春日井のまちをもっと身近に、もっと面白く感じていただけるきっかけを届けてまいります。
        </p>
        <p>今後の「月刊Sing春日井」にも、ぜひご注目ください！</p>
      </>
    ),
  },
  "bizrea-yohei-interview": {
    date: "2026-09-03",
    category: "ブログ",
    title: "「毎日が就活」ようへいさんをBizreaで取材しました！",
    thumbnail: "/images/news/thumb/bizrea-yohei-interview.jpg",
    body: (
      <>
        <p>
          この度、就活情報を発信するインフルエンサー兼モデルとして活躍されている、ようへいさんにBizreaの取材をさせていただきました！
        </p>
        <p>
          Instagram「毎日が就活」では、就職活動に役立つ情報や考え方などを発信し、多くの就活生に向けて情報を届けているようへいさん。
        </p>
        <p>
          今回の取材では、就活に関する情報発信を始めたきっかけや、発信を続ける中で大切にしていること、これまでの活動についてなど、さまざまなお話を伺いました。
        </p>
        <p>
          また、インフルエンサーとしてだけでなく、モデルとしても活動されているようへいさんならではの経験や想いにも触れる、貴重な取材となりました。
        </p>
        <p>取材内容の詳細は、今後Bizreaにて公開予定です。</p>
        <p>どんなお話を聞くことができたのか、ぜひ公開を楽しみにお待ちください！</p>
        <p>
          Singでは、これからもさまざまな分野で活躍する方々にスポットを当て、その人ならではの想いや活動の魅力を発信してまいります。
        </p>
      </>
    ),
  },
  "bizrea-maeda-nako-interview": {
    date: "2026-08-31",
    category: "ブログ",
    title: "前田奈子さんをBizreaで取材しました！",
    thumbnail: "/images/news/thumb/bizrea-maeda-nako-interview.jpg",
    body: (
      <>
        <p>
          この度、女優・モデル・インフルエンサー・イラストレーターとして幅広く活躍されている、まえだなこさんに、Bizreaの取材をさせていただきました！
        </p>
        <p>
          さまざまな分野で活動を続けるまえだなこさん。今回の取材では、これまでの歩みや現在の活動、仕事に対する想いなど、さまざまなお話を伺いました。
        </p>
        <p>
          一つの肩書きにとらわれず、自分らしく挑戦を続ける姿勢や、活動を通して大切にしていることなど、まえだなこさんならではのお話が詰まった取材となっています。
        </p>
        <p>取材内容の詳細は、今後Bizreaにて公開予定です。</p>
        <p>
          どんな想いやエピソードを語ってくださったのか、ぜひ公開を楽しみにお待ちください！
        </p>
        <p>
          Singでは、これからもさまざまな分野で活躍する方々にスポットを当て、その人ならではの想いや魅力を発信してまいります。
        </p>
      </>
    ),
  },
  "bizrea-nobodyknows-interview": {
    date: "2026-08-31",
    category: "ブログ",
    title: "nobodyknows+ ノリ・ダ・ファンキーシビレサスさんを取材しました！",
    thumbnail: "/images/news/thumb/bizrea-nobodyknows-interview.jpg",
    body: (
      <>
        <p>
          この度、nobodyknows+のメンバーとして活躍されている、ノリ・ダ・ファンキーシビレサスさんに、グループ会社「Bizrea」の取材をさせていただきました！
        </p>
        <p>
          今回の取材では、これまでの活動や経験について、さまざまなお話を伺う貴重な機会となりました。
        </p>
        <p>取材内容は、今後Bizreaにて公開予定です。</p>
        <p>どんなお話を聞くことができたのか、ぜひ公開を楽しみにお待ちください！</p>
        <p>
          Singでは、これからもさまざまな分野で活躍されている方との出会いや、その人ならではの想い・考え方に触れる機会を大切にしながら、皆さまに楽しんでいただける情報を発信してまいります。
        </p>
        <p>今後の更新もぜひチェックしてください！</p>
      </>
    ),
  },
  "sabo-haru-interview": {
    date: "2026-08-31",
    category: "ブログ",
    title: "【取材決定】春日井市の魅力を発信する「サボはる」さんを月刊Sing春日井で取材します！",
    thumbnail: "/images/news/thumb/sabo-haru-interview.jpg",
    body: (
      <>
        <p>
          この度、春日井市の魅力を発信するインフルエンサー「サボはる」さんを、月刊Sing春日井で取材させていただくことが決定しました！
        </p>
        <p>
          サボはるさんは、Instagramを中心に、春日井市のお店やグルメ、地域のスポットなど、“春日井の魅力”を幅広く発信されています。
        </p>
        <p>
          地域に暮らす方はもちろん、「こんなお店があったんだ！」「春日井に行ってみたい！」と思えるような情報を届けながら、春日井のまちを盛り上げているサボはるさん。
        </p>
        <p>
          今回の取材では、活動を始めたきっかけや、情報発信を続ける中で感じている春日井の魅力、これからの活動への想いなど、さまざまなお話を伺う予定です。
        </p>
        <p>
          月刊Sing春日井では、春日井で活躍する「人」や「お店」、「企業」にスポットを当て、その背景にある想いや魅力を地域のみなさまへお届けしていきます。
        </p>
        <p>サボはるさんから、どんなお話を聞くことができるのか。</p>
        <p>今後の月刊Sing春日井での掲載を、ぜひ楽しみにお待ちください！</p>
      </>
    ),
  },
  "seishin-soccer-support": {
    date: "2026-08-28",
    category: "取り組み",
    title: "誠信高校サッカー部を応援しています",
    thumbnail: "/images/news/thumb/seishin-soccer-support.jpg",
    body: (
      <>
        <p>
          先日、誠信高校サッカー部の先生と選手の皆さんが、Singに来てくださいました。
        </p>
        <p>
          これまでの活動や成績のご報告、そしてこれからの目標について、選手の皆さんから直接お話を伺うことができました。目標に向かってひたむきに努力を重ねる姿、そしてこれからへの力強い言葉に、私たちの方がたくさんの刺激をいただいた時間となりました。
        </p>

        <div className="article-gallery">
          <div className="article-image">
            <Image
              src="/images/news/seishin-soccer-cover.jpg"
              alt="Singを訪問してくださった誠信高校サッカー部の先生と選手の皆さん"
              width={1600}
              height={1200}
              sizes="(max-width: 780px) 100vw, 780px"
              style={{ width: "100%", height: "auto" }}
            />
          </div>
        </div>

        <p>
          お持ちいただいたユニフォームには、「Sing」のロゴも入れていただいています。こうして選手の皆さんの挑戦を、かたちにして応援させていただけることを大変嬉しく思います。
        </p>

        <h3>■頑張る人の挑戦を、地域から応援する</h3>
        <p>
          株式会社Singは、企業の採用・定着・活躍支援を通じて「人が輝き続ける組織づくり」に取り組んでいます。その根底にあるのは、頑張る人の挑戦を地域みんなで支えていきたいという想いです。
        </p>
        <p>
          部活動に打ち込む高校生の日々は、これから社会に出ていくうえでの大きな土台になります。仲間と目標を共有し、うまくいかない時期も乗り越えながら前に進んでいく経験は、そのまま働くことにもつながっていく力だと私たちは考えています。
        </p>
        <p>
          だからこそSingは、事業を通じた支援だけでなく、地域のスポーツや教育の現場にも関わりながら、若い世代の挑戦を応援していきたいと考えています。
        </p>
        <p>
          Singはこれからも、誠信高校サッカー部の皆さんを応援していきます。
        </p>
        <p>選手の皆さん、頑張ってください！</p>
      </>
    ),
  },
  "kenko-keiei-2026-forum": {
    date: "2026-05-11",
    category: "ブログ",
    title: "健康経営優良法人認定祝賀フォーラムに参加しました",
    thumbnail: "/images/news/thumb/kenko-keiei-2026-forum.jpg",
    body: (
      <>
        <p>
          このたび、弊社は「健康経営優良法人認定2026」に認定され、その祝賀フォーラムに参加いたしました。
        </p>
        <p>
          春日井市では、今年度88社が健康経営優良法人の認定を取得しており、そのうち39社が本フォーラムに参加しました。会場では、各企業が取り組んでいる健康経営施策の紹介や事例発表が行われ、社員の健康増進に向けた具体的な取り組みについて、多くの学びを得る機会となりました。
        </p>
        <p>
          特に印象的だったのは、単なる福利厚生の充実にとどまらず、従業員一人ひとりの働きがいや生産性向上につながる取り組みを実践されている企業が多かった点です。健康診断受診率の向上、メンタルヘルス対策、運動機会の創出、コミュニケーション活性化施策など、多様な取り組みが紹介され、弊社にとっても今後の施策検討における大きなヒントとなりました。
        </p>
        <p>
          また、参加企業同士の交流の場では、実際の運用における課題や工夫について意見交換を行うことができ、大変有意義な時間となりました。同じ地域で健康経営に取り組む企業同士のつながりの重要性も改めて実感いたしました。
        </p>
        <p>
          今回の認定はゴールではなく、今後のさらなる取り組みのスタートと捉えています。弊社では引き続き、従業員の健康保持・増進を重要な経営課題と位置づけ、より働きやすく、活力ある職場環境づくりを推進してまいります。
        </p>
        <p>
          今後も株式会社Singは、社員とそのご家族、そして地域社会にとって価値ある企業であり続けるため、健康経営に積極的に取り組んでまいります。
        </p>
      </>
    ),
  },
  "kasugai-gujo-odori-vol3": {
    date: "2026-04-16",
    category: "取り組み",
    title: "地域と人をつなぐ挑戦。第3回かすがい郡上踊りにステージ参加します！",
    thumbnail: "/images/news/thumb/kasugai-gujo-odori-vol3.jpg",
    body: (
      <>
        <p>
          株式会社Singは、2026年5月23日（土）に開催される
          <br />
          「第3回 かすがい郡上踊り」において、スポンサーとして参画し、ステージ企画にも参加いたします。
        </p>
        <p>
          本イベントは、岐阜県郡上市の伝統文化である「郡上おどり」を、春日井の地で再現し、地域の方々が世代を超えてつながる場として開催されているものです。
        </p>

        <p>
          Singはこれまで、企業の採用・定着・活躍支援を通じて、「人が輝き続ける組織づくり」に向き合ってきました。
          <br />
          私たちは考えています。
        </p>

        <p style={{ fontWeight: 700, fontSize: 18 }}>人が輝けば、企業は続く。</p>

        <p>
          そしてその企業は、地域の中で生き、支え合いながら存在している。
          <br />
          つまり、“企業の成長”と“地域の活性”は切り離せないものです。
        </p>

        <p>現在、多くの企業で</p>
        <p style={{ marginBottom: 8 }}>・採用しても定着しない</p>
        <p>・育てても活躍の場がない</p>
        <p>といった課題が生まれています。</p>

        <p>
          その根本にあるのは、“人と人とのつながりの希薄さ”ではないかと私たちは考えています。
          <br />
          だからこそSingは、採用・定着・活躍を一気通貫で支援するだけでなく、地域や教育、文化といった領域にも関わりながら、人が長く活躍できる社会づくりに取り組んでいます。
        </p>

        <p>
          当日は、踊り・ステージ・マルシェなど、誰でも楽しめるコンテンツが多数用意されています。
          <br />
          Singもステージを通じて、この場をさらに盛り上げていきます。
        </p>

        <p>ぜひ現地で、“人と人がつながる空気”を体感してください。</p>

        <h3>■イベント概要</h3>
        <p style={{ marginBottom: 8 }}>・日時：2026年5月23日（土）13:00〜20:30</p>
        <p style={{ marginBottom: 8 }}>・会場：JR勝川駅前通商店街 / 勝川駅前公園 ほか</p>
        <p>・雨天決行</p>

        <div className="article-gallery">
          <div className="article-image">
            <Image
              src="/images/news/kasugai-gujo-odori-01.jpg"
              alt="第3回 かすがい郡上踊り 雑誌掲載 1"
              width={1600}
              height={2263}
              sizes="(max-width: 780px) 100vw, 780px"
              style={{ width: "100%", height: "auto" }}
            />
          </div>
          <div className="article-image">
            <Image
              src="/images/news/kasugai-gujo-odori-02.jpg"
              alt="第3回 かすがい郡上踊り 雑誌掲載 2"
              width={1600}
              height={2263}
              sizes="(max-width: 780px) 100vw, 780px"
              style={{ width: "100%", height: "auto" }}
            />
          </div>
        </div>
      </>
    ),
  },
  "one-dining-table-fes-vol4": {
    date: "2026-04-16",
    category: "ブログ",
    title: "【今年も出店決定】One Dining Table Fes vol.4 にSingが参加します！",
    thumbnail: "/images/news/thumb/one-dining-table-fes-vol4.jpg",
    body: (
      <>
        <p>
          昨年、多くの方にご来場いただき大盛況となった
          <br />
          「One Dining Table Fes」に、今年も出店させていただくことが決定しました！
        </p>
        <p>
          2026年6月13日（土）11:00～17:00、会場は名古屋・オアシス21。
          <br />
          入場無料で、なんと約5万人規模の来場を見込む大型フェスです。
        </p>

        <h3>■「いただきます」から始まる、つながりの場</h3>
        <p>
          このイベントは、「いただきますは楽しい。」をテーマに、
          <br />
          食を通じて人と人がつながるきっかけを生み出すフェスです。
        </p>
        <p>
          子どもたちの成長支援や食育、地域とのつながりを大切にしながら、
          <br />
          “ただのイベントでは終わらない価値”がここにはあります。
        </p>

        <h3>■昨年のSingブースは…まさかの大行列</h3>
        <p>昨年のSingブースでは、「うまい棒取り放題」企画を実施。</p>

        <p>結果はというと…</p>
        <p style={{ marginBottom: 8 }}>👉 会場でもトップクラスの大行列</p>
        <p style={{ marginBottom: 8 }}>👉 子どもも大人も大盛り上がり</p>
        <p>👉 気づけば“人だかり”ができるブースに</p>

        <p>正直、想像以上の反響でした。</p>

        <p>今年のテーマは「ツナガル」の先にある“ツム（紡ぐ）”。</p>

        <p>Singとしても、ただ楽しむだけでなく、</p>

        <p style={{ marginBottom: 8 }}>・人と人がつながるきっかけ</p>
        <p style={{ marginBottom: 8 }}>・未来につながる出会い</p>
        <p>・子どもたちにとっての新しい体験</p>

        <p>そんな場をつくれるようなブースを準備しています。</p>

        <p>
          昨年来ていただいた方も、今年初めての方も。
          <br />
          ふらっと立ち寄るだけでも大歓迎です。
        </p>

        <p>
          “いただきます”から始まるこのフェスで、
          <br />
          また新しい出会いが生まれることを楽しみにしています。
        </p>

        <p style={{ marginBottom: 8 }}>📍開催日：2026年6月13日（土）</p>
        <p style={{ marginBottom: 8 }}>📍時間：11:00〜17:00</p>
        <p style={{ marginBottom: 8 }}>📍会場：オアシス21（名古屋市）</p>
        <p>📍入場：無料</p>
      </>
    ),
  },
  "technoshinei-chubu-rugby": {
    date: "2026-04-15",
    category: "取り組み",
    title: "株式会社テクノシンエイ様より中部大学ラグビー部へ温かいご支援",
    thumbnail: "/images/news/thumb/technoshinei-chubu-rugby.jpg",
    body: (
      <>
        <p>
          この度、株式会社テクノシンエイ様より、中部大学ラグビー部の合宿に向けて、応援とともに素敵な差し入れが届けられました。
        </p>
        <p>
          日々厳しいトレーニングに励む選手の皆様にとって、このようなご支援は大きな励みとなります。株式会社テクノシンエイ様の温かいお気持ちと継続的なご支援に、心より感謝申し上げます。
        </p>

        <div className="article-gallery">
          <div className="article-image">
            <Image
              src="/images/news/technoshinei-01.jpg"
              alt="株式会社テクノシンエイ様からの差し入れの様子 1"
              width={1600}
              height={1200}
              sizes="(max-width: 780px) 100vw, 780px"
              style={{ width: "100%", height: "auto" }}
            />
          </div>
          <div className="article-image">
            <Image
              src="/images/news/technoshinei-02.jpg"
              alt="株式会社テクノシンエイ様からの差し入れの様子 2"
              width={1600}
              height={1200}
              sizes="(max-width: 780px) 100vw, 780px"
              style={{ width: "100%", height: "auto" }}
            />
          </div>
          <div className="article-image">
            <Image
              src="/images/news/technoshinei-03.jpg"
              alt="株式会社テクノシンエイ様からの差し入れの様子 3"
              width={1600}
              height={1200}
              sizes="(max-width: 780px) 100vw, 780px"
              style={{ width: "100%", height: "auto" }}
            />
          </div>
        </div>

        <p>
          スポーツに真摯に向き合う中部大学ラグビー部の皆様、そしてそれを支える企業の想い。このような素晴らしい取り組みが広がっていくことで、より多くの方々にスポーツの魅力や支援の大切さが伝わっていくことを願っております。
        </p>
        <p>
          株式会社Singといたしましても、できるだけ多くの方々にこうした取り組みを知っていただき、応援の輪が広がっていくことを心より願っております。
        </p>
        <p>
          今後も中部大学ラグビー部のさらなるご活躍を応援するとともに、株式会社テクノシンエイ様のご発展をお祈り申し上げます。
        </p>

        <p>
          【株式会社テクノシンエイ】
          <br />
          <a href="http://www.t-shinei.co.jp/" target="_blank" rel="noopener noreferrer">
            http://www.t-shinei.co.jp/
          </a>
        </p>
        <p>
          【中部大学ラグビー部】
          <br />
          <a href="https://chubu-tigers.com/" target="_blank" rel="noopener noreferrer">
            https://chubu-tigers.com/
          </a>
        </p>
      </>
    ),
  },
  renewal: {
    date: "2026-04-03",
    category: "ブログ",
    title: "ホームページをリニューアルしました",
    thumbnail: "/images/news/thumb/renewal.jpg",
    body: (
      <>
        <p>
          このたび、株式会社Singのホームページを全面リニューアルいたしました。
        </p>
        <p>
          今回のリニューアルでは、私たちの事業内容や想いをより分かりやすくお伝えできるよう、デザイン・構成ともに一新しました。
        </p>

        <h2>リニューアルのポイント</h2>

        <h3>1. デザインの刷新</h3>
        <p>
          企業の「人づくり」を支援するSingの姿勢が伝わるよう、温かみと信頼感のあるデザインに生まれ変わりました。動画やビジュアルを効果的に活用し、私たちの世界観をより直感的に感じていただけます。
        </p>

        <h3>2. サービス紹介の充実</h3>
        <p>
          「ツナゲル」「Singメディア」の2つのサービスについて、それぞれの特長や導入メリットをより詳しくご紹介しています。採用から定着・活躍まで、一気通貫で支援するSingの強みをご覧ください。
        </p>

        <h3>3. 取り組み・実績の発信</h3>
        <p>
          SDGsや地域貢献活動、若者のキャリア教育支援など、Singが大切にしている社会的取り組みについても発信してまいります。
        </p>

        <p>
          今後も、ブログやお知らせを通じて最新の情報を発信してまいります。引き続き、株式会社Singをよろしくお願いいたします。
        </p>
      </>
    ),
  },
};

export default function ArticleClient({ slug }: { slug: string }) {
  const article = articles[slug];
  if (!article) notFound();

  return (
    <>
      <PageHeader label="NEWS" title="新着情報" headingAs="div" />

      <section style={{ backgroundColor: "#fff", paddingTop: 60, paddingBottom: 120 }}>
        <article style={{ maxWidth: 780, margin: "0 auto", paddingLeft: 20, paddingRight: 20 }}>
          {/* Meta */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: "#5A5A5A" }}>
              {article.date}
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
              {article.category}
            </span>
          </div>

          {/* Title */}
          <h1
            style={{
              fontSize: "clamp(22px, 4vw, 30px)",
              fontWeight: 700,
              color: "#222",
              lineHeight: 1.5,
              marginBottom: 32,
            }}
          >
            {article.title}
          </h1>

          {/* Thumbnail */}
          <div
            style={{
              position: "relative",
              width: "100%",
              aspectRatio: "16/9",
              borderRadius: 8,
              overflow: "hidden",
              marginBottom: 48,
            }}
          >
            <Image src={article.thumbnail} alt={article.title} fill style={{ objectFit: "cover", objectPosition: article.thumbnailPosition ?? "center" }} />
          </div>

          {/* Body */}
          <div className="article-body">{article.body}</div>

          {/* Back link */}
          <div style={{ marginTop: 64, textAlign: "center" }}>
            <Link
              href="/news"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                fontSize: 15,
                fontWeight: 600,
                color: "#C84B2F",
                textDecoration: "none",
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 12H5M12 18l-6-6 6-6" />
              </svg>
              一覧に戻る
            </Link>
          </div>
        </article>
      </section>

      <style jsx global>{`
        .article-body p {
          font-size: 15px;
          line-height: 2.0;
          color: #333;
          margin-bottom: 24px;
        }
        .article-body h2 {
          font-size: 22px;
          font-weight: 700;
          color: #222;
          margin-top: 48px;
          margin-bottom: 20px;
          padding-bottom: 12px;
          border-bottom: 2px solid #C84B2F;
        }
        .article-body h3 {
          font-size: 18px;
          font-weight: 700;
          color: #222;
          margin-top: 32px;
          margin-bottom: 12px;
          padding-left: 14px;
          border-left: 3px solid #C84B2F;
        }
        .article-body ul {
          font-size: 15px;
          line-height: 2.0;
          color: #333;
          margin-bottom: 24px;
          padding-left: 1.4em;
          list-style: disc;
        }
        .article-body ul li {
          margin-bottom: 8px;
        }
        .article-body a {
          color: #C84B2F;
          text-decoration: underline;
          word-break: break-all;
        }
        .article-body .article-gallery {
          display: grid;
          grid-template-columns: 1fr;
          gap: 20px;
          margin: 32px 0 40px;
        }
        .article-body .article-gallery--pair {
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }
        .article-body .article-image {
          border-radius: 8px;
          overflow: hidden;
          background-color: #f5f5f5;
        }
      `}</style>
    </>
  );
}
