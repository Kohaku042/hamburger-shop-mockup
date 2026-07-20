// バーガーデータ
const burgers = [
    {
        id: 'b1',
        name: '燻製味噌ベーコンチーズバーガー',
        price: 880,
        desc: '日本の伝統的な発酵食品である「八丁味噌」をベースにした特製BBQソースが主役のバーガーです。濃厚でコク深い味噌ソースが、直火焼きパティの肉汁や香ばしい燻製ベーコンと見事に融合し、深みのある「和のガストロノミー」を表現しています。',
        ingredients: '100%ビーフパティ、燻製厚切りベーコン、チェダーチーズ、特製八丁味噌BBQソース、大葉、グリルドオニオン、酒粕入りバンズ',
        image: 'assets/images/Wamodan_MisoBaconCheese.png',
        video: 'assets/videos/360_Wamodan_MisoBaconCheese.mp4'
    },
    {
        id: 'b2',
        name: 'ジャマイカン・ジャークチキンバーガー',
        price: 780,
        desc: 'カリブ海の太陽を感じさせる、刺激的でエキゾチックな一品です。オールスパイスやタイム、チリなどのハーブ＆スパイスにじっくり漬け込んだチキンを皮目がパリッとするまで香ばしく焼き上げました。フレッシュなライムを絞ることで、スパイシーながらも爽やかにお召し上がりいただけます。',
        ingredients: 'ジャークシーズニング漬け込みチキン（モモ肉）、フレッシュコリアンダー（パクチー）、トマト、スライスマゼンタキャベツ、ライムマヨネーズソース、セサミバンズ',
        image: 'assets/images/World_JerkChicken.png',
        video: 'assets/videos/360_World_JerkChicken.mp4'
    },
    {
        id: 'b3',
        name: 'トリプル・クアトロチーズ・クラッシュ',
        price: 1280,
        desc: '深夜の理性を完全に狂わせる、圧倒的なボリュームと背徳感に満ちたモンスターバーガーです。溢れ出る肉汁を湛えた3枚の肉厚パティに、個性豊かな4種のチーズがこれでもかと絡み合い、一口ごとに至高のジャンク感をご堪能いただけます。',
        ingredients: '粗挽きビーフパティ（×3枚）、チェダーチーズ、モッツァレラチーズ、ゴーダチーズ、ブルーチーズソース、フライドオニオン、ガーリックバターバンズ',
        image: 'assets/images/Guilty_TripleTripleCheese.png',
        video: 'assets/videos/360_Guilty_TripleTripleCheese.mp4'
    },
    {
        id: 'b4',
        name: 'トリュフ香るマッシュルームバーガー',
        price: 980,
        desc: 'お肉を一切使わない植物性（プラントベース）でありながら、グルメバーガーとしての満足感を極限まで高めた洗練の一品です。数種類のキノコが持つ濃厚な旨味をソテーで引き出し、仕上げに吹きかけるトリュフオイルの芳醇な香りが、贅沢なひとときを演出します。',
        ingredients: 'ソイ（大豆）ミートパティ、マッシュルームのソテー、豆乳ホワイトソース、最高級トリュフオイル、ルッコラ、全粒粉バンズ',
        image: 'assets/images/Botanical_TruffleMushroom.png',
        video: 'assets/videos/360_Botanical_TruffleMushroom.mp4'
    },
    {
        id: 'b5',
        name: 'オニオンジャム・ベーコン・エッグバーガー',
        price: 920,
        desc: '古き良きアメリカンダイナーの定番である「ベーコンエッグバーガー」を、現代的なアプローチで進化させました。じっくり時間をかけて飴色になるまで炒め、甘みとコクを凝縮させた自家製オニオンジャムが、半熟卵のまろやかさとベーコンの塩気を引き立てる絶妙なアクセントになっています。',
        ingredients: '100%ビーフパティ、半熟目玉焼き、厚切りスモークベーコン、自家製飴色オニオンジャム、オリジナルサウザンソース、レタス、ブリオッシュバンズ',
        image: 'assets/images/Retro_OnionJamBaconEgg.png',
        video: 'assets/videos/360_Retro_OnionJamBaconEgg.mp4'
    }
];

// サイドメニューデータ
const sides = [
    {
        id: 's1',
        name: 'フライドポテト',
        price: 300,
        desc: '外はカリッと香ばしく、中はホクホクとした理想の食感を追求した自慢のフライドポテト。絶妙な塩加減がジャガイモ本来の甘みを引き立て、バーガーとの相性も抜群です。手が止まらなくなる定番のおいしさをお楽しみください。',
        ingredients: 'フレンチフライ用ジャガイモ（ラセットバーバンク種など）、植物油、塩',
        image: 'assets/images/menu_side_french_fries.jpeg',
        imageTb: 'assets/images/menu_side_french_fries_tb.png'
    },
    {
        id: 's2',
        name: 'チキンナゲット',
        price: 300,
        desc: '一口サイズで食べやすい、外はサクサク、中は驚くほどジューシーなチキンナゲット。スパイスをほんのり効かせた衣が旨味を閉じ込めています。お好みの特製ソースをたっぷり絡めてお召し上がりください。',
        ingredients: '鶏肉（胸肉・もも肉・皮など）、小麦粉（衣）、植物油、各種スパイス',
        image: 'assets/images/menu_side_chicken_nuggets.jpeg',
        imageTb: 'assets/images/menu_side_chicken_nuggets_tb.png'
    },
    {
        id: 's3',
        name: 'オニオンリング',
        price: 350,
        desc: '新鮮なタマネギを贅沢に厚切りし、オリジナルの軽やかな衣でサクッと揚げました。じっくり火を通すことで引き出されたタマネギの濃厚な甘みと、衣の小気味よい食感がクセになる、隠れた人気メニューです。',
        ingredients: 'タマネギ、小麦粉・トウモロコシ粉（衣）、植物油',
        image: 'assets/images/menu_side_onion_rings.jpeg',
        imageTb: 'assets/images/menu_side_onion_rings_tb.png'
    },
    {
        id: 's4',
        name: 'エビポップ',
        price: 350,
        desc: 'ぷりぷりとした小エビの食感をそのままに、サクサクの衣で一口サイズに仕上げました。スナック感覚で手軽につまめる楽しさと、噛むほどに広がるエビの豊かな旨味が魅力のサイドディッシュです。',
        ingredients: 'エビ、小麦粉・パン粉（衣）、植物油',
        image: 'assets/images/menu_side_popcorn_shrimp.jpeg',
        imageTb: 'assets/images/menu_side_popcorn_shrimp_tb.png'
    },
    {
        id: 's5',
        name: 'コールスロー',
        price: 350,
        desc: 'シャキシャキとした食感にこだわったキャベツと人参を、特製のまろやかなドレッシングで丁寧に和えました。爽やかな酸味と優しい甘みが、ハンバーガーや揚げ物の合間のお口直しにぴったりな一品です。',
        ingredients: 'キャベツ、人参、コーン、マヨネーズ（または酢・油・砂糖などを合わせたドレッシング）',
        image: 'assets/images/menu_side_coleslaw.jpeg',
        imageTb: 'assets/images/menu_side_coleslaw_tb.png'
    },
    {
        id: 's6',
        name: 'ピクルス',
        price: 250,
        desc: '厳選したきゅうりを特製のハーブ酢に漬け込んだ、ポリポリとした歯ごたえが心地よい自家製風ピクルス。爽快な酸味が口の中をすっきりとさせ、バーガーのトッピングとしても、そのまま箸休めとしても大活躍します。',
        ingredients: 'きゅうり（ピクルス用）、酢、砂糖、塩、香辛料（ディルなど）',
        image: 'assets/images/menu_side_pickles.jpeg',
        imageTb: 'assets/images/menu_side_pickles_tb.png'
    }
];

// ドリンクデータ
const drinks = [
    {
        id: 'd1',
        name: 'スムージー',
        price: 450,
        desc: 'たっぷりのフルーツを贅沢に使用し、ひんやり冷たいフローズン状に仕上げたプレミアムなドリンク。果実の自然な甘みとフレッシュな香りが口いっぱいに広がる、体にも嬉しいリッチな一杯です。',
        ingredients: '果実（マンゴー、イチゴ、バナナなど）、果汁、ヨーグルトまたはミルク、氷',
        image: 'assets/images/menu_drink_smoothie.jpeg',
        imageTb: 'assets/images/menu_drink_smoothie_tb.png'
    },
    {
        id: 'd2',
        name: 'コカ・コーラ',
        price: 250,
        desc: '爽快なのどごしと、キレのある刺激が特徴の定番炭酸ドリンク。ハンバーガーやフライドポテトとの相性は抜群です。氷で冷やした最高の一杯をお届けします。',
        ingredients: '炭酸、カラメル色素、酸味料、香料、カフェイン',
        image: 'assets/images/menu_drink_coke.jpeg',
        imageTb: 'assets/images/menu_drink_coke_tb.png'
    }
];

// デザートデータ
const desserts = [
    {
        id: 'e1',
        name: 'ソフトクリーム',
        price: 200,
        desc: '新鮮なミルクのコクをぎゅっと凝縮した、なめらかで濃厚な口当たりの王道ソフトクリーム。リッチな味わいながらも後味はすっきりとしており、食後のデザートやちょっとしたカフェタイムに最適です。',
        ingredients: '牛乳、乳製品（生クリーム・脱脂粉乳など）、砂糖',
        image: 'assets/images/menu_dessert_soft_serve.jpeg',
        imageTb: 'assets/images/menu_dessert_soft_serve_tb.png'
    },
    {
        id: 'e2',
        name: 'チュロス',
        price: 200,
        desc: '星型の可愛い生地をじっくり揚げ、外はカリカリ、中はモチモチの絶妙な食感に仕上げました。風味豊かなシナモンシュガーが優しく香り、ワンハンドで手軽に楽しめる、大人から子供まで大満足のスイーツです。',
        ingredients: '小麦粉、バター、卵、砂糖、シナモンパウダー',
        image: 'assets/images/menu_dessert_churros.jpeg',
        imageTb: 'assets/images/menu_dessert_churros_tb.png'
    }
];

// カスタムバーガーの具材データ
const customIngredientsData = [
    { id: 'lettuce', name: 'シャキシャキレタス', price: 50, cssClass: 'ingredient-lettuce', step: 'veg' },
    { id: 'tomato', name: 'フレッシュトマト', price: 80, cssClass: 'ingredient-tomato', step: 'veg' },
    { id: 'onion', name: 'グリルドオニオン', price: 60, cssClass: 'ingredient-onion', step: 'veg' },
    { id: 'pickles', name: 'ピクルス', price: 40, cssClass: 'ingredient-pickles', step: 'veg' },

    { id: 'patty', name: '100%ビーフパティ', price: 200, cssClass: 'ingredient-patty', step: 'patty' },
    { id: 'chicken', name: 'グリルチキン', price: 180, cssClass: 'ingredient-chicken', step: 'patty' },
    { id: 'bacon', name: 'カリカリベーコン', price: 100, cssClass: 'ingredient-bacon', step: 'patty' },

    { id: 'cheese', name: 'チェダーチーズ', price: 50, cssClass: 'ingredient-cheese', step: 'cheese' },
    { id: 'cheese-white', name: 'ホワイトチーズ', price: 60, cssClass: 'ingredient-cheese', step: 'cheese' },

    { id: 'sauce-bbq', name: 'BBQソース', price: 30, cssClass: 'ingredient-sauce', step: 'sauce' },
    { id: 'sauce-ketchup', name: 'ケチャップ', price: 20, cssClass: 'ingredient-sauce', step: 'sauce' }
];