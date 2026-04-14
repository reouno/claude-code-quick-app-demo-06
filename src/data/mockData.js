// Mock data for the sales automation prototype.
// Content is intentionally Japanese while labels stay in English.

export const dashboardStats = [
  { key: 'leads', label: 'Total Leads', value: 1284, delta: '+12.4%' },
  { key: 'sent', label: 'Emails Sent', value: 942, delta: '+8.1%' },
  { key: 'open', label: 'Open Rate', value: '38.6%', delta: '+2.3pt' },
  { key: 'reply', label: 'Reply Rate', value: '11.2%', delta: '+1.7pt' },
  { key: 'meeting', label: 'Meetings Booked', value: 47, delta: '+6' },
]

// Weekly sent volume sparkline-style data
export const weeklySent = [
  { day: 'Mon', sent: 92, replies: 7 },
  { day: 'Tue', sent: 138, replies: 13 },
  { day: 'Wed', sent: 156, replies: 18 },
  { day: 'Thu', sent: 121, replies: 14 },
  { day: 'Fri', sent: 174, replies: 22 },
  { day: 'Sat', sent: 64, replies: 5 },
  { day: 'Sun', sent: 41, replies: 3 },
]

export const pipeline = [
  { stage: 'Sourced', count: 1284 },
  { stage: 'Enriched', count: 1102 },
  { stage: 'Contacted', count: 942 },
  { stage: 'Engaged', count: 318 },
  { stage: 'Replied', count: 106 },
  { stage: 'Meeting', count: 47 },
]

export const agentActivity = [
  {
    time: '14:32',
    actor: 'Prospector Agent',
    action: '新規リードを 38 件追加しました（業種: SaaS / 従業員 50-200名）',
  },
  {
    time: '14:18',
    actor: 'Writer Agent',
    action: '「株式会社サクラテック」向けにコールドメール下書きを生成しました',
  },
  {
    time: '13:55',
    actor: 'Sender Agent',
    action: '本日 2 通目のフォローアップを 26 件送信しました',
  },
  {
    time: '13:21',
    actor: 'Analyzer Agent',
    action: '返信文面を解析し、4 件を「興味あり」に分類しました',
  },
  {
    time: '12:47',
    actor: 'Prospector Agent',
    action: '対象セグメント「製造業 / 関東」のスコアリングを更新しました',
  },
  {
    time: '11:30',
    actor: 'Writer Agent',
    action: 'A/B バリアント (件名 3 種) を生成しました',
  },
]

export const leads = [
  {
    id: 'L-1042',
    company: '株式会社サクラテック',
    industry: 'SaaS',
    contact: '佐藤 美咲',
    title: 'マーケティング部 部長',
    email: 'misaki.sato@sakuratech.example.jp',
    location: '東京都渋谷区',
    employees: 120,
    score: 92,
    status: 'Engaged',
    lastTouch: '2026-04-13',
    notes:
      'プロダクトページを 3 回訪問。料金ページに長時間滞在しており、温度感が高い。',
  },
  {
    id: 'L-1039',
    company: 'みやび製作所',
    industry: 'Manufacturing',
    contact: '田中 健一',
    title: '経営企画室 室長',
    email: 'k.tanaka@miyabi-mfg.example.jp',
    location: '愛知県名古屋市',
    employees: 380,
    score: 81,
    status: 'Replied',
    lastTouch: '2026-04-12',
    notes:
      '初回返信で「来期予算で検討したい」とのコメント。次回 5 月にフォロー予定。',
  },
  {
    id: 'L-1031',
    company: 'Aozora Logistics 株式会社',
    industry: 'Logistics',
    contact: '鈴木 玲奈',
    title: 'DX 推進部 マネージャー',
    email: 'r.suzuki@aozora-logi.example.jp',
    location: '大阪府大阪市',
    employees: 540,
    score: 78,
    status: 'Contacted',
    lastTouch: '2026-04-11',
    notes:
      '配車計画システムの内製化に課題。提案資料の差し込みフィールドを更新。',
  },
  {
    id: 'L-1028',
    company: 'Yamabuki Foods Inc.',
    industry: 'Food & Beverage',
    contact: '高橋 翔',
    title: 'IT 戦略部 部長',
    email: 's.takahashi@yamabuki-foods.example.jp',
    location: '北海道札幌市',
    employees: 210,
    score: 74,
    status: 'Engaged',
    lastTouch: '2026-04-10',
    notes: '工場ラインの可視化に強い関心。3 回目のメールで返信予定。',
  },
  {
    id: 'L-1024',
    company: '株式会社ヒノキ建設',
    industry: 'Construction',
    contact: '中村 拓也',
    title: '情報システム部',
    email: 't.nakamura@hinoki-c.example.jp',
    location: '福岡県福岡市',
    employees: 95,
    score: 67,
    status: 'Contacted',
    lastTouch: '2026-04-09',
    notes:
      '紙ベースの帳票が多く、デジタル化のニーズあり。意思決定者は社長との情報あり。',
  },
  {
    id: 'L-1019',
    company: 'Komorebi Health 株式会社',
    industry: 'Healthcare',
    contact: '小林 千尋',
    title: '事業開発部 シニアマネージャー',
    email: 'c.kobayashi@komorebi-h.example.jp',
    location: '神奈川県横浜市',
    employees: 160,
    score: 88,
    status: 'Meeting',
    lastTouch: '2026-04-08',
    notes:
      '4/22 オンラインデモ予定。CRM 連携と権限管理の要件をヒアリング済み。',
  },
  {
    id: 'L-1015',
    company: 'Tsubaki Retail Co.',
    industry: 'Retail',
    contact: '伊藤 直樹',
    title: 'EC 事業部 部長',
    email: 'n.ito@tsubaki-r.example.jp',
    location: '京都府京都市',
    employees: 240,
    score: 70,
    status: 'Replied',
    lastTouch: '2026-04-08',
    notes: '「資料だけ先に欲しい」とのこと。Writer Agent が要約版を生成中。',
  },
  {
    id: 'L-1009',
    company: 'Kogarashi Energy',
    industry: 'Energy',
    contact: '山本 美羽',
    title: 'コーポレート IT 課長',
    email: 'm.yamamoto@kogarashi-e.example.jp',
    location: '宮城県仙台市',
    employees: 410,
    score: 63,
    status: 'Sourced',
    lastTouch: '—',
    notes: 'まだ初回コンタクト前。Prospector が連絡先情報を補完中。',
  },
]

// Per-lead detailed timeline (touches, opens, replies, etc.)
export const leadTimelines = {
  'L-1042': [
    {
      time: '2026-04-13 09:14',
      type: 'reply',
      title: 'Reply received',
      body:
        'ご連絡ありがとうございます。社内で 5/8 週に MTG を組めそうです。候補日をいただけますか？',
    },
    {
      time: '2026-04-12 18:22',
      type: 'open',
      title: 'Email opened (3rd time)',
      body: '料金ページのリンクが 2 回クリックされました。',
    },
    {
      time: '2026-04-12 08:00',
      type: 'sent',
      title: 'Follow-up #2 sent',
      subject: '【ご参考】SaaS 企業 18 社の導入事例まとめ',
      body:
        'お世話になっております。先日お送りした件の続報として、サクラテック様と近い規模の SaaS 企業の事例を 3 社ピックアップいたしました...',
    },
    {
      time: '2026-04-09 10:11',
      type: 'open',
      title: 'Email opened',
      body: '初回メールが開封されました。',
    },
    {
      time: '2026-04-09 08:00',
      type: 'sent',
      title: 'Initial outreach sent',
      subject: '株式会社サクラテック様 / マーケ業務の自動化のご提案',
      body:
        'はじめてご連絡いたします。ReachFlow の AI セールスエージェントです。サクラテック様の最近のリリース（新プラン公開）を拝見し、ご連絡しました...',
    },
    {
      time: '2026-04-08 21:44',
      type: 'agent',
      title: 'Lead enriched',
      body:
        'Prospector Agent が LinkedIn と企業サイトから役職・部署情報を補完しました。',
    },
  ],
  'L-1039': [
    {
      time: '2026-04-12 16:02',
      type: 'reply',
      title: 'Reply received',
      body:
        'ご提案ありがとうございます。来期予算 (5 月以降) で前向きに検討します。',
    },
    {
      time: '2026-04-12 09:00',
      type: 'sent',
      title: 'Initial outreach sent',
      subject: 'みやび製作所様 / 製造現場の見える化のご相談',
      body:
        '突然のご連絡失礼いたします。みやび製作所様の "次世代スマート工場" に向けた取り組みを拝見し、ご連絡差し上げました...',
    },
  ],
  'L-1031': [
    {
      time: '2026-04-11 15:30',
      type: 'sent',
      title: 'Initial outreach sent',
      subject: 'Aozora Logistics 様 / 配車計画システム内製化のご支援',
      body:
        '物流 DX に関する取り組み、大変興味深く拝見しました。弊社の AI エージェントは...',
    },
    {
      time: '2026-04-10 22:10',
      type: 'agent',
      title: 'Draft generated',
      body:
        'Writer Agent が 3 種類の件名バリアントとパーソナライズ本文を生成しました。',
    },
  ],
  'L-1028': [
    {
      time: '2026-04-10 11:45',
      type: 'open',
      title: 'Email opened (2nd time)',
      body: '工場可視化のホワイトペーパーリンクがクリックされました。',
    },
    {
      time: '2026-04-09 08:30',
      type: 'sent',
      title: 'Follow-up #1 sent',
      subject: '【追伸】工場ライン可視化の事例集をお送りします',
      body: '先日お送りしたメールに加え、食品業界向けの事例を 2 件ご案内します...',
    },
  ],
  'L-1024': [
    {
      time: '2026-04-09 10:00',
      type: 'sent',
      title: 'Initial outreach sent',
      subject: '株式会社ヒノキ建設 様 / 帳票デジタル化のご提案',
      body: '地元密着で 30 年、ヒノキ建設様の取り組みを拝見しました...',
    },
  ],
  'L-1019': [
    {
      time: '2026-04-08 13:30',
      type: 'meeting',
      title: 'Meeting scheduled',
      body: '4/22 (水) 14:00-15:00 オンラインデモが確定しました。',
    },
    {
      time: '2026-04-07 09:18',
      type: 'reply',
      title: 'Reply received',
      body:
        'ぜひ一度お話を伺いたいです。来週のいずれかでデモをお願いできますか？',
    },
    {
      time: '2026-04-06 08:00',
      type: 'sent',
      title: 'Initial outreach sent',
      subject: 'Komorebi Health 様 / 訪問看護スタッフ向け業務効率化のご提案',
      body: '訪問看護領域でのデジタル化のご相談として...',
    },
  ],
  'L-1015': [
    {
      time: '2026-04-08 19:55',
      type: 'reply',
      title: 'Reply received',
      body: 'まずは資料だけ拝見したいです。サマリー版があれば送ってください。',
    },
    {
      time: '2026-04-07 09:00',
      type: 'sent',
      title: 'Initial outreach sent',
      subject: 'Tsubaki Retail 様 / EC 運用自動化のご相談',
      body: '京都発のセレクト EC として注目されているTsubaki Retail 様...',
    },
  ],
  'L-1009': [
    {
      time: '2026-04-08 02:11',
      type: 'agent',
      title: 'Sourced by Prospector Agent',
      body:
        '対象セグメント「エネルギー / 東北 / 200名以上」から自動抽出しました。連絡先情報の補完中。',
    },
  ],
}
