/* ==========================================================================
   THE ASHEN OZ — Complete Tri-Lingual Engine (ENG / PT-BR / 日本語)
   Preserves 100% of layout, visuals & responsiveness — translates text only.
   ========================================================================== */

(function () {
    'use strict';

    const STORAGE_KEY = 'ashen_oz_lang';
    const SUPPORTED = ['en', 'pt', 'ja'];

    function norm(str) {
        if (!str) return '';
        return str
            .replace(/\s+/g, ' ')
            .replace(/&amp;/g, '&')
            .replace(/&bull;/g, '•')
            .replace(/&rarr;/g, '→')
            .replace(/&larr;/g, '←')
            .replace(/&uarr;/g, '↑')
            .replace(/&darr;/g, '↓')
            .replace(/&copy;/g, '©')
            .replace(/&quot;/g, '"')
            .replace(/&#39;/g, "'")
            .trim();
    }

    /* Dictionary: normalized English HTML/text -> { pt: '...', ja: '...' } */
    const RAW_DICT = {
        /* ==================== DOCUMENT TITLES ==================== */
        'The Ashen OZ — Fast-Paced Action Grimdark Roguelite | Ashbone Games': {
            pt: 'The Ashen OZ — Roguelite de Ação Grimdark Frenética | Ashbone Games',
            ja: '灰色のオズ (The Ashen OZ) — ハイスピード・グリムダークアクションローグライト | Ashbone Games'
        },
        'Characters, Combat & Bestiary — The Ashen OZ': {
            pt: 'Personagens, Combate e Bestiário — The Ashen OZ',
            ja: 'キャラクター・戦闘システム・モンスター図鑑 — 灰色のオズ (The Ashen OZ)'
        },
        'Official Art & Media Archive — The Ashen OZ': {
            pt: 'Arquivo Oficial de Arte e Mídia — The Ashen OZ',
            ja: '公式アート＆メディアアーカイブ — 灰色のオズ (The Ashen OZ)'
        },
        'Team & Contact — Ashbone Games | The Ashen OZ': {
            pt: 'Equipe e Contato — Ashbone Games | The Ashen OZ',
            ja: '開発チーム＆お問い合わせ — Ashbone Games | 灰色のオズ'
        },

        /* ==================== COMMON NAV, RIBBON & FOOTER ==================== */
        'Home': { pt: 'Início', ja: 'ホーム' },
        'Dispatches': { pt: 'Anúncios', ja: '公式告知' },
        'Overview': { pt: 'Visão Geral', ja: 'ゲーム概要' },
        'Lore & Story': { pt: 'História', ja: '物語・世界観' },
        'Characters & Combat': { pt: 'Personagens', ja: 'キャラ＆戦闘' },
        'Combat': { pt: 'Combate', ja: '戦闘' },
        'Ashen Dice': { pt: 'Dado Cinzento', ja: '灰色のダイス' },
        'Bosses': { pt: 'Chefes', ja: 'ボス' },
        'Bestiary': { pt: 'Bestiário', ja: '図鑑' },
        'Gallery': { pt: 'Galeria', ja: 'ギャラリー' },
        'Team & Contact': { pt: 'Equipe & Contato', ja: 'チーム＆連絡先' },
        'Official Dispatches': { pt: 'Anúncios Oficiais', ja: '公式告知' },
        'Game Overview': { pt: 'Visão Geral do Jogo', ja: 'ゲーム概要' },
        'Characters, Combat & Bestiary': { pt: 'Personagens, Combate & Bestiário', ja: 'キャラクター・戦闘・図鑑' },
        'Art & Media Gallery': { pt: 'Galeria de Arte e Mídia', ja: 'アート＆メディアギャラリー' },
        'Dorothy & Toto': { pt: 'Dorothy & Toto', ja: 'ドロシー＆トト' },
        'Combat System': { pt: 'Sistema de Combate', ja: '戦闘システム' },
        'Ashen Dice & Assembly Kit': { pt: 'Dado Cinzento & Kit de Montagem', ja: '灰色のダイス＆アセンブリ' },
        'Ashen Dice & Kit': { pt: 'Dado Cinzento & Kit', ja: 'ダイス＆装備' },
        'Bosses of Oz': { pt: 'Chefes de Oz', ja: 'オズのボスたち' },
        'Ashkin Bestiary': { pt: 'Bestiário Ashkin', ja: 'アッシュキン図鑑' },
        '<i class="fab fa-steam"></i> Wishlist': {
            pt: '<i class="fab fa-steam"></i> Wishlist',
            ja: '<i class="fab fa-steam"></i> 登録'
        },
        '<i class="fab fa-steam"></i> Wishlist on Steam': {
            pt: '<i class="fab fa-steam"></i> Adicionar na Steam',
            ja: '<i class="fab fa-steam"></i> Steamでウィッシュリスト登録'
        },
        '<i class="fab fa-discord"></i> Join Ozians Discord': {
            pt: '<i class="fab fa-discord"></i> Entrar no Discord Ozians',
            ja: '<i class="fab fa-discord"></i> 公式Discordに参加'
        },
        '<i class="fab fa-discord"></i> Join Discord': {
            pt: '<i class="fab fa-discord"></i> Entrar no Discord',
            ja: '<i class="fab fa-discord"></i> Discordに参加'
        },
        '<i class="fas fa-book-open"></i> Read the Prologue': {
            pt: '<i class="fas fa-book-open"></i> Ler o Prólogo',
            ja: '<i class="fas fa-book-open"></i> プロローグを読む'
        },
        'Wishlist on Steam': { pt: 'Lista de Desejos na Steam', ja: 'Steamでウィッシュリスト登録' },
        'Explore Oz': { pt: 'Explorar Oz', ja: 'オズを探索' },
        'Archive & Studio': { pt: 'Arquivo & Estúdio', ja: 'アーカイブ＆スタジオ' },
        'On This Page': { pt: 'Nesta Página', ja: 'ページ内リンク' },
        'Site Directory': { pt: 'Diretório do Site', ja: 'サイトメニュー' },
        'Gallery Chapters': { pt: 'Capítulos da Galeria', ja: 'ギャラリー分類' },
        'More Chapters': { pt: 'Mais Capítulos', ja: 'その他の分類' },
        'Direct Contact': { pt: 'Contato Direto', ja: '直接のお問い合わせ' },
        'Home & Story Prologue': { pt: 'Início e Prólogo da História', ja: 'ホーム＆プロローグ' },
        'Dorothy, Toto & Companions': { pt: 'Dorothy, Toto e Companheiros', ja: 'ドロシー・トトと仲間たち' },
        'Combat, Chained System & Dice': { pt: 'Combate, Sistema Chained e Dados', ja: '戦闘・チェインシステム＆ダイス' },
        'Bosses & Ashkin Bestiary': { pt: 'Chefes e Bestiário Ashkin', ja: 'ボス＆モンスター図鑑' },
        'Organized Art & Media Gallery': { pt: 'Galeria Organizada de Arte e Mídia', ja: '公式アート＆メディアギャラリー' },
        'Ashbone Games Team': { pt: 'Equipe Ashbone Games', ja: 'Ashbone Games 開発チーム' },
        'Press & Collaborations': { pt: 'Imprensa e Colaborações', ja: '取材・コラボレーション' },
        'Dorothy Ashborne & Toto': { pt: 'Dorothy Ashborne & Toto', ja: 'ドロシー・アッシュボーン＆トト' },
        'Combat & Chained System': { pt: 'Combate & Sistema Chained', ja: '戦闘＆チェインシステム' },
        'Combat & The Chained System': { pt: 'Combate & o Sistema Chained', ja: '戦闘＆チェインシステム' },
        '1,500': { pt: '1.500', ja: '1,500' },
        'Munchkin Shreddier': { pt: 'Munchkin Shreddier', ja: 'マンチキン・シュレッダー' },
        'Munchkin Gazer': { pt: 'Munchkin Gazer', ja: 'マンチキン・ゲイザー' },
        'Munchkin Assaulter': { pt: 'Munchkin Assaulter', ja: 'マンチキン・アサルター' },
        'Munchkin Watcher': { pt: 'Munchkin Watcher', ja: 'マンチキン・ウォッチャー' },
        'Phantasm Fetus': { pt: 'Feto Fantasma', ja: 'ファンタズム・フィータス' },
        'Gloomwing Moth': { pt: 'Mariposa Asa-Sombria', ja: 'グルームウィング・モス' },
        'Crimson Stalker': { pt: 'Espreitador Carmesim', ja: 'クリムゾン・ストーカー' },
        'Home & Story': { pt: 'Início e História', ja: 'ホーム＆ストーリー' },
        'Home & Prologue': { pt: 'Início e Prólogo', ja: 'ホーム＆プロローグ' },
        'Organized Art Gallery': { pt: 'Galeria de Arte Organizada', ja: '公式アートギャラリー' },
        'Discord Playtest Hub': { pt: 'Hub de Playtest no Discord', ja: '公式Discordプレイテスト窓口' },
        '© 2026 Ashbone Games. All rights reserved.': {
            pt: '© 2026 Ashbone Games. Todos os direitos reservados.',
            ja: '© 2026 Ashbone Games. All rights reserved.'
        },
        'The Ashen OZ • “The Oz you knew is gone.”': {
            pt: 'The Ashen OZ • “O Oz que você conhecia se foi.”',
            ja: '灰色のオズ (The Ashen OZ) • 「あなたが知っていたオズは、もうない。」'
        },
        'The Ashen OZ • Characters, Combat & Bestiary': {
            pt: 'The Ashen OZ • Personagens, Combate e Bestiário',
            ja: '灰色のオズ • キャラクター・戦闘・図鑑'
        },
        'The Ashen OZ • Official Art & Media Archive': {
            pt: 'The Ashen OZ • Arquivo Oficial de Arte e Mídia',
            ja: '灰色のオズ • 公式アート＆メディアアーカイブ'
        },
        'The Ashen OZ • Team & Official Contact': {
            pt: 'The Ashen OZ • Equipe e Contato Oficial',
            ja: '灰色のオズ • 開発チーム＆公式お問い合わせ'
        },

        /* Expand pills */
        '<i class="fas fa-expand"></i> View Artwork': { pt: '<i class="fas fa-expand"></i> Ver Arte', ja: '<i class="fas fa-expand"></i> アートを見る' },
        '<i class="fas fa-expand"></i> Inspect Key Visual': { pt: '<i class="fas fa-expand"></i> Ampliar Arte Principal', ja: '<i class="fas fa-expand"></i> キービジュアルを拡大' },
        '<i class="fas fa-expand"></i> Inspect': { pt: '<i class="fas fa-expand"></i> Ampliar', ja: '<i class="fas fa-expand"></i> 拡大する' },
        '<i class="fas fa-expand"></i> Read Full Card': { pt: '<i class="fas fa-expand"></i> Ler Carta Completa', ja: '<i class="fas fa-expand"></i> 原文カードを読む' },
        '<i class="fas fa-expand"></i> Inspect Note': { pt: '<i class="fas fa-expand"></i> Ler Anotação', ja: '<i class="fas fa-expand"></i> ノートを拡大' },
        '<i class="fas fa-expand"></i> Inspect World Map': { pt: '<i class="fas fa-expand"></i> Ampliar Mapa dos Atos', ja: '<i class="fas fa-expand"></i> ワールドマップを拡大' },
        '<i class="fas fa-expand"></i> Inspect Ending Paths': { pt: '<i class="fas fa-expand"></i> Ver Caminhos de Final', ja: '<i class="fas fa-expand"></i> エンディング分岐を見る' },
        '<i class="fas fa-expand"></i> View Official Sheet': { pt: '<i class="fas fa-expand"></i> Ver Ficha Oficial', ja: '<i class="fas fa-expand"></i> 公式プロフィールを見る' },
        '<i class="fas fa-expand"></i> Inspect Sheet': { pt: '<i class="fas fa-expand"></i> Ver Folha de Design', ja: '<i class="fas fa-expand"></i> 設定資料を拡大' },
        '<i class="fas fa-expand"></i> Inspect Toto Sheet': { pt: '<i class="fas fa-expand"></i> Ver Ficha do Toto', ja: '<i class="fas fa-expand"></i> トトの設定資料を見る' },
        '<i class="fas fa-expand"></i> Inspect Combat Flow': { pt: '<i class="fas fa-expand"></i> Ver Fluxo de Combate', ja: '<i class="fas fa-expand"></i> 戦闘フローを拡大' },
        '<i class="fas fa-expand"></i> Inspect All 6 Facets': { pt: '<i class="fas fa-expand"></i> Ver Todas as 6 Facetas', ja: '<i class="fas fa-expand"></i> 全6ファセットを見る' },
        '<i class="fas fa-expand"></i> Inspect Phantom Kit': { pt: '<i class="fas fa-expand"></i> Ver Kit Espectro', ja: '<i class="fas fa-expand"></i> 亡霊スキルを拡大' },
        '<i class="fas fa-expand"></i> Inspect UI': { pt: '<i class="fas fa-expand"></i> Ver Interface', ja: '<i class="fas fa-expand"></i> UI画面を拡大' },
        '<i class="fas fa-expand"></i> View Full Art': { pt: '<i class="fas fa-expand"></i> Ver Arte Completa', ja: '<i class="fas fa-expand"></i> 全体アートを見る' },
        '<i class="fas fa-expand"></i> Lore Card': { pt: '<i class="fas fa-expand"></i> Carta de Lore', ja: '<i class="fas fa-expand"></i> ロアカード' },
        '<i class="fas fa-expand"></i> Relic Drop': { pt: '<i class="fas fa-expand"></i> Relíquia Obtida', ja: '<i class="fas fa-expand"></i> 獲得レリック' },
        '<i class="fas fa-expand"></i> Phase II': { pt: '<i class="fas fa-expand"></i> Fase II', ja: '<i class="fas fa-expand"></i> フェーズII' },
        '<i class="fas fa-expand"></i> Soul Pact': { pt: '<i class="fas fa-expand"></i> Pacto de Alma', ja: '<i class="fas fa-expand"></i> 魂の誓約' },
        '<i class="fas fa-expand"></i> Phase I': { pt: '<i class="fas fa-expand"></i> Fase I', ja: '<i class="fas fa-expand"></i> フェーズI' },
        '<i class="fas fa-expand"></i> Back to Ashes': { pt: '<i class="fas fa-expand"></i> De Volta às Cinzas', ja: '<i class="fas fa-expand"></i> 灰へと還る' },
        '<i class="fas fa-expand"></i> Read Original Card': { pt: '<i class="fas fa-expand"></i> Ler Carta Original', ja: '<i class="fas fa-expand"></i> 原文カードを見る' },

        /* ==================== RIBBONS ==================== */
        '<i class="fas fa-tornado"></i> 1st Closed Playtest': {
            pt: '<i class="fas fa-tornado"></i> 1º Closed Playtest',
            ja: '<i class="fas fa-tornado"></i> 第1回クローズドプレイテスト'
        },
        'All <strong>1,500 spots</strong> claimed (Dec 7–21, 2026) — First Hotfix live! Claim your key on <a href="https://discord.gg/5bvgyKB48U" target="_blank" rel="noopener">Discord</a> or <a href="https://store.steampowered.com/app/4375420/" target="_blank" rel="noopener">Wishlist on Steam</a>.': {
            pt: 'Todas as <strong>1.500 vagas</strong> preenchidas (7–21 dez. 2026) — Primeiro Hotfix no ar! Resgate sua chave no <a href="https://discord.gg/5bvgyKB48U" target="_blank" rel="noopener">Discord</a> ou adicione à <a href="https://store.steampowered.com/app/4375420/" target="_blank" rel="noopener">Lista de Desejos na Steam</a>.',
            ja: '全<strong>1,500枠</strong>が満員（2026年12月7日〜21日）— 第1回ホットフィックス配信中！<a href="https://discord.gg/5bvgyKB48U" target="_blank" rel="noopener">Discord</a>でSteamキーを受け取るか、<a href="https://store.steampowered.com/app/4375420/" target="_blank" rel="noopener">Steamでウィッシュリスト登録</a>をどうぞ。'
        },
        '<i class="fas fa-book-skull"></i> † Gale’s Notes †': {
            pt: '<i class="fas fa-book-skull"></i> † Notas de Gale †',
            ja: '<i class="fas fa-book-skull"></i> † ゲイルの手記 †'
        },
        'Complete Character Dossier, Chained Combat Systems, Ashen Dice Facets, Bosses & Ashkin Bestiary • <a href="https://store.steampowered.com/app/4375420/" target="_blank" rel="noopener">Wishlist on Steam</a>': {
            pt: 'Dossiê Completo de Personagens, Sistema de Combate Chained, Facetas do Dado Cinzento, Chefes e Bestiário Ashkin • <a href="https://store.steampowered.com/app/4375420/" target="_blank" rel="noopener">Lista de Desejos na Steam</a>',
            ja: 'キャラクター詳細・チェイン戦闘システム・灰色のダイスの6ファセット・ボス＆アッシュキン図鑑 • <a href="https://store.steampowered.com/app/4375420/" target="_blank" rel="noopener">Steamでウィッシュリスト登録</a>'
        },
        '<i class="fas fa-images"></i> Complete Archive': {
            pt: '<i class="fas fa-images"></i> Arquivo Completo',
            ja: '<i class="fas fa-images"></i> 公式完全アーカイブ'
        },
        'All official illustrations, <em>† Gale’s Notes †</em> cards, UI kits, boss concepts, videos & extras — organized by chapter.': {
            pt: 'Todas as ilustrações oficiais, cartas das <em>† Notas de Gale †</em>, telas de UI, conceitos de chefes, vídeos e extras — organizados por capítulo.',
            ja: '公式イラスト、<em>† ゲイルの手記 †</em>カード、UIデザイン、ボス設定画、公式映像、ネタバレ＆エクストラを章ごとに整理。'
        },
        'Follow our devlogs on <a href="https://x.com/OzAshborne" target="_blank" rel="noopener">@OzAshborne</a> • Join <strong>1,500+ Ozians</strong> on <a href="https://discord.gg/5bvgyKB48U" target="_blank" rel="noopener">Discord</a>': {
            pt: 'Acompanhe nossos devlogs em <a href="https://x.com/OzAshborne" target="_blank" rel="noopener">@OzAshborne</a> • Junte-se a <strong>1.500+ Ozians</strong> no <a href="https://discord.gg/5bvgyKB48U" target="_blank" rel="noopener">Discord</a>',
            ja: '開発日誌は <a href="https://x.com/OzAshborne" target="_blank" rel="noopener">@OzAshborne</a> にて配信中 • <strong>1,500名以上のオジアン</strong>が待つ <a href="https://discord.gg/5bvgyKB48U" target="_blank" rel="noopener">Discord</a> に参加しよう'
        },

        /* ==================== INDEX.HTML — HERO ==================== */
        '“The Oz you knew is gone.”': {
            pt: '“O Oz que você conhecia se foi.”',
            ja: '「あなたが知っていたオズは、もうない。」'
        },
        'Fast-Paced Action Grimdark Roguelite': {
            pt: 'Roguelite de Ação Grimdark Frenética',
            ja: 'ハイスピード・グリムダークアクションローグライト'
        },
        'Swept from a 1917 Kansas orphanage by an ashen die’s hurricane, Dorothy Ashborne awakens in a ruined, nightmare-warped Oz drawn from all fourteen of L. Frank Baum’s original books. Wield the Witch’s Umbrella, bind Soul Pacts, and carve your truth through a relentless loop of memory and despair.': {
            pt: 'Arrancada de um orfanato no Kansas de 1917 pelo furacão de um dado cinzento, Dorothy Ashborne desperta em uma Oz em ruínas e distorcida em pesadelo, inspirada nos quatorze livros originais de L. Frank Baum. Empunhe o Guarda-Chuva da Bruxa, sele Pactos de Alma e abra caminho até a verdade em um ciclo implacável de memória e desespero.',
            ja: '1917年のカンザスの孤児院から「灰色のダイス」が呼び起こした竜巻に呑まれ、ドロシー・アッシュボーンは悪夢へと歪んだ廃墟のオズで目を覚ます。L・フランク・ボーム原作全14巻の伝承を暗黒ファンタジーへと再構築。魔女の傘を振るい、魂の誓約を結び、記憶と絶望が繰り返すループの先にある真実を切り拓け。'
        },
        'Developed by Ashbone Games • Unity 6 • PC (Steam)': {
            pt: 'Desenvolvido pela Ashbone Games • Unity 6 • PC (Steam)',
            ja: '開発：Ashbone Games • Unity 6 • PC（Steam）'
        },
        'Official Presentation': { pt: 'Apresentação Oficial', ja: '公式プレゼンテーション' },
        'Dec 2026 Build': { pt: 'Build Dez 2026', ja: '2026年12月ビルド' },
        'Watch Dorothy descend into Munchkin Undercity—blending chained umbrella combat, high-risk parries, and the six facets of the Ashen Dice.': {
            pt: 'Assista Dorothy descer à Subcidade Munchkin — unindo combate encadeado com guarda-chuva, aparos de alto risco e as seis facetas do Dado Cinzento.',
            ja: 'マンチキン地下都市へと降り立つドロシーの姿を目撃せよ——チェイン傘アクション、ハイリスクなパリィ、そして灰色のダイスの6つのファセットが交錯する。'
        },
        'Playtesters': { pt: 'Playtesters', ja: 'プレイテスター' },
        '4 Acts': { pt: '4 Atos', ja: '全4幕' },
        'Ruined Realms': { pt: 'Reinos em Ruínas', ja: '荒廃した領域' },
        '6 Facets': { pt: '6 Facetas', ja: '6ファセット' },

        /* ==================== INDEX.HTML — DISPATCHES ==================== */
        'Official Chronicles & Developer Dispatches': { pt: 'Crônicas Oficiais & Mensagens do Criador', ja: '公式クロニクル＆開発者メッセージ' },
        'Words from the Creator': { pt: 'Palavras do Criador', ja: '開発者からのメッセージ' },
        'Direct messages from <strong>@OzAshborne</strong> — from the spark that gave birth to Ashbone Games to the arrival of the First Closed Playtest.': {
            pt: 'Mensagens diretas de <strong>@OzAshborne</strong> — da faísca que originou a Ashbone Games até a chegada do Primeiro Closed Playtest.',
            ja: '<strong>@OzAshborne</strong> による公式メッセージ — Ashbone Games誕生のきっかけから、第1回クローズドプレイテスト開幕までの軌跡。'
        },
        'Dec 30, 2025 • Where It Began': { pt: '30 dez. 2025 • Onde Tudo Começou', ja: '2025年12月30日 • すべての始まり' },
        'Origin': { pt: 'Origem', ja: '原点' },
        '“I’ve always been an old fan of <em>American McGee’s Alice</em>, and I kept wishing there was a darker, twisted take on Oz someday.<br><br> After leaving my job, I casually thought: ‘Maybe I could try making it myself.’<br><br> That small idea somehow turned into a real team. This is where it begins :)”': {
            pt: '“Sempre fui fã de longa data de <em>American McGee’s Alice</em> e sempre desejei que um dia existisse uma versão mais sombria e distorcida de Oz.<br><br> Depois de sair do meu emprego, pensei sem compromisso: ‘Quem sabe eu mesmo não tento fazer?’<br><br> Essa pequena ideia acabou se transformando em uma equipe de verdade. É aqui que tudo começa :)”',
            ja: '「昔から『<em>American McGee’s Alice</em>』の大ファンで、いつか暗く歪んだオズの物語が生まれないかとずっと願っていました。<br><br>仕事を辞めた後、ふと『自分で作ってみようかな』と思い立ったのです。<br><br>その小さな思いつきが、いつしか本物のチームになりました。ここがすべての始まりです :)」'
        },
        '<i class="fab fa-x-twitter"></i> Founding Post': { pt: '<i class="fab fa-x-twitter"></i> Post Fundador', ja: '<i class="fab fa-x-twitter"></i> 始まりの投稿' },
        'View Original Post <i class="fas fa-arrow-up-right-from-square"></i>': { pt: 'Ver Post Original <i class="fas fa-arrow-up-right-from-square"></i>', ja: '元の投稿を見る <i class="fas fa-arrow-up-right-from-square"></i>' },
        'Dec 7, 2026 • Playtest Launch': { pt: '7 dez. 2026 • Início do Playtest', ja: '2026年12月7日 • プレイテスト開幕' },
        'Playtest': { pt: 'Playtest', ja: 'プレイテスト' },
        '“THE TORNADO HAS ARRIVED!<br><br> The Ashen OZ’s very first Closed Playtest is NOW LIVE! One year in the making, and the gates to OZ are finally open.<br><br> See u on the Yellow Brick Road.”': {
            pt: '“O TORNADO CHEGOU!<br><br> O primeiro Closed Playtest de The Ashen OZ está NO AR! Um ano de desenvolvimento, e os portões de OZ finalmente se abriram.<br><br> Nos vemos na Estrada de Tijolos Amarelos.”',
            ja: '「竜巻が到来しました！<br><br>『灰色のオズ』初のクローズドプレイテストが遂に開幕！1年間の開発を経て、オズへの門が今開かれます。<br><br>黄色いレンガの道でお会いしましょう！」'
        },
        'Read on X <i class="fas fa-arrow-up-right-from-square"></i>': { pt: 'Ler no X <i class="fas fa-arrow-up-right-from-square"></i>', ja: 'Xで読む <i class="fas fa-arrow-up-right-from-square"></i>' },
        'Dec 7–8, 2026 • Milestone & Hotfix': { pt: '7–8 dez. 2026 • Marco & Hotfix', ja: '2026年12月7日〜8日 • 満員御礼＆修正' },
        '1,500 Ozians': { pt: '1.500 Ozians', ja: '1,500名のオジアン' },
        '“Thank you, Ozians! All <strong>1,500 spots</strong> for the First Closed Playtest have been filled—including the 300 and 200 extra spots we added.<br><br> Countless players have ventured into OZ, showering us with praise… and just as many bug reports! Our First Hotfix is already live with QoL improvements.”': {
            pt: '“Obrigado, Ozians! Todas as <strong>1.500 vagas</strong> do Primeiro Closed Playtest foram preenchidas — incluindo as 300 e 200 vagas extras que adicionamos.<br><br> Inúmeros jogadores se aventuraram por OZ, nos enchendo de elogios… e de tantos relatórios de bugs quanto! Nosso Primeiro Hotfix já está no ar com melhorias de qualidade de vida.”',
            ja: '「オジアンの皆さん、ありがとうございます！追加した300枠・200枠を含め、第1回クローズドプレイテストの全<strong>1,500枠</strong>が満員となりました。<br><br>多くのプレイヤーがオズへ旅立ち、温かい称賛と……同じくらい沢山のバグ報告を届けてくれています！QoL改善を含む第1回ホットフィックスも配信済みです。」'
        },
        'Dec 7–21, 2026': { pt: '7–21 dez. 2026', ja: '2026年12月7日〜21日' },
        'Follow @OzAshborne <i class="fas fa-arrow-up-right-from-square"></i>': { pt: 'Seguir @OzAshborne <i class="fas fa-arrow-up-right-from-square"></i>', ja: '@OzAshborneをフォロー <i class="fas fa-arrow-up-right-from-square"></i>' },
        'Community Milestone Reel': { pt: 'Vídeo Comemorativo da Comunidade', ja: 'コミュニティ記念映像' },
        'One Year in the Making — Thank You, Ozians': { pt: 'Um Ano em Produção — Obrigado, Ozians', ja: '1年の歩み — オジアンの皆さんへ感謝を' },
        'From a solo dream inspired by dark fairy tales to 1,500 playtesters stepping onto the fractured Yellow Brick Road. Join our Discord server to share feedback, claim playtest keys, and witness every devlog before launch.': {
            pt: 'De um sonho solo inspirado em contos de fadas sombrios a 1.500 playtesters pisando na Estrada de Tijolos Amarelos despedaçada. Entre no nosso Discord para enviar feedback, resgatar chaves e acompanhar cada devlog antes do lançamento.',
            ja: '暗黒童話への憧れから始まった個人の夢が、砕けた黄色いレンガの道を歩む1,500人のプレイテスターへと繋がりました。公式Discordでフィードバックや開発日誌を共有しましょう。'
        },
        '<i class="fab fa-steam"></i> Steam News Hub': { pt: '<i class="fab fa-steam"></i> Notícias na Steam', ja: '<i class="fab fa-steam"></i> Steamニュース' },
        'Official Ozians Discord': { pt: 'Discord Oficial dos Ozians', ja: '公式オジアン Discord' },
        'Scan the QR or join directly for updates & rewards.': { pt: 'Escaneie o QR ou entre diretamente para novidades e recompensas.', ja: 'QRコードまたはリンクから参加して最新情報と特典を受け取ろう。' },
        'Join Now': { pt: 'Entrar Agora', ja: '今すぐ参加' },

        /* ==================== INDEX.HTML — OVERVIEW & PILLARS ==================== */
        'Game Overview & Vision': { pt: 'Visão Geral e Proposta do Jogo', ja: 'ゲーム概要＆ビジョン' },
        'A Twisted Fairy Tale of Ash & Steel': { pt: 'Um Conto de Fadas Distorcido de Cinzas e Aço', ja: '灰と鋼が織りなす歪んだ童話' },
        'Where the hand-drawn melancholy of a dark storybook collides with razor-sharp, combo-chained roguelite action.': {
            pt: 'Onde a melancolia desenhada à mão de um livro sombrio colide com ação roguelite afiada e combos encadeados.',
            ja: '手描きの暗黒絵本が持つ哀愁と、鋭利なチェインコンボ・ローグライトアクションが交錯する世界。'
        },
        'Visual Symbolism': { pt: 'Simbolismo Visual', ja: 'ビジュアル・シンボリズム' },
        'Two Worlds in a Single Frame': { pt: 'Dois Mundos em Uma Única Imagem', ja: '一枚の絵に封じ込められた二つの世界' },
        'Every stroke of the official poster compresses Dorothy’s fractured reality—the 1917 Kansas orphanage she fled and the ashen Oz waiting below:': {
            pt: 'Cada traço do pôster oficial condensa a realidade fragmentada de Dorothy — o orfanato no Kansas de 1917 e a Oz cinzenta que a aguarda:',
            ja: '公式キービジュアルの一筆ごとに、ドロシーの引き裂かれた現実——1917年カンザスの孤児院と、その先に待つ灰色のオズ——が凝縮されている：'
        },
        '<strong>The Ashen Dice</strong> — The cursed relic binding her to an inescapable loop of death, fate, and rebirth.': {
            pt: '<strong>O Dado Cinzento</strong> — A relíquia amaldiçoada que a prende em um ciclo inescapável de morte, destino e renascimento.',
            ja: '<strong>灰色のダイス</strong> — 死と運命、そして再生の終わらぬループへ彼女を縛りつける呪われた遺物。'
        },
        '<strong>Black Rain & Twisted Roots</strong> — Grief taking physical shape, warping familiar fairy-tale icons into living horrors.': {
            pt: '<strong>Chuva Negra e Raízes Retorcidas</strong> — O luto ganhando forma física, deformando ícones clássicos em horrores vivos.',
            ja: '<strong>黒い雨と捻じれた根</strong> — 悲嘆が具現化し、馴染み深い童話の象徴を生きた悪夢へと歪める。'
        },
        '<strong>The Witch’s Emerald Umbrella</strong> — Dorothy’s first weapon, shield, and grappling anchor—the thread holding her identity together.': {
            pt: '<strong>O Guarda-Chuva Esmeralda da Bruxa</strong> — A primeira arma, escudo e gancho de Dorothy — o fio que sustenta sua identidade.',
            ja: '<strong>魔女の翠傘</strong> — ドロシー最初の武器であり盾であり、空間を繋ぐ鉤爪。彼女のアイデンティティを支える唯一の鍵。'
        },
        '<strong>Hollow Yet Fearless Gaze</strong> — A child stripped of her past, walking straight into the cruelest truth of all.': {
            pt: '<strong>Olhar Vazio, Mas Destemido</strong> — Uma criança privada de seu passado, caminhando direto rumo à verdade mais cruel.',
            ja: '<strong>虚ろでありながら恐れぬ瞳</strong> — 過去を奪われた少女が、最も残酷な真実へと真っ直ぐ踏み出す決意。'
        },
        '01 • Atmosphere': { pt: '01 • Atmosfera', ja: '01 • 雰囲気' },
        'A Ruined, Dreamlike Oz': { pt: 'Uma Oz Arruinada e Onírica', ja: '廃墟と悪夢が溶け合うオズ' },
        'Drawing deep from all 14 of L. Frank Baum’s original books, Oz becomes a haunting hand-drawn labyrinth of erased memories and grotesque beauty.': {
            pt: 'Bebendo profundamente dos 14 livros originais de L. Frank Baum, Oz se torna um labirinto desenhado à mão de memórias apagadas e beleza grotesca.',
            ja: 'L・フランク・ボーム原作全14巻から着想を得て、消し去られた記憶と異形の美が支配する手描きの迷宮としてオズを再構築。'
        },
        '02 • Combat Flow': { pt: '02 • Fluxo de Combate', ja: '02 • 戦闘フロー' },
        'Chained Action & Shifting Builds': { pt: 'Ação Encadeada & Builds Mutáveis', ja: 'チェインアクション＆変化するビルド' },
        'Seamless combos, Dreamcatcher grappling, umbrella parries, and the six facets of the Ashen Dice reinvent your fighting style on every descent.': {
            pt: 'Combos contínuos, gancho nos Filtro-Sonhos, aparos de guarda-chuva e as seis facetas do Dado Cinzento reinventam seu estilo a cada descida.',
            ja: '途切れぬコンボ、ドリームキャッチャーによる立体機動、傘パリィ、そして6ファセットのダイスが挑むたびに戦術を一新する。'
        },
        '03 • Narrative': { pt: '03 • Narrativa', ja: '03 • 物語' },
        'Emotion-Driven Storytelling': { pt: 'Narrativa Movida pela Emoção', ja: '感情と傷跡を辿る物語' },
        'An orphanage, forbidden experiments, and companions broken by the same curse—piece together Dorothy’s past and choose salvation or ruin.': {
            pt: 'Um orfanato, experimentos proibidos e companheiros despedaçados pela mesma maldição — junte os fragmentos do passado de Dorothy e escolha salvação ou ruína.',
            ja: '孤児院、禁断の実験、同じ呪いに壊された仲間たち——ドロシーの失われた過去を繋ぎ合わせ、救済か破滅かを選び取れ。'
        },
        'Design Philosophy': { pt: 'Filosofia de Design', ja: 'ゲームデザイン哲学' },
        '“Hades Knight” — Action Roguevania Hybrid': { pt: '“Hades Knight” — Híbrido de Ação Roguevania', ja: '「Hades Knight」— アクション・ローグヴァニア融合' },
        'Relentless, build-driven momentum inspired by <em>Hades</em>, honed with the razor-precise boss choreography of <em>Hollow Knight</em> and the dark fairy-tale soul of <em>American McGee’s Alice</em>.': {
            pt: 'Ritmo frenético e builds dinâmicas inspiradas em <em>Hades</em>, lapidadas com a coreografia cirúrgica de chefes de <em>Hollow Knight</em> e a alma sombria de <em>American McGee’s Alice</em>.',
            ja: '『<em>Hades</em>』の疾走感あふれるビルド構築に、『<em>Hollow Knight</em>』の緻密なボス戦設計と『<em>American McGee’s Alice</em>』の暗黒童話の魂を融合。'
        },
        'I. Fast-Paced Field Combat': { pt: 'I. Combate de Campo Frenético', ja: 'I. ハイスピード・フィールド戦闘' },
        '“One beat too slow, you’re devoured. One beat too fast, you tear them apart.”': {
            pt: '“Um tempo lento demais, e você é devorado. Um tempo à frente, e você os despedaça.”',
            ja: '「一拍遅れれば喰われる。一拍先んじれば引き裂ける。」'
        },
        'Directional slashes, high-speed dashes (15 m/s), umbrella parries into lethal Ripostes, and zero-friction Chain canceling.': {
            pt: 'Cortes direcionais, dashes de alta velocidade (15 m/s), aparos de guarda-chuva que abrem Ripostes letais e cancelamento fluido por Chain.',
            ja: '方向入力による斬撃、秒速15mの高速ダッシュ、致命的なリポストへ繋がる傘パリィ、淀みないチェインキャンセル。'
        },
        'Chain Combos': { pt: 'Combos Chain', ja: 'チェインコンボ' },
        'Parry & Riposte': { pt: 'Aparo & Riposte', ja: 'パリィ＆リポスト' },
        'Dash Cancel': { pt: 'Cancel de Dash', ja: 'ダッシュキャンセル' },
        'II. Precisely Designed Bosses': { pt: 'II. Chefes Cirurgicamente Projetados', ja: 'II. 緻密に設計されたボス戦' },
        '“Soft flesh, bones for the broth! Time to awaken your appetite!”': {
            pt: '“Carne macia, ossos para o caldo! Hora de despertar o apetite!”',
            ja: '「柔らかな肉、出汁にする骨！さあ、食欲を呼び覚ませ！」'
        },
        'Multi-phase Act Bosses and Mid-Bosses armed with Super Armor, environmental hazards, and weak-point Chain Finishers.': {
            pt: 'Chefes de Ato e Subchefes de múltiplas fases com Super Armadura, perigos de cenário e Finalizações de ponto fraco via Chain.',
            ja: 'スーパーアーマーや地形ギミック、弱点へのチェインフィニッシュを備えた多段階フェーズのボス＆中ボス戦。'
        },
        '3-Phase Fights': { pt: 'Lutas em 3 Fases', ja: '3段階フェーズ' },
        'Super Armor': { pt: 'Super Armadura', ja: 'スーパーアーマー' },
        'Weak-Point Finish': { pt: 'Finalização de Ponto Fraco', ja: '弱点フィニッシュ' },
        'III. The Drive to Repeat': { pt: 'III. O Impulso de Recomeçar', ja: 'III. 繰り返すほど深まる成長' },
        '“The die appears, offering six chances to defy death.”': {
            pt: '“O dado surge, oferecendo seis chances de desafiar a morte.”',
            ja: '「ダイスが現れ、死に抗う6度の機会を差し出す。」'
        },
        'Even defeat advances the truth. Forge Soul Pacts with Toto, Scarecrow, Tin Girl, and Lion, upgrade your Assembly Kit, and roll again.': {
            pt: 'Até a derrota faz a verdade avançar. Sele Pactos de Alma com Toto, Espantalho, Menina de Lata e Leão, melhore seu Kit de Montagem e role o dado outra vez.',
            ja: '敗北すらも真実へと繋がる。トト、カカシ、ブリキの少女、ライオンと魂の誓約を結び、装備を強化して再びオズへ挑め。'
        },
        'Die of Fate': { pt: 'Dado do Destino', ja: '運命のダイス' },
        'Soul Pacts': { pt: 'Pactos de Alma', ja: '魂の誓約' },
        'Assembly Kit': { pt: 'Kit de Montagem', ja: 'アセンブリキット' },
        'Project Dossier • Steam App #4375420': { pt: 'Dossiê do Projeto • Steam App #4375420', ja: 'プロジェクト概要 • Steam App #4375420' },
        'Combat & Bestiary': { pt: 'Combate & Bestiário', ja: '戦闘＆図鑑へ' },
        'Full Art Archive': { pt: 'Arquivo Completo', ja: 'アート一覧へ' },
        'Title': { pt: 'Título', ja: 'タイトル' },
        'Developer': { pt: 'Estúdio', ja: '開発' },
        'Genre': { pt: 'Gênero', ja: 'ジャンル' },
        'Platforms': { pt: 'Plataformas', ja: '対応機種' },
        'Engine': { pt: 'Engine', ja: 'エンジン' },
        'Core Systems': { pt: 'Sistemas Centrais', ja: 'コアシステム' },
        '2D Grimdark Action Roguelite / Roguevania': { pt: 'Roguelite / Roguevania de Ação 2D Grimdark', ja: '2Dグリムダーク・アクションローグライト／ローグヴァニア' },
        'PC via <a href="https://store.steampowered.com/app/4375420/" target="_blank" rel="noopener">Steam</a> (Multi-platform planned)': {
            pt: 'PC via <a href="https://store.steampowered.com/app/4375420/" target="_blank" rel="noopener">Steam</a> (Multiplataforma planejado)',
            ja: 'PC（<a href="https://store.steampowered.com/app/4375420/" target="_blank" rel="noopener">Steam</a>）／コンソール展開予定'
        },
        'Unity 6 — Hand-drawn 2D skeletal & frame-crafted animation': {
            pt: 'Unity 6 — Animação 2D artesanal frame a frame e esquelética desenhada à mão',
            ja: 'Unity 6 — 手描き2Dスケルタル＆フレームアニメーション'
        },
        'Chained Umbrella Combat • 6-Facet Ashen Dice • Assembly Kit • Soul Pacts • Purify / Absorb Endings': {
            pt: 'Combate Chained com Guarda-Chuva • Dado Cinzento de 6 Facetas • Kit de Montagem • Pactos de Alma • Finais Purificar / Absorver',
            ja: '傘チェイン戦闘 • 6ファセット灰色のダイス • アセンブリキット • 魂の誓約 • 浄化／吸収エンディング分岐'
        },

        /* ==================== INDEX.HTML — STORY & 4 ACTS ==================== */
        'Lore & Narrative Archive': { pt: 'Arquivo de Lore & Narrativa', ja: '物語＆ロア・アーカイブ' },
        'Memories Torn Hollow': { pt: 'Memórias Arrancadas ao Vazio', ja: '抉り取られた記憶の空洞' },
        '“An orphaned girl named Dorothy is swept away by a hurricane into an ashen world—a grimdark fantasy shaped by memory, loss, and repetition.”': {
            pt: '“Uma órfã chamada Dorothy é levada por um furacão a um mundo de cinzas — uma fantasia grimdark moldada por memória, perda e repetição.”',
            ja: '「孤児の少女ドロシーは竜巻に呑まれて灰色の世界へと落ちる——記憶と喪失、そして反復が形作る暗黒の幻想譚。」'
        },
        'Chapter I • 1917 Kansas Orphanage': { pt: 'Capítulo I • Orfanato no Kansas, 1917', ja: '第一章 • 1917年 カンザスの孤児院' },
        '“...Why... did everyone leave me...?”': { pt: '“...Por que... todos me abandonaram...?”', ja: '「……どうして……みんな私を置いていったの……？」' },
        'Dorothy Ashborne still has memories—but the oldest ones are missing, as if torn away and left hollow. Within those empty spaces, only three things remain: a cold, creaking bed; the orphanage headmaster’s footsteps each night; and a whispered question—<em>“Why did you leave me… Mom… Dad…”</em>': {
            pt: 'Dorothy Ashborne ainda possui memórias — mas as mais antigas sumiram, como se tivessem sido arrancadas deixando um oco. Dentro desses espaços vazios, restam apenas três coisas: uma cama fria que range; os passos do diretor do orfanato a cada noite; e uma pergunta sussurrada — <em>“Por que vocês me deixaram… Mamãe… Papai…”</em>',
            ja: 'ドロシー・アッシュボーンにはまだ記憶が残っている。だが最も古い記憶だけは、抉り取られたようにぽっかりと抜け落ちている。その空白に残るのは、たった三つだけ——冷たく軋むベッド、毎夜響く孤児院長の足音、そして囁くような問いかけ。「<em>どうして私を置いていったの……お母さん……お父さん……</em>」'
        },
        'Most of the children avoided her. Not because she was strange, but because the headmaster openly despised her, punishing her over trivial mistakes and branding her a “problem.” Dorothy does not know what she did wrong. She knows only one cruel certainty: <strong>“I am a child… abandoned by someone.”</strong>': {
            pt: 'A maioria das crianças evitava Dorothy. Não por ela ser estranha, mas porque o diretor a desprezava abertamente, punindo-a por erros triviais e rotulando-a como um “problema”. Dorothy não sabe o que fez de errado. Sabe apenas uma certeza cruel: <strong>“Eu sou uma criança… abandonada por alguém.”</strong>',
            ja: '他の子どもたちの多くはドロシーを避けていた。彼女が変わっていたからではない。院長が公然と彼女を憎み、些細な過ちで罰し「問題児」の烙印を押したからだ。自分が何をしたのか、ドロシーにはわからない。ただひとつ、残酷な確信だけがある——<strong>「私は……誰かに捨てられた子どもなんだ。」</strong>'
        },
        'Prologue • The Ashen Die': { pt: 'Prólogo • O Dado Cinzento', ja: 'プロローグ • 灰色のダイス' },
        'The Seams of the World Split Apart': { pt: 'As Costuras do Mundo se Rompem', ja: '世界の継ぎ目が裂け落ちる' },
        'Hiding in the orphanage attic on a stormy night, Dorothy discovers a strange, weathered die. The moment she takes it into her hand, the markings etched across its surface ignite—symbols of <strong>hurricane, ember, ruin, and omen</strong>.': {
            pt: 'Escondida no sótão do orfanato em uma noite de tempestade, Dorothy encontra um dado estranho e desgastado. No instante em que o segura, os símbolos gravados em sua superfície acendem — marcas de <strong>furacão, brasa, ruína e presságio</strong>.',
            ja: '嵐の夜、孤児院の屋根裏に隠れていたドロシーは古びた奇妙なダイスを見つける。手に取った瞬間、その表面に刻まれた紋様が輝き出す——<strong>竜巻、残り火、破滅、そして凶兆</strong>の印。'
        },
        'Startled, she drops it. The die spins across the floorboards and halts upon the mark of the <strong>Hurricane</strong>. Thunder roars. A colossal vortex engulfs the orphanage, shattering every window and tearing the building from its roots into the sky—casting Dorothy onto a path with no return, into the ruins called <strong>Oz</strong>.': {
            pt: 'Assustada, ela o deixa cair. O dado gira pelas tábuas do chão e para na marca do <strong>Furacão</strong>. Trovões rugem. Um vórtice colossal engole o orfanato, estilhaçando janelas e arrancando o prédio pelas raízes rumo aos céus — lançando Dorothy em um caminho sem volta, para as ruínas chamadas <strong>Oz</strong>.',
            ja: '驚いて手を離すと、ダイスは床を転がり<strong>竜巻</strong>の目で止まった。雷鳴が轟き、巨大な渦が孤児院を呑み込む。窓は砕け、建物は根こそぎ空へと引き剥がされた——こうして少女は後戻りできぬ道、絶望と廃墟の地<strong>「オズ」</strong>へと放り出されたのだ。'
        },
        '† Gale’s Notes † • Field Entry': { pt: '† Notas de Gale † • Registro de Campo', ja: '† ゲイルの手記 † • フィールド記録' },
        'Whispersong Grove': { pt: 'Bosque do Canto Sussurrado', ja: '囁き唄の森 (Whispersong Grove)' },
        '<i class="fas fa-feather-pointed"></i> † Gale’s Notes †': { pt: '<i class="fas fa-feather-pointed"></i> † Notas de Gale †', ja: '<i class="fas fa-feather-pointed"></i> † ゲイルの手記 †' },
        '“Do you hear it?.. it is crying.”': { pt: '“Você está ouvindo?.. está chorando.”', ja: '「聞こえるかい……？ 泣いているんだ。」' },
        'Along the Golden Road to Munchkin Village lies a small grove few dare to enter. By day, it seems ordinary. But at dusk, mouths split open along the trunks, and voices begin to leak out—part song, part sob.': {
            pt: 'Ao longo da Estrada Dourada rumo à Vila Munchkin há um pequeno bosque onde poucos ousam entrar. De dia parece comum. Mas ao anoitecer, bocas se abrem nos troncos e vozes escorrem para fora — metade canção, metade soluço.',
            ja: 'マンチキン村へ続く黄金の道の傍らに、誰も足を踏み入れようとしない小さな森がある。昼間はありふれた森に見えるが、夕暮れになると樹幹に無数の口が開き、歌とも嗚咽ともつかぬ声が漏れ出すのだ。'
        },
        'Once, this was a peaceful forest. Then a great accident buried many alive during the Golden Road’s construction. Their grief took root within the bark, turning the grove into a graveyard of singing trees.': {
            pt: 'Outrora, aquela era uma floresta pacífica. Até que um terrível acidente soterrou muitos vivos durante a construção da Estrada Dourada. Sua dor criou raízes sob a casca, transformando o bosque em um cemitério de árvores cantantes.',
            ja: 'かつてそこは穏やかな森だった。だが黄金の道の建設中、凄惨な事故で多くの人々が生き埋めとなった。彼らの悲嘆が樹皮の内側で根を張り、この森を「歌う樹木の墓場」へと変えてしまったのである。'
        },
        'World Structure': { pt: 'Estrutura do Mundo', ja: 'ワールド構成' },
        'ACT Structure: 4 Acts Total': { pt: 'Estrutura em Atos: 4 Atos no Total', ja: '全4幕構成 (ACT Structure)' },
        '“From Dorothy’s fall into Oz, each region takes shape from the emotions she carries within. The companions she meets and the horrors she faces become mirrors, reflecting truths long buried inside her fractured heart.”': {
            pt: '“Desde a queda de Dorothy em Oz, cada região ganha forma a partir das emoções que ela carrega por dentro. Os companheiros que encontra e os horrores que enfrenta tornam-se espelhos, refletindo verdades há muito enterradas em seu coração partido.”',
            ja: '「ドロシーがオズへ墜ちてから、各領域は彼女が胸の奥に抱える感情から形を成していく。出会う仲間も、立ち塞がる恐怖も、砕けた心の奥底に封じられた真実を映し出す鏡となる。」'
        },
        'Act I': { pt: 'Ato I', ja: '第1幕' },
        'Act II': { pt: 'Ato II', ja: '第2幕' },
        'Act III': { pt: 'Ato III', ja: '第3幕' },
        'Act IV': { pt: 'Ato IV', ja: '第4幕' },
        'Munchkin Undercity': { pt: 'Subcidade Munchkin', ja: 'マンチキン地下都市' },
        'Winkie Wasteland': { pt: 'Ermo dos Winkies', ja: 'ウィンキーの荒野' },
        'Crimson Lake': { pt: 'Lago Carmesim', ja: '深紅の湖' },
        'Emerald City': { pt: 'Cidade das Esmeraldas', ja: 'エメラルドの都' },
        'The sunken ruins beneath Murkvale—where Dorothy awakens, encounters Tip at the fallen orphanage, and faces the Forgotten Chef.': {
            pt: 'As ruínas submersas sob Murkvale — onde Dorothy desperta, encontra Tip no orfanato destruído e enfrenta o Chef Esquecido.',
            ja: 'マークヴェイルの地下に沈む廃墟。ドロシーが目覚め、崩れた孤児院でティップと出会い、忘れられた料理長と対峙する地。'
        },
        'Barren, storm-scoured expanses haunted by rusted remnants, scavengers, and fractured oaths from the West.': {
            pt: 'Extensões áridas varridas por tempestades, assombradas por restos enferrujados, saqueadores e juramentos quebrados do Oeste.',
            ja: '嵐が吹き荒れる荒涼の大地。錆びついた残骸と、西方に残された砕けた誓いの亡霊たちが彷徨う。'
        },
        'Deep blood-red waters where dormant predators like the Crimson Stalker awaken to the pulse of living warmth.': {
            pt: 'Águas profundas cor de sangue onde predadores adormecidos como o Espreitador Carmesim despertam ao pulsar do calor vivo.',
            ja: '血のように赤い深淵の湖。生者の鼓動と温もりに反応し、クリムゾン・ストーカーなどの捕食者が目を覚ます。'
        },
        'The final spire of illusion—where every memory converges and the secrets hidden inside Dorothy’s heart reveal themselves.': {
            pt: 'A torre final das ilusões — onde todas as memórias convergem e os segredos ocultos no coração de Dorothy vêm à tona.',
            ja: '幻想の終着点たる尖塔。すべての記憶が交わり、ドロシーの心に隠されていた秘密がついに明かされる。'
        },
        'The Fallen Orphanage & “Tip”': { pt: 'O Orfanato Caído & “Tip”', ja: '崩れた孤児院と謎の少年「ティップ」' },
        'Perched atop the wrecked roof, a masked boy greets Dorothy like an old friend—even though she cannot recall his face.': {
            pt: 'Empoleirado sobre o telhado destruído, um garoto mascarado cumprimenta Dorothy como uma velha amiga — mesmo que ela não se lembre de seu rosto.',
            ja: '壊れた孤児院の屋根の上から、仮面をつけた少年が旧友のようにドロシーへ語りかける——彼女がその顔を思い出せなくとも。'
        },
        'Vertical Exploration Shafts': { pt: 'Salas de Exploração Verticais', ja: '縦長メトロイドヴァニア探索部屋' },
        'Randomized Metroidvania rooms hiding secret shops, healing springs, and relics above rising pools of toxic waste.': {
            pt: 'Salas estilo Metroidvania que escondem lojas secretas, fontes de cura e relíquias acima de poços crescentes de resíduos tóxicos.',
            ja: '迫り上がる毒液の底を避けながら登る探索エリア。回復ポイント、秘密のショップ、隠しアイテムが眠る。'
        },
        'Fixed Narrative Event Rooms': { pt: 'Salas Fixas de Eventos Narrativos', ja: '固定イベント部屋' },
        'Eerie figures linger among floating ruins, offering side quests, forbidden buffs, and perilous bargains in exchange for relics.': {
            pt: 'Figuras sinistras vagam entre ruínas flutuantes, oferecendo missões secundárias, bênçãos proibidas e barganhas arriscadas.',
            ja: '宙に浮かぶ廃墟の中で不気味な住人たちが待ち受け、サブクエストや禁断の強化、危険な賭けを持ちかけてくる。'
        },
        'Soul Rite • Rite of Choice': { pt: 'Rito da Alma • Rito da Escolha', ja: '魂の儀式 • 選択の儀' },
        'Purify or Absorb — Three Ending Paths': { pt: 'Purificar ou Absorver — Três Caminhos de Final', ja: '浄化か、吸収か — 3つのエンディング分岐' },
        'Defeating an Act Boss is never the end of the judgment. Standing over the fallen, Dorothy must perform the <strong>Rite of Choice</strong>: offer mercy to <strong>Purify</strong> their tormented soul, or <strong>Absorb</strong> their corruption for ruthless power—shaping your fate toward the <strong>Normal</strong>, <strong>True</strong>, or <strong>Corrupted Ending</strong>.': {
            pt: 'Derrotar um Chefe de Ato nunca encerra o julgamento. Diante do caído, Dorothy deve realizar o <strong>Rito da Escolha</strong>: oferecer misericórdia para <strong>Purificar</strong> sua alma atormentada, ou <strong>Absorver</strong> sua corrupção por poder implacável — conduzindo seu destino ao <strong>Final Normal</strong>, <strong>Verdadeiro</strong> ou <strong>Corrompido</strong>.',
            ja: '各幕のボスを倒しても審判は終わらない。倒れた強敵の前でドロシーは<strong>選択の儀</strong>に臨む——苦しむ魂を<strong>浄化</strong>して救うか、それとも強大な力を求めて<strong>吸収</strong>するか。その決断が<strong>ノーマル・トゥルー・堕落</strong>の3つの結末へと導く。'
        },
        'Oz is a mirror reconstructing Dorothy’s shattered recollections.': { pt: 'Oz é um espelho que reconstrói as lembranças despedaçadas de Dorothy.', ja: 'オズはドロシーの砕けた記憶を再構成する鏡である。' },
        'Personified incarnations of grief, obsession, and buried wrath.': { pt: 'Encarnações personificadas do luto, da obsessão e da fúria enterrada.', ja: '悲嘆・執着・抑圧された怒りが具現化した存在。' },
        'Toto, Scarecrow, Tin Girl & Lion lend EX skills and switchable weapons.': { pt: 'Toto, Espantalho, Menina de Lata e Leão concedem habilidades EX e armas trocáveis.', ja: 'トト、カカシ、ブリキの少女、ライオンがEXスキルと切替武器を授ける。' },
        'Upon death, the Ashen Die rewinds the path—carrying every scar forward.': { pt: 'Ao morrer, o Dado Cinzento rebobina a jornada — levando cada cicatriz adiante.', ja: '死を迎えると灰色のダイスが時を巻き戻し、傷跡と記憶だけを次へ繋ぐ。' },
        '<strong>Void & Memory</strong> <span>Oz is a mirror reconstructing Dorothy’s shattered recollections.</span>': {
            pt: '<strong>Vazio & Memória</strong> <span>Oz é um espelho que reconstrói as lembranças despedaçadas de Dorothy.</span>',
            ja: '<strong>虚無と記憶</strong> <span>オズはドロシーの砕けた記憶を再構成する鏡である。</span>'
        },
        '<strong>The Four Witches</strong> <span>Personified incarnations of grief, obsession, and buried wrath.</span>': {
            pt: '<strong>As Quatro Bruxas</strong> <span>Encarnações personificadas do luto, da obsessão e da fúria enterrada.</span>',
            ja: '<strong>四人の魔女</strong> <span>悲嘆・執着・抑圧された怒りが具現化した存在。</span>'
        },
        '<strong>Soul Pact Companions</strong> <span>Toto, Scarecrow, Tin Girl & Lion lend EX skills and switchable weapons.</span>': {
            pt: '<strong>Companheiros de Pacto</strong> <span>Toto, Espantalho, Menina de Lata e Leão concedem habilidades EX e armas trocáveis.</span>',
            ja: '<strong>魂の誓約の仲間たち</strong> <span>トト、カカシ、ブリキの少女、ライオンがEXスキルと切替武器を授ける。</span>'
        },
        '<strong>The Memory Loop</strong> <span>Upon death, the Ashen Die rewinds the path—carrying every scar forward.</span>': {
            pt: '<strong>O Ciclo da Memória</strong> <span>Ao morrer, o Dado Cinzento rebobina a jornada — levando cada cicatriz adiante.</span>',
            ja: '<strong>記憶のループ</strong> <span>死を迎えると灰色のダイスが時を巻き戻し、傷跡と記憶だけを次へ繋ぐ。</span>'
        },
        '“Whether she finds hope within the endless darkness, or sinks deeper into it… depends on you.”': {
            pt: '“Se ela encontrará esperança na escuridão sem fim ou afundará ainda mais nela… depende de você.”',
            ja: '「終わらぬ闇の中で希望を見出すか、さらなる深淵へ沈むか……それはあなた次第。」'
        },
        '<em>The Ashen OZ</em> is a dark fairy-tale 2D action roguelite crafted by Ashbone Games. Follow development updates, playtest invitations, and behind-the-scenes art across our official channels.': {
            pt: '<em>The Ashen OZ</em> é um roguelite de ação 2D de conto de fadas sombrio criado pela Ashbone Games. Acompanhe atualizações, convites de playtest e artes exclusivas em nossos canais oficiais.',
            ja: '『<em>灰色のオズ (The Ashen OZ)</em>』はAshbone Gamesが手掛ける暗黒童話2Dアクションローグライトです。開発進捗やプレイテスト情報は公式チャンネルで発信中。'
        },

        /* ==================== CHARACTERS.HTML ==================== */
        'Playable Protagonist & Companions': { pt: 'Protagonista Jogável & Companheiros', ja: 'プレイアブル主人公＆仲間たち' },
        '“The seams of the world split apart. And the girl was cast onto a path with no return—into the land of despair, the ruins called Oz.”': {
            pt: '“As costuras do mundo se romperam. E a garota foi lançada em um caminho sem volta — rumo à terra do desespero, às ruínas chamadas Oz.”',
            ja: '「世界の継ぎ目が裂け、少女は後戻りできぬ道へ放り出された——絶望の地、廃墟『オズ』へと。」'
        },
        'Playable Character Dossier': { pt: 'Dossiê de Personagem Jogável', ja: 'プレイアブル・プロフィール' },
        'From Despair to Oz': { pt: 'Do Desespero até Oz', ja: '絶望からオズへ' },
        'Full Name': { pt: 'Nome Completo', ja: '氏名' },
        'Age': { pt: 'Idade', ja: '年齢' },
        'Personality': { pt: 'Personalidade', ja: '性格' },
        'Likes': { pt: 'Gosta de', ja: '好きなもの' },
        'Dislikes': { pt: 'Detesta', ja: '嫌いなもの' },
        'The Attic Relic': { pt: 'Relíquia do Sótão', ja: '屋根裏の遺物' },
        'Arsenal': { pt: 'Arsenal', ja: '装備・武器' },
        '14 (estimated) → <em>mentally & physically regressed to around 7 inside Oz</em>': {
            pt: '14 anos (estimado) → <em>mental e fisicamente regredida para cerca de 7 anos dentro de Oz</em>',
            ja: '14歳（推定）→ <em>オズの世界では心身ともに7歳ほどへ退行</em>'
        },
        '1917, living in a bleak orphanage in Kansas, USA': {
            pt: '1917, vivendo em um orfanato sombrio no Kansas, EUA',
            ja: '1917年、アメリカ・カンザス州の寂れた孤児院'
        },
        'Quiet and guarded—with simmering anger and grief beneath her hollow gaze': {
            pt: 'Quieta e fechada — com raiva e luto fervilhando sob seu olhar vazio',
            ja: '寡黙で心を閉ざしているが、虚ろな瞳の奥に怒りと悲しみを秘めている'
        },
        'A worn stuffed puppy named <strong>Toto</strong>, and her twin red hair ribbons': {
            pt: 'Um cachorrinho de pelúcia gasto chamado <strong>Toto</strong> e suas fitas vermelhas no cabelo',
            ja: '古びた犬のぬいぐるみ<strong>トト</strong>、赤いヘアリボン'
        },
        'The headmaster’s cruelty, endless isolation': {
            pt: 'A crueldade do diretor, isolamento sem fim',
            ja: '孤児院長の暴力、終わらない孤独'
        },
        '<strong>The Ashen Die</strong> — her cursed key into the ruins of Oz': {
            pt: '<strong>O Dado Cinzento</strong> — sua chave amaldiçoada para as ruínas de Oz',
            ja: '<strong>灰色のダイス</strong> — 廃墟のオズへ導く呪われた鍵'
        },
        'Witch’s Umbrella • Blood Shoes • Soul Pact Weapons (Scarecrow’s Scythe, Tin Man’s Hammer, Lion’s Claws)': {
            pt: 'Guarda-Chuva da Bruxa • Sapatos de Sangue • Armas de Pacto (Foice do Espantalho, Martelo do Homem de Lata, Garras do Leão)',
            ja: '魔女の傘 • 血染めの靴 • 魂の誓約武器（カカシの大鎌、ブリキのハンマー、ライオンの爪）'
        },
        '<i class="fas fa-feather-pointed"></i> Journey Ahead': { pt: '<i class="fas fa-feather-pointed"></i> A Jornada Adiante', ja: '<i class="fas fa-feather-pointed"></i> 待ち受ける旅路' },
        'Armed with the Eastern Witch’s Umbrella and Blood Shoes, Dorothy grows stronger beside broken companions—<strong>Toto, Scarecrow, Tin Girl, and Lion</strong>. Whether she uncovers hope in the darkness or sinks deeper into it depends entirely on the player’s choices.': {
            pt: 'Armada com o Guarda-Chuva da Bruxa do Leste e os Sapatos de Sangue, Dorothy se fortalece ao lado de companheiros despedaçados — <strong>Toto, Espantalho, Menina de Lata e Leão</strong>. Se ela encontrará esperança nas trevas ou afundará nelas depende totalmente das escolhas do jogador.',
            ja: '東の魔女の傘と血染めの靴を手にしたドロシーは、<strong>トト、カカシ、ブリキの少女、ライオン</strong>と共に強くなっていく。暗闇の中で希望を掴むか、さらに深く沈み込むかはプレイヤーの選択次第だ。'
        },
        'Witch’s Umbrella & Four Weapon Classes': { pt: 'Guarda-Chuva da Bruxa & Quatro Classes de Armas', ja: '魔女の傘＆4種の武器クラス' },
        'Shows the umbrella’s <strong>Basic, Chained, and Rolling Parry</strong> states alongside Dorothy’s four combat archetypes: Witch’s Umbrella, Scarecrow’s Scythe, Tin Man’s Hammer, and Lion’s Claws.': {
            pt: 'Exibe os modos <strong>Básico, Chained e Aparo Giratório</strong> do guarda-chuva junto às quatro armas de Dorothy: Guarda-Chuva da Bruxa, Foice do Espantalho, Martelo do Homem de Lata e Garras do Leão.',
            ja: '傘の<strong>通常・チェイン・回転パリィ</strong>形態に加え、魔女の傘・カカシの大鎌・ブリキのハンマー・ライオンの爪の4武器クラスを収録。'
        },
        'Combat Motion & Umbrella Transformations': { pt: 'Movimentos de Combate & Transformações do Guarda-Chuva', ja: '戦闘モーション＆傘の変形機構' },
        'Breaks down Chained Action thrusts, directional aerial strikes (<em>Up & Under Attack</em>), full facial turnarounds, and lethal <strong>Umbrella Blade</strong> and <strong>Umbrella Drill</strong> transforms.': {
            pt: 'Detalha estocadas Chained, ataques aéreos direcionais (<em>Ataque Superior e Inferior</em>), rotação completa de rosto e as transformações letais <strong>Lâmina</strong> e <strong>Broca do Guarda-Chuva</strong>.',
            ja: 'チェイン突進、空中上下攻撃、顔のターンアラウンド、さらに殺傷力抜群の<strong>アンブレラブレード／ドリル</strong>変形を詳解。'
        },
        'Soul Pact Companion': { pt: 'Companheiro de Pacto de Alma', ja: '魂の誓約の仲間' },
        'Toto — Dorothy’s Only Sanctuary': { pt: 'Toto — O Único Santuário de Dorothy', ja: 'トト — ドロシー唯一の安らぎ' },
        '“Once a tattered comfort toy before Oz, he becomes real—and walks beside Dorothy through a harsh and unforgiving journey.”': {
            pt: '“Outrora um bichinho de pelúcia gasto antes de Oz, ele se torna real — e caminha ao lado de Dorothy em uma jornada dura e implacável.”',
            ja: '「オズに来る前はボロボロのぬいぐるみだった。だが今、彼は命を宿し、過酷な旅路をドロシーと共に歩む。」'
        },
        'In the lonely Kansas orphanage, Toto was merely a stitched, button-eyed plush holding a mysterious locket pendant. Across the threshold of Oz, Dorothy’s longing breathes living warmth into him.': {
            pt: 'No solitário orfanato do Kansas, Toto era apenas uma pelúcia costurada com olhos de botão carregando um misterioso medalhão. Ao cruzar o limiar de Oz, o anseio de Dorothy sopra vida real sobre ele.',
            ja: '孤独なカンザスの孤児院では、ボタンの目と謎のロケットを下げた古びたぬいぐるみだったトト。オズの境界を越えたとき、ドロシーの切なる想いが彼に温かな命を吹き込んだ。'
        },
        '<i class="fas fa-paw"></i> Soul Pact Action — Spin: ToTornado!': {
            pt: '<i class="fas fa-paw"></i> Ação de Pacto de Alma — Giro: ToTornado!',
            ja: '<i class="fas fa-paw"></i> 魂の誓約アクション — 回転：トトルネード！'
        },
        'When the Soul Pact gauge reaches full charge, press <span class="keycap">A</span> to unleash <strong>ToTornado!</strong>—summoning Toto into a whirling dark-ink vortex orbiting Dorothy to shred surrounding enemies and extend combo momentum.': {
            pt: 'Quando a barra de Pacto de Alma encher, pressione <span class="keycap">A</span> para liberar o <strong>ToTornado!</strong> — invocando Toto em um vórtice giratório de tinta negra ao redor de Dorothy para dilacerar inimigos e estender o combo.',
            ja: '誓約ゲージが最大に達したとき <span class="keycap">A</span> を押すと<strong>トトルネード！</strong>が発動。黒い墨の渦となってドロシーの周囲を旋回し、敵を切り刻みながらコンボを繋ぐ。'
        },

        /* Combat Section */
        'Gameplay Mechanics': { pt: 'Mecânicas de Jogabilidade', ja: 'ゲームプレイシステム' },
        'Built around tempo, risk-reward parrying, and zero-friction continuity between slashing and traversal.': {
            pt: 'Construído em torno de ritmo, aparos de risco e recompensa e continuidade total entre combate e travessia.',
            ja: 'テンポ、ハイリスク・ハイリターンのパリィ、そして斬撃と移動のシームレスな連続性を軸に設計。'
        },
        'Mix chained dashes, directional slashes, parries, and Dreamcatcher anchors into an unbroken sequence: <strong>Attack → Evade → Attack → Finish → Vertical Movement → Attack</strong>.': {
            pt: 'Misture dashes encadeados, cortes direcionais, aparos e ganchos nos Filtro-Sonhos em uma sequência ininterrupta: <strong>Atacar → Esquivar → Atacar → Finalizar → Movimento Vertical → Atacar</strong>.',
            ja: 'チェイン突進、方向斬撃、パリィ、ドリームキャッチャーを組み合わせて途切れなく繋げ：<strong>攻撃 → 回避 → 攻撃 → フィニッシュ → 縦移動 → 攻撃</strong>。'
        },
        '<span class="keycap">X</span> Directional 3-Hit Combo': { pt: '<span class="keycap">X</span> Combo Direcional de 3 Golpes', ja: '<span class="keycap">X</span> 方向入力3連コンボ' },
        'Chain horizontal, diagonal, and overhead smashes—or combine with <span class="keycap">↑</span> / <span class="keycap">↓</span> for razor-sharp aerial slashes. Beware Super Armor counters.': {
            pt: 'Encadeie cortes horizontais, diagonais e golpe vertical — ou combine com <span class="keycap">↑</span> / <span class="keycap">↓</span> para cortes aéreos afiados. Cuidado com contra-ataques de Super Armadura.',
            ja: '横斬り・斜め斬り・叩きつけを連撃し、<span class="keycap">↑</span> / <span class="keycap">↓</span> との組み合わせで空中斬りも自在。スーパーアーマー持ちの反撃に注意。'
        },
        '<span class="keycap">Z</span> Jump & <span class="keycap">C</span> Burst Dash': { pt: '<span class="keycap">Z</span> Pulo & <span class="keycap">C</span> Dash Explosivo', ja: '<span class="keycap">Z</span> ジャンプ＆ <span class="keycap">C</span> バーストダッシュ' },
        'Hold Jump for variable height and fire a <strong>15 m/s</strong> burst dash to weave around predators like the Crimson Stalker or cancel recovery frames.': {
            pt: 'Segure Pulo para altura variável e dispare um dash de <strong>15 m/s</strong> para contornar predadores como o Espreitador Carmesim ou cancelar quadros de recuperação.',
            ja: '長押しで高さ調整できるジャンプと、秒速<strong>15m</strong>の瞬間ダッシュでクリムゾン・ストーカーの猛攻を躱し、硬直もキャンセル可能。'
        },
        '<span class="keycap">Space</span> Dreamcatcher Anchors': { pt: '<span class="keycap">Space</span> Âncoras Filtro-Sonhos', ja: '<span class="keycap">Space</span> ドリームキャッチャー移動' },
        'Fire your umbrella chain into glowing aerial <strong>Dreamcatchers</strong> to slingshot across chasms, evade lethal sweeps, and reset vertical momentum.': {
            pt: 'Dispare a corrente do guarda-chuva nos <strong>Filtro-Sonhos</strong> brilhantes no ar para atravessar abismos, escapar de golpes letais e renovar o impulso vertical.',
            ja: '空中に浮かぶ輝く<strong>ドリームキャッチャー</strong>へ傘の鎖を撃ち込み、谷を越え、致命的な薙ぎ払いを回避しながら空中機動を維持。'
        },
        '<span class="keycap">Space</span> Chain Attack': { pt: '<span class="keycap">Space</span> Ataque Chain', ja: '<span class="keycap">Space</span> チェインアタック' },
        'Lock onto red-highlighted targets to impale and stagger them at blinding speed—igniting your combo chain instantly. Respect Super Armor bosses.': {
            pt: 'Trave em alvos marcados em vermelho para perfurá-los e atordoá-los em alta velocidade — iniciando seu combo na hora. Respeite chefes com Super Armadura.',
            ja: '赤く標的化された敵へ高速で鎖を突き刺して怯ませ、コンボの起点を作る。ただしスーパーアーマー持ちのボスは反撃するため要注意。'
        },
        '<span class="keycap">LShift</span> Umbrella Parry / Guard': { pt: '<span class="keycap">LShift</span> Aparo & Guarda de Guarda-Chuva', ja: '<span class="keycap">LShift</span> 傘パリィ／ガード' },
        'Miss the window and the umbrella opens into a 3-second Guard (watch for Guard Break). Nail the timing to deflect with invulnerability and inflict <strong>Groggy</strong>.': {
            pt: 'Erre o tempo e o guarda-chuva abre em Guarda por 3s (cuidado com Quebra de Guarda). Acerte no instante exato para defletir com invulnerabilidade e deixar o inimigo <strong>Atordoado (Groggy)</strong>.',
            ja: 'タイミングを逃すと3秒間のガード状態へ移行（強攻撃によるガードブレイクに注意）。ジャスト成功なら無敵時間と共に弾き返し、敵を<strong>グロッキー状態</strong>にする。'
        },
        '<span class="keycap">X</span> Riposte Execution': { pt: '<span class="keycap">X</span> Execução Riposte', ja: '<span class="keycap">X</span> リポスト処刑' },
        'Step beside a Groggy foe and strike for a visceral, crimson-splattered <strong>Riposte</strong>—dealing massive, near-lethal critical damage.': {
            pt: 'Aproxime-se de um inimigo Atordoado e ataque para desencadear um <strong>Riposte</strong> visceral — causando dano crítico massivo, quase instantâneo.',
            ja: 'グロッキー状態の敵に接近して斬りつければ、カメラズームと共に鮮烈な<strong>リポスト</strong>が炸裂し、即死級の特大クリティカルダメージを与える。'
        },
        '<span class="keycap">X</span> Boss Weak-Point Finish': { pt: '<span class="keycap">X</span> Finalização de Ponto Fraco em Chefes', ja: '<span class="keycap">X</span> ボス弱点フィニッシュ' },
        'Landing a Chain on a boss’s exposed weak point opens a cinematic finishing plunge—inflicting massive trauma without draining your Blood Vial gauge.': {
            pt: 'Acertar um Chain no ponto fraco exposto de um chefe abre um golpe final cinematográfico — causando dano massivo sem consumir o Frasco de Sangue.',
            ja: 'ボスの露出した弱点にチェインを決めると、血の瓶ゲージを消費せずに特大ダメージを叩き込む劇的なフィニッシュ攻撃へ派生。'
        },
        '<span class="keycap">S</span> Die of Fate — Six Chances to Defy Death': { pt: '<span class="keycap">S</span> Dado do Destino — Seis Chances Contra a Morte', ja: '<span class="keycap">S</span> 運命のダイス — 死に抗う6度の機会' },
        'When defeat strikes, choose <strong>Soul Stitching</strong> to stitch your spirit back into battle, or <strong>Soul Retrieval</strong> to gather soul fragments and return to the Orphanage stronger.': {
            pt: 'Quando a derrota chegar, escolha <strong>Costura de Alma</strong> para remendar seu espírito e continuar lutando, ou <strong>Resgate de Alma</strong> para recolher fragmentos e retornar mais forte ao Orfanato.',
            ja: '力尽きたとき、魂を縫い合わせて戦い続ける<strong>ソウル・スティッチング</strong>か、魂の欠片を回収して孤児院へ帰還する<strong>ソウル・リトリーバル</strong>を選択できる。'
        },

        /* Dice & Assembly Kit */
        'Build-Crafting & Relics': { pt: 'Construção de Builds & Relíquias', ja: 'ビルド構築＆レリック' },
        'The Ashen Dice & Assembly Kit': { pt: 'O Dado Cinzento & Kit de Montagem', ja: '灰色のダイス＆アセンブリキット' },
        'Roll the six primordial facets of Oz, forge cursed dice kits, and customize every piece of Dorothy’s Umbrella, Shoes, and Charms.': {
            pt: 'Role as seis facetas primordiais de Oz, forje dados amaldiçoados e personalize cada peça do Guarda-Chuva, Sapatos e Amuletos de Dorothy.',
            ja: 'オズを司る6つの根源的ファセットを振り、呪われたダイスキットと傘・靴・チャームのあらゆるパーツを組み替えろ。'
        },
        'Facet I': { pt: 'Faceta I', ja: 'ファセット I' },
        'Facet II': { pt: 'Faceta II', ja: 'ファセット II' },
        'Facet III': { pt: 'Faceta III', ja: 'ファセット III' },
        'Facet IV': { pt: 'Faceta IV', ja: 'ファセット IV' },
        'Facet V': { pt: 'Faceta V', ja: 'ファセット V' },
        'Facet VI': { pt: 'Faceta VI', ja: 'ファセット VI' },
        'Hurricane': { pt: 'Furacão (Hurricane)', ja: 'ハリケーン (Hurricane)' },
        'Ashfire': { pt: 'Fogo Cinzento (Ashfire)', ja: '灰炎 (Ashfire)' },
        'Frostveil': { pt: 'Véu Gélido (Frostveil)', ja: '氷霧 (Frostveil)' },
        'Null': { pt: 'Nulo (Null)', ja: '虚無 (Null)' },
        'Revenant / Phantom': { pt: 'Espectro (Revenant / Phantom)', ja: '亡霊 (Revenant / Phantom)' },
        'Thunder': { pt: 'Trovão (Thunder)', ja: '雷鳴 (Thunder)' },
        'Cyclone pressure, knockback control, and vortex thrusts echoing the storm that tore Dorothy from Kansas.': {
            pt: 'Pressão ciclônica, controle de repulsão e estocadas de vórtice que ecoam a tempestade que arrancou Dorothy do Kansas.',
            ja: 'ドロシーをカンザスから連れ去った嵐を宿し、強風圧とノックバック制御、渦巻く突撃を生み出す。'
        },
        'Cinder bursts and lingering burn damage that scorch armored foes across tight combat rooms.': {
            pt: 'Explosões de brasa e queimadura contínua que consomem inimigos blindados em arenas fechadas.',
            ja: '熾火の爆発と継続燃焼で、狭い戦闘部屋にひしめく重装の敵を焼き尽くす。'
        },
        'Chilling shards and tempo-slowing frost that freeze aggressive packs mid-charge.': {
            pt: 'Estilhaços gelados e geada desaceleradora que congelam hordas agressivas em plena investida.',
            ja: '氷の破片と減速の冷気で、猛進してくる敵の群れを凍てつかせる。'
        },
        'Void distortion and gravity compression that tear away enemy momentum and shatter defenses.': {
            pt: 'Distorção do vazio e compressão gravitacional que rompem o ímpeto inimigo e despedaçam defesas.',
            ja: '虚無の歪みと重力圧縮により敵の勢いを断ち切り、堅牢な守りを粉砕する。'
        },
        'Spectral hands, homing phantoms, and Blackshade traces that pursue targets after every dash.': {
            pt: 'Mãos espectrais, fantasmas teleguiados e rastros de Sombra Negra que perseguem alvos após cada dash.',
            ja: '亡霊の手や追尾する幽鬼、ダッシュ跡から襲いかかるブラックシェイドが標的を追い詰める。'
        },
        'High-voltage chain lightning arcing between staggered enemies at blistering attack speed.': {
            pt: 'Relâmpagos em cadeia de alta voltagem saltando entre inimigos atordoados em velocidade fulminante.',
            ja: '高圧の連鎖雷撃が怯んだ敵の間を駆け巡り、目にも留まらぬ連撃速度を実現する。'
        },
        'Facet Spotlight • Revenant / Phantom': { pt: 'Destaque de Faceta • Espectro (Phantom)', ja: 'ファセット特集 • 亡霊 (Phantom)' },
        'How a Single Facet Transforms Your Run': { pt: 'Como Uma Única Faceta Transforma Sua Partida', ja: 'ひとつのファセットが戦闘を一変させる' },
        'Assign rolled facets directly to your <strong>Attack, Jump, Dash, Chained Action, or Soul Pact</strong> slots across five rarity tiers—<strong>Common, Rare, Special, Heroic, and Legendary</strong>:': {
            pt: 'Atribua facetas roladas diretamente aos espaços de <strong>Ataque, Pulo, Dash, Ação Chain ou Pacto de Alma</strong> em cinco níveis de raridade — <strong>Comum, Raro, Especial, Heroico e Lendário</strong>:',
            ja: '引き当てたファセットは<strong>攻撃・ジャンプ・ダッシュ・チェイン・魂の誓約</strong>のスロットへ自在に装着可能。レアリティは<strong>コモン／レア／スペシャル／ヒロイック／レジェンダリー</strong>の5段階：'
        },
        '<strong class="text-emerald">1. Phantom Ejection</strong> — Summons a spectral Phantom Hand to hurl grinning shadow wisps on every combo strike.': {
            pt: '<strong class="text-emerald">1. Ejeção Fantasma</strong> — Invoca uma Mão Espectral que arremessa chamas sombrias sorridentes a cada golpe do combo.',
            ja: '<strong class="text-emerald">1. ファントム射出</strong> — コンボごとに亡霊の手が出現し、不気味に笑う影の魂を放つ。'
        },
        '<strong class="text-emerald">2. Chained Phantom</strong> — Infuses your umbrella chain thrust with trailing phantoms that tear through lined-up foes.': {
            pt: '<strong class="text-emerald">2. Fantasma Encadeado</strong> — Infunde a estocada Chain com espectros que rasgam inimigos enfileirados.',
            ja: '<strong class="text-emerald">2. チェイン・ファントム</strong> — 鎖の突進に亡霊を纏わせ、一直線上の敵を貫通する。'
        },
        '<strong class="text-emerald">3. Blackshade Trace</strong> — Leaves behind a predatory <em>Blackshade</em> wraith surging along your dash trajectory.': {
            pt: '<strong class="text-emerald">3. Rastro Sombra Negra</strong> — Deixa para trás um espectro <em>Blackshade</em> predador avançando pela rota do seu dash.',
            ja: '<strong class="text-emerald">3. ブラックシェイド残影</strong> — ダッシュの軌跡に沿って獰猛な影の亡霊<em>ブラックシェイド</em>が襲いかかる。'
        },
        'Orphanage Hub Customization': { pt: 'Personalização no Hub do Orfanato', ja: '孤児院ハブ・カスタマイズ' },
        'Assembly Kit & Equip Items': { pt: 'Kit de Montagem & Itens Equipáveis', ja: 'アセンブリキット＆装備アイテム' },
        'Umbrella Assembly — Spear, Canopy & Handle': { pt: 'Montagem do Guarda-Chuva — Ponta, Copa & Cabo', ja: '傘アセンブリ — 穂先・傘布・柄' },
        'Swap cursed parts like the <strong>Sawblade Canopy</strong> (120 DMG, 10m range) and <strong>Bloody Canopy</strong> (80 Bleed DPS). <em>Gale’s note: “It carries a witch’s curse. Every strike tears the flesh open… again and again.”</em>': {
            pt: 'Troque peças amaldiçoadas como a <strong>Copa Serra-Lâmina</strong> (120 de dano, 10m) e a <strong>Copa Sangrenta</strong> (80 DPS de sangramento). <em>Nota de Gale: “Carrega a maldição de uma bruxa. Cada golpe rasga a carne… de novo e de novo.”</em>',
            ja: '<strong>鋸刃の傘布</strong>（ダメージ120・射程10m）や<strong>血塗れの傘布</strong>（出血DPS 80）など呪われた部品を換装。<em>ゲイルの手記：「魔女の呪いが宿る。一撃ごとに肉を裂き続け、癒えることはない。」</em>'
        },
        'Shoes & Mobility — Silver Shoes & Crimson Impact': { pt: 'Sapatos & Mobilidade — Sapatos de Prata & Impacto Carmesim', ja: '靴＆機動スキル — 銀の靴＆クリムゾン・インパクト' },
        'Pair <strong>Silver Shoes</strong> (stomp damage) with <strong>Crimson Impact</strong> (<span class="keycap">C</span>) to channel the Witch’s blood into explosive knockback dashes, double jumps, and wall clings.': {
            pt: 'Combine os <strong>Sapatos de Prata</strong> (dano ao pisar) com <strong>Impacto Carmesim</strong> (<span class="keycap">C</span>) para canalizar o sangue da Bruxa em dashes explosivos, pulo duplo e agarre em paredes.',
            ja: '踏みつけダメージを与える<strong>銀の靴</strong>と<strong>クリムゾン・インパクト</strong>（<span class="keycap">C</span>）を組み合わせ、魔女の血の力で敵を吹き飛ばす高速突進や二段ジャンプ、壁掴みを解放。'
        },
        'Charms — The Love Magnet & Specto Magic': { pt: 'Amuletos — Ímã do Amor & Magia Specto', ja: 'チャーム — 愛の磁石＆スペクト魔法' },
        'Equip Active (<span class="keycap">S</span>/<span class="keycap">D</span>) and Passive charms drawn straight from L. Frank Baum’s lore—like <strong>The Love Magnet</strong> and emerald-forging <strong>Specto Magic</strong>.': {
            pt: 'Equipe amuletos Ativos (<span class="keycap">S</span>/<span class="keycap">D</span>) e Passivos tirados direto da obra de L. Frank Baum — como o <strong>Ímã do Amor</strong> e a <strong>Magia Specto</strong> que forja esmeraldas.',
            ja: 'ボーム原作の伝承に由来するアクティブ（<span class="keycap">S</span>/<span class="keycap">D</span>）＆パッシブチャームを装備。<strong>愛の磁石</strong>やオズの通貨を生み出す<strong>スペクト魔法</strong>を駆使せよ。'
        },
        'Dice Kit — Hell Dice & Red Dice': { pt: 'Kit de Dados — Dado Infernal & Dado Vermelho', ja: 'ダイスキット — ヘルダイス＆レッドダイス' },
        'Swap your core die before descending: <strong>Hell Dice</strong> draws Legendary facets from the abyss, while <strong>Red Dice</strong> sharpens critical strike odds when danger peaks.': {
            pt: 'Troque seu dado principal antes de descer: o <strong>Dado Infernal</strong> atrai facetas Lendárias do abismo, enquanto o <strong>Dado Vermelho</strong> afia a chance de crítico nos momentos extremos.',
            ja: '出撃前にダイス本体を切り替え可能。<strong>ヘルダイス</strong>は深淵からレジェンダリー出現率を引き上げ、<strong>レッドダイス</strong>は選択ファセットの会心率を鋭く高める。'
        },

        /* Bosses */
        'Lords of Despair & Mid-Bosses': { pt: 'Senhores do Desespero & Subchefes', ja: '絶望の支配者＆中ボス' },
        'Bosses of Ashen OZ': { pt: 'Chefes de The Ashen OZ', ja: '灰色のオズのボスたち' },
        'Icons of a beloved fairy tale, twisted by regret, hunger, and broken vows into multi-phase gauntlets.': {
            pt: 'Ícones de um conto de fadas querido, retorcidos pelo arrependimento, pela fome e por juramentos quebrados em duelos de múltiplas fases.',
            ja: '愛された童話の象徴たちが、後悔・飢餓・砕かれた誓いによって多段階フェーズの死闘へと変貌した。'
        },
        'Tutorial Boss & Eastern Sovereign': { pt: 'Chefe Tutorial & Soberana do Leste', ja: 'チュートリアルボス＆東の魔女' },
        'The Witch of the East & Lys’s Wraith': { pt: 'A Bruxa do Leste & o Espectro de Lys', ja: '東の魔女＆魔女の亡霊「リス」' },
        '“…Dare you steal… my sight…?” — “To be crushed like an ant beneath my feet… by a foolish little girl like you…!”': {
            pt: '“…Ousa roubar… a minha visão…?” — “Ser esmagada como uma formiga sob meus pés… por uma garotinha tola como você…!”',
            ja: '「……私の視界を……奪う気か……？」—「貴様のような愚かな小娘に……虫けらのように押し潰されるとは……！」'
        },
        '<i class="fas fa-feather-pointed"></i> † Gale’s Notes † — The Witch’s Wraith': {
            pt: '<i class="fas fa-feather-pointed"></i> † Notas de Gale † — O Espectro da Bruxa',
            ja: '<i class="fas fa-feather-pointed"></i> † ゲイルの手記 † — 魔女の亡霊'
        },
        '<strong>Lys</strong>, the witch of eastern Murkvale, believed all suffering began with sight. She sealed her eyes, obsessed with magic to drown the world in darkness. Crushed beneath the falling orphanage, her regret revived her as a blind, vengeful wraith wandering its ruins—mistaking Dorothy for her killer.': {
            pt: '<strong>Lys</strong>, a bruxa do leste de Murkvale, acreditava que todo sofrimento nascia da visão. Ela selou os próprios olhos, obcecada em afogar o mundo na escuridão. Esmagada sob o orfanato que caiu do céu, seu remorso a reviveu como um espectro cego e vingativo — confundindo Dorothy com sua assassina.',
            ja: 'マークヴェイル東部の魔女<strong>リス</strong>は、すべての苦しみは「見ること」から始まると信じて目を封じ、世界を闇に沈める魔法へ執着した。空から墜ちた孤児院に押し潰された無念が彼女を盲目の怨霊として蘇らせ、ドロシーを仇と見誤って襲いかかる。'
        },
        '<strong>Reward:</strong> Defeating her wraith grants the <strong>Blood Shoes</strong>—Dorothy’s signature mobility relic (double jump, wall cling, mid-air dash).': {
            pt: '<strong>Recompensa:</strong> Derrotar seu espectro concede os <strong>Sapatos de Sangue</strong> — a relíquia de mobilidade de Dorothy (pulo duplo, agarre em parede e dash aéreo).',
            ja: '<strong>報酬：</strong> 魔女の亡霊を撃破すると、二段ジャンプ・壁掴み・空中ダッシュへ強化可能な移動レリック<strong>血染めの靴</strong>を獲得。'
        },
        'Mid-Boss • Soul Pact Companion': { pt: 'Subchefe • Companheiro de Pacto', ja: '中ボス • 魂の誓約の仲間' },
        'Scarecrow (‘Woo’)': { pt: 'Espantalho (‘Woo’)', ja: 'カカシ（「ウー」）' },
        'A hollow guardian of the fields whose stitched skull burns with amber ember—and whose scythe carves through space itself.': {
            pt: 'Um guardião oco dos campos cujo crânio costurado arde em brasa âmbar — e cuja foice rasga o próprio espaço.',
            ja: '縫い合わされた頭蓋の奥で琥珀色の炎を宿し、空間そのものを斬り裂く大鎌を振るう荒野の番人。'
        },
        'Encountered in a fixed Mid-Boss arena, Scarecrow transitions into a brutal <strong>Phase II</strong> where collapsing floorboards and sweeping ink-arcs force agile Dreamcatcher grappling.': {
            pt: 'Enfrentado em uma arena fixa de Subchefe, o Espantalho avança para uma brutal <strong>Fase II</strong> onde pisos que desabam e arcos de tinta exigem uso ágil dos Filtro-Sonhos.',
            ja: '固定の中ボス部屋で待ち受けるカカシは、<strong>フェーズII</strong>へ移行すると崩れる床や広範囲の黒墨斬撃を繰り出し、ドリームキャッチャーによる立体回避を迫る。'
        },
        '<i class="fas fa-link"></i> Soul Pact Unlock — Spatial Cleave & Scythe': {
            pt: '<i class="fas fa-link"></i> Desbloqueio de Pacto — Corte Espacial & Foice',
            ja: '<i class="fas fa-link"></i> 魂の誓約解放 — 空間斬り＆大鎌'
        },
        'Purify Scarecrow after battle (<span class="keycap">S</span>) to bind a <strong>Soul Pact</strong> (<span class="keycap">A</span>): summon him mid-combo for a sweeping EX cleave that shatters even Super Armor, and unlock <strong>Scarecrow’s Scythe</strong> as a playable weapon at the Orphanage.': {
            pt: 'Purifique o Espantalho após a luta (<span class="keycap">S</span>) para selar um <strong>Pacto de Alma</strong> (<span class="keycap">A</span>): invoque-o no meio do combo para um golpe EX que quebra até Super Armadura e libere a <strong>Foice do Espantalho</strong> como arma jogável no Orfanato.',
            ja: '撃破後に浄化（<span class="keycap">S</span>）して<strong>魂の誓約</strong>（<span class="keycap">A</span>）を結ぶと、スーパーアーマーすら砕くEX技「空間斬り」が解放され、孤児院で<strong>カカシの大鎌</strong>へ武器切替が可能になる。'
        },
        'Act I Final Boss • 3 Phases': { pt: 'Chefe Final do Ato I • 3 Fases', ja: '第1幕 最終ボス • 全3フェーズ' },
        'The Forgotten Chef, ‘Yob’': { pt: 'O Chef Esquecido, ‘Yob’', ja: '忘れられた料理長「ヨブ」' },
        'Towering over a candlelit banquet table littered with cleavers, severed trophies, and bubbling cauldrons, <strong>Yob</strong> is a grotesque shark-mawed butcher obsessed with serving the perfect dish—with Dorothy as the main course.': {
            pt: 'Erguendo-se sobre uma mesa de banquete à luz de velas coberta de cutelos e caldeirões borbulhantes, <strong>Yob</strong> é um açougueiro grotesco de mandíbula de tubarão obcecado em servir o prato perfeito — com Dorothy como prato principal.',
            ja: '蝋燭が揺らめく宴の食卓に君臨する<strong>ヨブ</strong>。巨大な包丁と煮えたぎる大鍋を操る鮫顎の異形料理長は、ドロシーを極上のメインディッシュに仕立て上げようと襲いかかる。'
        },
        '<i class="fas fa-skull"></i> Multi-Phase Gauntlet': { pt: '<i class="fas fa-skull"></i> Duelo de Múltiplas Fases', ja: '<i class="fas fa-skull"></i> 多段階フェーズ死闘' },
        'Across <strong>three shifting phases</strong>, Yob cleaves the floor to summon charging spectral man-eating fish skeletons, unleashes heavy Super Armor swings, and mocks fallen challengers with a chilling <em>“BACK TO THE ASHES.”</em> Victory unlocks the <strong>Rite of Choice (Purify vs. Absorb)</strong>.': {
            pt: 'Ao longo de <strong>três fases mutáveis</strong>, Yob golpeia o chão para invocar esqueletos espectrais de peixes devoradores, desfere ataques pesados com Super Armadura e zomba dos derrotados com um gélido <em>“BACK TO THE ASHES.”</em> A vitória abre o <strong>Rito da Escolha (Purificar vs. Absorver)</strong>.',
            ja: '<strong>3つの変化するフェーズ</strong>を通じ、包丁の一閃で怨霊化した食人魚の骨を突進させ、重厚なスーパーアーマー攻撃で圧倒する。敗北すれば<em>「BACK TO THE ASHES」</em>の宣告が響き、勝利すれば<strong>選択の儀（浄化／吸収）</strong>が開かれる。'
        },

        /* Bestiary (7 Gale's Notes Entries) */
        '† Gale’s Notes † • Ashkin Codex': { pt: '† Notas de Gale † • Códice Ashkin', ja: '† ゲイルの手記 † • アッシュキン図鑑' },
        'Bestiary of a Withering World': { pt: 'Bestiário de um Mundo em Decadência', ja: '朽ちゆく世界のモンスター図鑑' },
        '“All humans in Oz… all living beings—their bodies and minds are diseased, withering away.”': {
            pt: '“Todos os humanos em Oz… todos os seres vivos — seus corpos e mentes estão adoecidos, murchando pouco a pouco.”',
            ja: '「オズの人間も……生きとし生けるものすべて、肉体も精神も病み、朽ち果てていく。」'
        },
        'Melee • Murkvale': { pt: 'Corpo a Corpo • Murkvale', ja: '近接型 • マークヴェイル' },
        'Ranged • Murkvale': { pt: 'Distância • Murkvale', ja: '遠距離型 • マークヴェイル' },
        'Charging • Tank': { pt: 'Investida • Tanque', ja: '突進型 • タンク' },
        'Sentinel • Darkness': { pt: 'Sentinela • Trevas', ja: '監視型 • 暗闇' },
        'Ashen Phantasm': { pt: 'Espectro Cinzento', ja: '灰色の亡霊' },
        'Aerial • Illusion': { pt: 'Aéreo • Ilusão', ja: '飛行型 • 幻覚' },
        'Aerial Predator • Blood Lake': { pt: 'Predador Aéreo • Lago de Sangue', ja: '飛行捕食者 • 血の湖' },
        '“…Who gave the order…?”': { pt: '“…Quem deu a ordem…?”', ja: '「……誰が命令を下したんだ……？」' },
        'When the Murkvale experiments shattered memory, the village’s soldiers were the first to break—tearing ally and enemy together into fractured identity. Unable to remember who commands them, they swing jagged shard-blades without pause, showing neither rage nor resolve—only confusion mixed with sorrow.': {
            pt: 'Quando os experimentos de Murkvale estilhaçaram a memória, os soldados da vila foram os primeiros a quebrar — misturando aliado e inimigo em identidades fragmentadas. Incapazes de lembrar quem os comanda, golpeiam sem parar com lâminas serrilhadas, exibindo apenas confusão e tristeza.',
            ja: 'マークヴェイルの実験で記憶が砕けたとき、最初に壊れたのは村の兵士たちだった。味方と敵の境界すら失い、誰の命令かも思い出せぬまま欠けた刃を振り続ける。その顔にあるのは怒りでも決意でもなく、ただ困惑と悲しみだけだ。'
        },
        '“…Only fading light remains…”': { pt: '“…Resta apenas uma luz desvanecendo…”', ja: '「……消えゆく光だけが残る……」' },
        'When memories were torn away in Murkvale, sight vanished first—collapsing everything once watched into a single glowing point. No longer remembering who it protected, the Gazer endlessly scans its surroundings for someone it cannot name, seeing only pale, fading light.': {
            pt: 'Quando as memórias foram arrancadas em Murkvale, a visão sumiu primeiro — colapsando tudo o que vigiava em um único ponto luminoso. Sem lembrar quem protegia, o Observador varre o entorno sem fim buscando alguém cujo nome esqueceu.',
            ja: 'マークヴェイルで記憶が剥ぎ取られたとき、最初に失われたのは視界だった。かつて見守っていたすべてが一筋の光点へ潰れ、誰を守っていたのかも思い出せぬまま、蒼白く薄れる光の中で名も知らぬ誰かを探し続けている。'
        },
        '“…I was supposed to protect…”': { pt: '“…Eu deveria proteger…”', ja: '「……私は、守るはずだったのに……」' },
        'Once hulking guardians bound to a warm village by unwavering devotion, the witch’s experiments stripped away what they guarded—leaving only twisted loyalty. They charge any unfamiliar presence on instinct, a faint urge to protect still lingering inside their hollow chests.': {
            pt: 'Outrora guardiões colossais ligados a uma vila acolhedora por devoção inabalável, os experimentos da bruxa arrancaram o que protegiam — restando apenas lealdade distorcida. Investem por puro instinto, enquanto um tênue impulso de proteger ainda ecoa em seus peitos vazios.',
            ja: 'かつて温かい村を揺るぎない献身で守っていた巨躯の衛兵たち。魔女の実験によって守るべき記憶を奪われ、歪んだ忠誠心だけが残った。見知らぬ気配へ本能のまま突進する虚ろな胸の奥には、微かな庇護欲が今も燻っている。'
        },
        '“Seeing is.. meaningless..”': { pt: '“Enxergar não tem.. sentido..”', ja: '「見ることに……意味などない……」' },
        'Having forgotten what they were sworn to watch, only the obsession with watching remains. Hidden within darkness with toothed voids where eyes once were, they cling to their final fragment of vision—and are the first to sense every footstep in Munchkin Country.': {
            pt: 'Tendo esquecido o que juraram vigiar, restou apenas a obsessão por vigiar. Ocultos na escuridão com vazios dentados onde antes havia olhos, agarram-se ao último fragmento de visão — e são os primeiros a sentir cada passo na Terra Munchkin.',
            ja: '見張るべき対象を忘れ去り、「見続けること」への執着だけが残った存在。瞳の代わりに牙の生えた空洞を湛えて闇に潜み、マンチキン領に響くあらゆる足音を誰よりも早く察知する。'
        },
        '“…k…ke…wi…ah…oo…” / “Kii… ah… me… where… am I…?”': {
            pt: '“…k…ke…wi…ah…oo…” / “Kii… ah… eu… onde… estou…?”',
            ja: '「……キ……ケ……ウィ……ア……オ……」／「キィ……ア……私……ここは……どこ……？」'
        },
        'Emotions never allowed to be born drift across Oz as malformed ashen phantasms. Having learned how to cry without possessing a true voice, they feed on fear and loss—yet tremble with unknown longing whenever Dorothy draws near.': {
            pt: 'Emoções que jamais puderam nascer vagam por Oz como espectros cinzentos malformados. Aprenderam a chorar sem possuir voz verdadeira e se alimentam do medo e da perda — mas tremem de saudade inexplicável sempre que Dorothy se aproxima.',
            ja: '生まれることを許されなかった感情が、歪な灰色の亡霊となってオズを漂う。真の声を持たぬまま泣くことだけを覚え、恐怖と喪失を喰らうが、ドロシーが近づくと見知らぬ憧憬に震えるという。'
        },
        '“Sweetness… is poison.”': { pt: '“A doçura… é veneno.”', ja: '「甘さは……毒だ。」' },
        'Drifting across Ashen Oz, its massive wings scatter shimmering dust that mimics one’s happiest memories. The illusion is dangerously warm—even knowing it is false, travelers pause, close their eyes, and breathe just a little deeper until they forget why they ever wished to wake.': {
            pt: 'Planando por Oz, suas asas gigantes espalham um pó cintilante que imita as memórias mais felizes de quem o inala. A ilusão é perigosamente acolhedora — mesmo sabendo que é falsa, viajantes fecham os olhos e respiram mais fundo até esquecer por que queriam acordar.',
            ja: '灰色のオズを漂う巨大な蛾。その鱗粉は最も幸福な記憶を模倣した甘美な幻覚をもたらす。偽りだと知りながらも、旅人たちは思わず足を止め、目を閉じ、もう一歩だけ深く息を吸い込んで目覚める理由を忘れてしまう。'
        },
        '“…Warm… blood calls…”': { pt: '“…O sangue… quente chama…”', ja: '「……温かい……血が呼んでいる……」' },
        'Born beneath the crimson waters of the Blood Lake from congealed blood and emotions that never fully bled away, the Crimson Stalker lies dormant with its stitched lid sealed tight.': {
            pt: 'Nascido sob as águas rubras do Lago de Sangue a partir de sangue coagulado e emoções que nunca escorreram por completo, o Espreitador Carmesim repousa adormecido com sua pálpebra costurada bem fechada.',
            ja: '血の湖の深底で、凝固した血と流れ落ちきれなかった感情から生まれた怪物。普段は縫い合わされた瞼を固く閉じ、気配を消して眠っている。'
        },
        'The instant a living pulse draws near, its eye snaps open and it surges through the air and red tides alike. The people of the Blood Lake warn: <strong>“When its eye opens, the blood has already been spilled.”</strong>': {
            pt: 'No instante em que o pulsar da vida se aproxima, seu olho se escancara e ele dispara pelos ares e pelas águas rubras. O povo do Lago de Sangue alerta: <strong>“Quando o olho se abre, o sangue já foi derramado.”</strong>',
            ja: 'だが生者の鼓動が近づいた瞬間、その眼がカッと見開かれ、血潮と宙を裂いて襲い来る。湖の民はこう警告する——<strong>「その目が開いたとき、血はすでに流されている。」</strong>'
        },

        /* Archetype Table */
        'Tactical Classification': { pt: 'Classificação Tática', ja: '戦術分類' },
        'Ashkin Combat Archetypes': { pt: 'Arquétipos de Combate Ashkin', ja: 'アッシュキン戦闘タイプ分類' },
        'Randomized Battle Rooms combine melee, ranged, aerial, and charging archetypes to test your Chain timing and positioning.': {
            pt: 'Salas de Batalha aleatórias combinam arquétipos corpo a corpo, à distância, aéreos e de investida para testar seu ritmo de Chain e posicionamento.',
            ja: 'ランダム戦闘部屋では近接・遠距離・飛行・突進タイプが組み合わさり、チェインのタイミングと立ち回りが試される。'
        },
        'No.': { pt: 'Nº', ja: '番号' },
        'Archetype': { pt: 'Arquétipo', ja: 'タイプ' },
        'Primary Role': { pt: 'Papel Principal', ja: '主な役割' },
        'Combat Style & AI Behavior': { pt: 'Estilo de Combate & Comportamento de IA', ja: '戦闘スタイル＆AI挙動' },
        'Frontline Pressure': { pt: 'Pressão de Linha de Frente', ja: '前線突破' },
        'Charges straight through attacks with Super Armor; lure into walls to induce self-stun.': {
            pt: 'Avança direto atravessando golpes com Super Armadura; atraia contra paredes para causar atordoamento.',
            ja: 'スーパーアーマーで攻撃を無視して直進突撃。壁へ誘い込んで激突させればスタンを奪える。'
        },
        'Mid-Range Melee': { pt: 'Corpo a Corpo Médio', ja: '中距離近接' },
        'Fast 2–3 hit blade combos ideal for Umbrella Parries and lethal Riposte counters.': {
            pt: 'Combos rápidos de 2–3 golpes de lâmina, ideais para Aparos de Guarda-Chuva e Ripostes letais.',
            ja: '素早い2〜3連撃を繰り出す。傘パリィからリポストを決める絶好の相手。'
        },
        'Ranged Harassment': { pt: 'Assédio à Distância', ja: '遠距離牽制' },
        'Holds elevated platforms, fires energy projectiles, and retreats—punish via Dreamcatcher Chain.': {
            pt: 'Mantém plataformas elevadas, dispara projéteis e recua — puna usando o Chain nos Filtro-Sonhos.',
            ja: '高台から弾幕を放ち距離を取る。ドリームキャッチャーとチェインで一気に間合いを詰めよ。'
        },
        'Control / Summoning': { pt: 'Controle / Invocação', ja: '制御・召喚' },
        'Stationary caster deploying sigils, status curses, and reinforcements unless interrupted.': {
            pt: 'Conjurador estacionário que lança círculos mágicos, maldições e reforços se não for interrompido.',
            ja: '定点から魔法陣や状態異常、増援を展開する詠唱者。早急に接近して妨害したい。'
        },
        'Area Denial': { pt: 'Controle de Área', ja: 'エリア制圧' },
        'Emits sustained beams, flames, or toxic hazards while seeding explosive traps across lanes.': {
            pt: 'Emite feixes contínuos, chamas ou toxinas enquanto espalha armadilhas explosivas pelas rotas.',
            ja: 'レーザーや炎、毒霧を放ちつつ爆弾罠を設置して行動範囲を制限する。'
        },
        'Pursuit / Detonation': { pt: 'Perseguição / Detonação', ja: '追尾・自爆' },
        'Relentlessly chases Dorothy and detonates at close range, often inflicting fear disruption.': {
            pt: 'Persegue Dorothy sem trégua e detona a curta distância, frequentemente aplicando efeito de medo.',
            ja: 'ドロシーを執拗に追跡し、至近距離で自爆して恐怖などの妨害を与える。'
        },
        'Defense / Tank': { pt: 'Defesa / Tanque', ja: '防御・タンク' },
        'Layered Super Armor and heavy shield counters requiring Chain flank or Soul Pact breaks.': {
            pt: 'Camadas de Super Armadura e contra-ataques pesados que exigem flanqueamento Chain ou quebra por Pacto de Alma.',
            ja: '多重スーパーアーマーと盾反撃を備える重装敵。背後チェインや魂の誓約EX技で崩せ。'
        },
        'Multi-Phase Gauntlet': { pt: 'Duelo Multiface', ja: '多段階フェーズ戦' },
        '2–3 escalating phases with environmental gimmicks, weak-point Chain Finishers, and Soul Rites.': {
            pt: '2–3 fases crescentes com mecânicas de cenário, Finalizações Chain de ponto fraco e Ritos de Alma.',
            ja: '地形変化を伴う2〜3フェーズ構成。弱点チェインフィニッシュと討伐後の魂の儀式が待つ。'
        },
        '<i class="fas fa-images"></i> Explore Organized Gallery': { pt: '<i class="fas fa-images"></i> Explorar Galeria Organizada', ja: '<i class="fas fa-images"></i> 公式ギャラリーを見る' },
        'All character profiles, combat schematics, and <em>† Gale’s Notes †</em> entries curated directly from official <strong>The Ashen OZ</strong> assets.': {
            pt: 'Todos os perfis de personagens, diagramas de combate e registros das <em>† Notas de Gale †</em> curados diretamente dos assets oficiais de <strong>The Ashen OZ</strong>.',
            ja: '全キャラクター設定、戦闘解説図、<em>† ゲイルの手記 †</em>は『<strong>灰色のオズ</strong>』公式アセットより収録しています。'
        },

        /* ==================== GALERY.HTML ==================== */
        'Curated Visual Grimoire': { pt: 'Grimório Visual Curado', ja: '公式ビジュアル・グリモワール' },
        'The Ashen OZ Gallery': { pt: 'Galeria de The Ashen OZ', ja: '灰色のオズ ギャラリー' },
        'Every hand-drawn poster, character sheet, boss portrait, Ashkin monster note, gameplay breakdown, and extra spoiler—neatly organized by realm and category.': {
            pt: 'Cada pôster desenhado à mão, ficha de personagem, retrato de chefe, nota de monstro Ashkin, diagrama de combate e extra — organizados por reino e categoria.',
            ja: '手描きポスター、キャラクター設定画、ボス肖像、モンスター手記、戦闘解説、そしてネタバレ＆エクストラまで領域・カテゴリ別に網羅。'
        },
        'Motion Reels': { pt: 'Vídeos Oficiais', ja: '公式映像' },
        'Official Videos': { pt: 'Vídeos Oficiais', ja: '公式ムービー' },
        'Gameplay presentation and community milestone footage from Ashbone Games.': {
            pt: 'Apresentação oficial de gameplay e vídeo comemorativo da comunidade pela Ashbone Games.',
            ja: 'Ashbone Gamesによる公式ゲームプレイ紹介およびコミュニティ記念映像。'
        },
        'Official Showcase': { pt: 'Showcase Oficial', ja: '公式ショーケース' },
        'The Ashen OZ — Presentation Trailer': { pt: 'The Ashen OZ — Trailer de Apresentação', ja: '灰色のオズ — プレゼンテーション映像' },
        'Full visual overview of Dorothy’s descent through Munchkin Undercity, Chained Action combos, and grimdark Oz art direction.': {
            pt: 'Visão completa da descida de Dorothy pela Subcidade Munchkin, combos Chained Action e direção de arte grimdark.',
            ja: 'マンチキン地下都市へ降り立つドロシー、チェインコンボ、暗黒童話アートの全貌を紹介。'
        },
        'Milestone Reel': { pt: 'Vídeo Comemorativo', ja: '記念映像' },
        'Ozians Milestone & Playtest Celebration': { pt: 'Marco dos Ozians & Celebração do Playtest', ja: 'オジアン記念＆プレイテスト祝賀ムービー' },
        'Celebrating one year of creation and 1,500 Ozians entering the First Closed Playtest on Steam and Discord.': {
            pt: 'Celebrando um ano de criação e os 1.500 Ozians entrando no Primeiro Closed Playtest na Steam e no Discord.',
            ja: '開発1周年と、Steam＆Discordで1,500名のオジアンを迎えた第1回クローズドプレイテスト開幕を記念。'
        },
        'Search bosses, monsters, Dorothy, Dice, Gale\'s Notes...': {
            pt: 'Buscar chefes, monstros, Dorothy, Dado, Notas de Gale...',
            ja: 'ボス、モンスター、ドロシー、ダイス、手記などを検索...'
        },
        '“The seams of the world split apart… into the ruins called Oz.”': {
            pt: '“As costuras do mundo se romperam… rumo às ruínas chamadas Oz.”',
            ja: '「世界の継ぎ目が裂け……廃墟『オズ』へと。」'
        },
        '<i class="fas fa-book-skull"></i> Read Bestiary & Lore': { pt: '<i class="fas fa-book-skull"></i> Ler Bestiário & Lore', ja: '<i class="fas fa-book-skull"></i> 図鑑＆物語を読む' },
        '<i class="fas fa-users"></i> Meet Ashbone Games': { pt: '<i class="fas fa-users"></i> Conhecer a Ashbone Games', ja: '<i class="fas fa-users"></i> 開発チームを見る' },
        'Click any artwork in the archive to inspect it in full-resolution lightbox view with keyboard navigation (<span class="keycap">←</span> <span class="keycap">→</span> <span class="keycap">ESC</span>).': {
            pt: 'Clique em qualquer arte do arquivo para ampliá-la em alta resolução com navegação por teclado (<span class="keycap">←</span> <span class="keycap">→</span> <span class="keycap">ESC</span>).',
            ja: 'アーカイブ内のアートをクリックすると高解像度ライトボックスで閲覧できます（<span class="keycap">←</span> <span class="keycap">→</span> <span class="keycap">ESC</span> キー対応）。'
        },
        'Key Art & Community': { pt: 'Artes Principais & Comunidade', ja: 'キーアート＆コミュニティ' },
        'Ashkin Monsters': { pt: 'Monstros Ashkin', ja: 'アッシュキン図鑑' },
        'World & Scenes': { pt: 'Mundo & Cenários', ja: '世界観＆シーン' },
        'Combat & Gameplay': { pt: 'Combate & Jogabilidade', ja: '戦闘＆ゲームプレイ' },
        'Dice, UI & Endings': { pt: 'Dados, UI & Finais', ja: 'ダイス・UI・エンディング' },
        'Spoilers & Extras': { pt: 'Spoilers & Extras', ja: 'ネタバレ＆エクストラ' },

        /* ==================== TEAM-CONTACT.HTML ==================== */
        'The Creators Behind The Ashen OZ': { pt: 'Os Criadores de The Ashen OZ', ja: '『灰色のオズ』を手掛けるクリエイターたち' },
        '“Building a single, cohesive dark fairy-tale world with unwavering dedication.”': {
            pt: '“Construindo um único mundo coeso de conto de fadas sombrio com dedicação inabalável.”',
            ja: '「揺るぎない情熱で、ひとつの濃密な暗黒童話の世界を創り上げる。」'
        },
        'Years Veteran Craft': { pt: 'Anos de Experiência', ja: '年の開発経験' },
        'Playtest Ozians': { pt: 'Ozians no Playtest', ja: 'プレイテスト参加者' },
        'Baum Books Drawn From': { pt: 'Livros Originais de Oz', ja: '着想を得た原作巻数' },
        'Hand-Drawn 2D Engine': { pt: 'Engine 2D Artesanal', ja: '手描き2Dエンジン' },
        'How It All Began • Dec 30, 2025': { pt: 'Como Tudo Começou • 30 dez. 2025', ja: 'すべての始まり • 2025年12月30日' },
        'From a Quiet Wish to a Real Team': { pt: 'De um Desejo Silencioso a uma Equipe Real', ja: 'ささやかな願いから、本物のチームへ' },
        '“I’ve always been an old fan of American McGee’s Alice, and I kept wishing there was a darker, twisted take on Oz someday. After leaving my job, I casually thought: ‘Maybe I could try making it myself.’ That small idea somehow turned into a real team. This is where it begins :)”': {
            pt: '“Sempre fui fã de longa data de American McGee’s Alice e sempre desejei que um dia existisse uma versão mais sombria e distorcida de Oz. Depois de sair do meu emprego, pensei sem compromisso: ‘Quem sabe eu mesmo não tento fazer?’ Essa pequena ideia acabou virando uma equipe de verdade. É aqui que tudo começa :)”',
            ja: '「昔から『American McGee’s Alice』の大ファンで、いつか暗く歪んだオズの物語が生まれないかとずっと願っていました。仕事を辞めた後、ふと『自分で作ってみようかな』と思い立ったのです。その小さな思いつきが、いつしか本物のチームになりました。ここがすべての始まりです :)」'
        },
        'What started as a leap of faith grew into <strong>Ashbone Games</strong>—a focused indie team bringing 10–20 years of accumulated game development experience together to craft a dark, deeply emotional action roguelite faithful to the eerie wonder of L. Frank Baum’s original Oz books.': {
            pt: 'O que começou como um salto de fé cresceu e se tornou a <strong>Ashbone Games</strong> — um estúdio indie focado que reúne 10 a 20 anos de experiência acumulada para criar um roguelite sombrio e profundamente emocional, fiel ao fascínio inquietante dos livros originais de L. Frank Baum.',
            ja: 'ひとつの挑戦から始まった想いは<strong>Ashbone Games</strong>へと結実しました。10〜20年の開発経験を持つ精鋭インディーチームが集い、L・フランク・ボーム原作の怪しくも魅惑的な世界観に敬意を払った暗黒アクションローグライトを制作しています。'
        },
        '<i class="fab fa-x-twitter"></i> Read Founding Post': { pt: '<i class="fab fa-x-twitter"></i> Ler Post Fundador', ja: '<i class="fab fa-x-twitter"></i> 始まりの投稿を読む' },
        '<i class="fas fa-envelope"></i> Contact Studio': { pt: '<i class="fas fa-envelope"></i> Contatar Estúdio', ja: '<i class="fas fa-envelope"></i> スタジオへ連絡' },
        'Gratitude to Every Ozian': { pt: 'Gratidão a Cada Ozian', ja: 'すべてのオジアンへ感謝を' },
        'Every bug report, combo clip, and Steam Wishlist fuels our small team on the road toward launch.': {
            pt: 'Cada relatório de bug, clipe de combo e adição à Lista de Desejos na Steam impulsiona nossa pequena equipe rumo ao lançamento.',
            ja: 'すべてのバグ報告、コンボ動画、Steamウィッシュリスト登録が、小さなチームをリリースへと導く原動力です。'
        },
        'Craftsmanship': { pt: 'Ofício & Dedicação', ja: 'クラフトマンシップ' },
        'Our Philosophy': { pt: 'Nossa Filosofia', ja: '私たちの開発哲学' },
        'Sensory Combat Feel': { pt: 'Sensação Tátil de Combate', ja: '手触りのある戦闘体験' },
        'Every dash, umbrella parry, hitstop, and Riposte zoom is tuned for razor-sharp feedback—igniting the urge to challenge every boss one more time.': {
            pt: 'Cada dash, aparo com guarda-chuva, hitstop e zoom de Riposte é calibrado para resposta imediata — acendendo a vontade de desafiar cada chefe mais uma vez.',
            ja: 'ダッシュ、傘パリィ、ヒットストップ、リポストのズーム演出まで緻密に調整し、「もう一度挑みたくなる」爽快感を追求しています。'
        },
        'World-Gameplay Unity': { pt: 'Unidade entre Mundo e Gameplay', ja: '世界観とゲームプレイの融合' },
        'From <em>† Gale’s Notes †</em> to Dreamcatcher grappling and the Die of Fate, every mechanic emerges directly from Dorothy’s grief and fractured memory.': {
            pt: 'Das <em>† Notas de Gale †</em> ao gancho nos Filtro-Sonhos e ao Dado do Destino, cada mecânica nasce diretamente do luto e da memória fragmentada de Dorothy.',
            ja: '<em>† ゲイルの手記 †</em>からドリームキャッチャー、運命のダイスに至るまで、すべての仕組みがドロシーの悲しみと記憶から生まれています。'
        },
        'Uncompromising Craft': { pt: 'Qualidade Sem Concessões', ja: '妥協なきクオリティ' },
        'Small team, uncompromising standards. Every character sheet, enemy animation, and haunted backdrop is hand-crafted to leave a world remembered long after the credits.': {
            pt: 'Equipe pequena, padrão inegociável. Cada folha de personagem, animação de inimigo e cenário assombrado é feito à mão para deixar um mundo inesquecível.',
            ja: '少数精鋭だからこそ細部に妥協しません。すべての設定画・敵モーション・背景を手描きで磨き上げ、長く心に残る世界を創ります。'
        },
        'Core Disciplines': { pt: 'Frentes Principais', ja: '開発パート' },
        'Creative Direction': { pt: 'Direção Criativa', ja: 'クリエイティブディレクション' },
        'Vision, Design & Narrative': { pt: 'Visão, Design & Narrativa', ja: 'ビジョン・企画・物語' },
        'Shapes the dark fairy-tale adaptation of Oz, Dorothy’s emotional arc, and the overarching “Hades Knight” combat identity.': {
            pt: 'Molda a adaptação sombria de Oz, o arco emocional de Dorothy e a identidade de combate “Hades Knight”.',
            ja: '暗黒童話としてのオズ再構築、ドロシーの感情曲線、「Hades Knight」戦闘コンセプトを統括。'
        },
        'Art & Animation': { pt: 'Arte & Animação', ja: 'アート＆アニメーション' },
        'Hand-Drawn Grimdark Aesthetics': { pt: 'Estética Grimdark Desenhada à Mão', ja: '手描きグリムダーク美術' },
        'Crafts the inked storybook illustrations, 2D skeletal combat frames, grotesque boss designs, and gothic UI frames.': {
            pt: 'Cria as ilustrações em nanquim de livro sombrio, quadros 2D de combate, designs grotescos de chefes e molduras góticas de UI.',
            ja: 'インク画調の絵本アート、2D戦闘アニメーション、異形のボス造形、ゴシックUIを制作。'
        },
        'Gameplay Engineering': { pt: 'Engenharia de Gameplay', ja: 'ゲームプレイ開発' },
        'Unity 6 & Combat Systems': { pt: 'Unity 6 & Sistemas de Combate', ja: 'Unity 6・戦闘システム' },
        'Builds the Chained Action engine, 15m/s dash feel, Parry/Riposte responsiveness, and Ashen Dice build architecture.': {
            pt: 'Constrói o motor Chained Action, a precisão do dash de 15 m/s, a resposta de Parry/Riposte e a arquitetura do Dado Cinzento.',
            ja: 'チェインアクション、秒速15mダッシュの手触り、パリィ／リポスト判定、ダイスビルド基盤を実装。'
        },
        'Level & Boss Design': { pt: 'Design de Fases & Chefes', ja: 'レベル＆ボスデザイン' },
        '4 Acts & Encounter Choreography': { pt: '4 Atos & Coreografia de Encontros', ja: '全4幕・ボス戦設計' },
        'Designs randomized Battle Rooms, vertical Metroidvania shafts, Event Rooms, and multi-phase boss gauntlets.': {
            pt: 'Projeta Salas de Batalha aleatórias, poços verticais estilo Metroidvania, Salas de Eventos e chefes em múltiplas fases.',
            ja: 'ランダム戦闘部屋、縦長探索エリア、固定イベント部屋、多段階フェーズのボス戦を設計。'
        },
        'Sound & Music': { pt: 'Som & Trilha Sonora', ja: 'サウンド＆音楽' },
        'Melancholic Atmosphere & Impact': { pt: 'Atmosfera Melancólica & Impacto', ja: '哀愁の音響と打撃感' },
        'Composes the eerie melodies of Whispersong Grove and sharpens every parry clang, chain snap, and boss roar.': {
            pt: 'Compõe as melodias sombrias do Bosque do Canto Sussurrado e afia cada tilintar de aparo, estalo de corrente e rugido de chefe.',
            ja: '囁き唄の森の怪しげな旋律を紡ぎ、パリィの金属音や鎖の鳴動、ボスの咆哮に魂を吹き込む。'
        },
        'Chronicle': { pt: 'Linha do Tempo', ja: '開発の歩み' },
        'Development Journey': { pt: 'Jornada de Desenvolvimento', ja: '開発クロニクル' },
        'December 30, 2025': { pt: '30 de Dezembro de 2025', ja: '2025年12月30日' },
        'The Spark — “This Is Where It Begins”': { pt: 'A Faísca — “É Aqui Que Tudo Começa”', ja: '始まりの火花 — 「ここがすべての始まり」' },
        'Ash unveils <em>The Ashen OZ</em> on X (<a href="https://x.com/OzAshborne/status/2005974794899177913" target="_blank" rel="noopener">@OzAshborne</a>) alongside the official key visual—sharing the dream of a darker, twisted Oz inspired by <em>American McGee’s Alice</em>.': {
            pt: 'Ash revela <em>The Ashen OZ</em> no X (<a href="https://x.com/OzAshborne/status/2005974794899177913" target="_blank" rel="noopener">@OzAshborne</a>) junto ao pôster oficial — compartilhando o sonho de uma Oz sombria inspirada em <em>American McGee’s Alice</em>.',
            ja: 'AshがX（<a href="https://x.com/OzAshborne/status/2005974794899177913" target="_blank" rel="noopener">@OzAshborne</a>）にて公式キービジュアルと共に『<em>灰色のオズ</em>』を初公開。暗く歪んだオズへの想いを語る。'
        },
        '2026 • Production & Steam Reveal': { pt: '2026 • Produção & Página na Steam', ja: '2026年 • 本格開発＆Steamページ公開' },
        'Building Munchkin Undercity, Chained Combat & Steam Storefront': { pt: 'Construindo a Subcidade Munchkin, Combate Chained e Loja Steam', ja: 'マンチキン地下都市・チェイン戦闘＆Steamストア開設' },
        'Ashbone Games expands the 6-Facet Ashen Dice, Assembly Kit UI, Ashkin Bestiary, and multi-phase bosses—opening the official <a href="https://store.steampowered.com/app/4375420/" target="_blank" rel="noopener">Steam Wishlist page</a>.': {
            pt: 'A Ashbone Games expande o Dado Cinzento de 6 Facetas, a UI do Kit de Montagem, o Bestiário Ashkin e os chefes de múltiplas fases — abrindo a <a href="https://store.steampowered.com/app/4375420/" target="_blank" rel="noopener">página oficial na Steam</a>.',
            ja: '6ファセットのダイス、アセンブリキットUI、アッシュキン図鑑、多段階ボス戦を拡充し、公式<a href="https://store.steampowered.com/app/4375420/" target="_blank" rel="noopener">Steamウィッシュリストページ</a>を公開。'
        },
        'November 16, 2026': { pt: '16 de Novembro de 2026', ja: '2026年11月16日' },
        'First Closed Playtest Announced': { pt: 'Anúncio do Primeiro Closed Playtest', ja: '第1回クローズドプレイテスト発表' },
        'Answering “DEMO WHEN?”, Ashbone Games opens playtest sign-ups on the official Ozians Discord server with exclusive playtest rewards.': {
            pt: 'Respondendo ao pedido “DEMO QUANDO?”, a Ashbone Games abre as inscrições do playtest no Discord oficial dos Ozians com recompensas exclusivas.',
            ja: '「体験版はいつ？」の声に応え、限定特典付きの第1回クローズドプレイテスト参加募集を公式Discordで開始。'
        },
        'December 7–8, 2026': { pt: '7–8 de Dezembro de 2026', ja: '2026年12月7日〜8日' },
        'The Tornado Arrives — 1,500 Ozians & First Hotfix Live': { pt: 'O Tornado Chegou — 1.500 Ozians & Primeiro Hotfix no Ar', ja: '竜巻到来 — 1,500名満員＆第1回ホットフィックス配信' },
        'One year in the making, the First Closed Playtest (Dec 7–21) launches to overwhelming demand—filling all <strong>1,500 spots</strong> (including +500 expanded seats) and deploying the First Hotfix within 24 hours.': {
            pt: 'Após um ano de produção, o Primeiro Closed Playtest (7–21 dez.) estreia com demanda avassaladora — preenchendo todas as <strong>1.500 vagas</strong> (incluindo +500 extras) e lançando o Primeiro Hotfix em 24 horas.',
            ja: '1年の制作を経て第1回クローズドプレイテスト（12月7日〜21日）が開幕。追加500枠を含む全<strong>1,500枠</strong>が即座に満員となり、24時間以内に第1回ホットフィックスを配信。'
        },

        /* Contact Section */
        'Reach Ashbone Games': { pt: 'Fale com a Ashbone Games', ja: 'Ashbone Gamesへ連絡' },
        'Contact & Official Channels': { pt: 'Contato & Canais Oficiais', ja: 'お問い合わせ＆公式チャンネル' },
        'For publishing, press kits, creator inquiries, collaborations, or community support—connect with us directly.': {
            pt: 'Para publicação, press kits, criadores de conteúdo, colaborações ou suporte à comunidade — fale conosco diretamente.',
            ja: 'パブリッシング、取材・プレスキット、配信者様、コラボレーション、サポートに関するお問い合わせはこちらから。'
        },
        'Verified Links': { pt: 'Links Verificados', ja: '公式リンク' },
        'Official Channels': { pt: 'Canais Oficiais', ja: '公式チャンネル' },
        'We review studio messages carefully and respond within 1–2 business days.': {
            pt: 'Lemos cada mensagem enviada ao estúdio com atenção e respondemos em 1–2 dias úteis.',
            ja: 'いただいたメッセージはすべて確認し、通常1〜2営業日以内にご返信いたします。'
        },
        'Official Studio Email': { pt: 'E-mail Oficial do Estúdio', ja: '公式メールアドレス' },
        'X (Twitter) Devlogs': { pt: 'Devlogs no X (Twitter)', ja: '公式X（開発日誌）' },
        'Steam Store Page': { pt: 'Página na Loja Steam', ja: 'Steamストアページ' },
        'The Ashen OZ on Steam (App #4375420)': { pt: 'The Ashen OZ na Steam (App #4375420)', ja: 'Steam『灰色のオズ』(App #4375420)' },
        'Direct Dispatch': { pt: 'Mensagem Direta', ja: 'ダイレクトメッセージ' },
        'Send a Message': { pt: 'Enviar uma Mensagem', ja: 'メッセージを送る' },
        'Compose your inquiry below—submitting prepares an email directly to <strong>ashbonegames@gmail.com</strong>.': {
            pt: 'Escreva sua mensagem abaixo — ao enviar, prepararemos um e-mail direto para <strong>ashbonegames@gmail.com</strong>.',
            ja: '下記フォームにご記入ください。送信すると <strong>ashbonegames@gmail.com</strong> 宛てのメール作成画面が開きます。'
        },
        'Your Name *': { pt: 'Seu Nome *', ja: 'お名前 *' },
        'Your Email *': { pt: 'Seu E-mail *', ja: 'メールアドレス *' },
        'Category *': { pt: 'Categoria *', ja: 'お問い合わせ種別 *' },
        'Subject *': { pt: 'Assunto *', ja: '件名 *' },
        'Message *': { pt: 'Mensagem *', ja: 'メッセージ *' },
        'Press & Media Inquiry': { pt: 'Imprensa & Mídia', ja: '取材・メディア関連' },
        'Content Creator / Playtest Key': { pt: 'Criador de Conteúdo / Chave de Playtest', ja: '配信者様・プレイテストキー依頼' },
        'Partnership & Publishing': { pt: 'Parceria & Publicação', ja: '提携・パブリッシング' },
        'Playtest Feedback & Bug Report': { pt: 'Feedback do Playtest & Relatório de Bug', ja: 'プレイテスト感想・不具合報告' },
        'General Inquiry': { pt: 'Assunto Geral', ja: '一般的なお問い合わせ' },
        '<i class="fas fa-paper-plane"></i> Send via Email Client': { pt: '<i class="fas fa-paper-plane"></i> Enviar pelo App de E-mail', ja: '<i class="fas fa-paper-plane"></i> メールソフトで送信' },
        '<i class="fas fa-copy"></i> Copy ashbonegames@gmail.com': { pt: '<i class="fas fa-copy"></i> Copiar ashbonegames@gmail.com', ja: '<i class="fas fa-copy"></i> ashbonegames@gmail.com をコピー' },
        'e.g. Dorothy Gale': { pt: 'ex.: Dorothy Gale', ja: '例：ドロシー・ゲイル' },
        'you@domain.com': { pt: 'voce@dominio.com', ja: 'your@email.com' },
        'Brief summary of your message': { pt: 'Resumo breve da sua mensagem', ja: 'ご用件の簡潔なタイトル' },
        'Share your message, proposal, or feedback for Ashbone Games...': {
            pt: 'Compartilhe sua mensagem, proposta ou feedback com a Ashbone Games...',
            ja: 'Ashbone Gamesへのメッセージ、ご提案、フィードバックをご記入ください...'
        },
        '“At the end of this road, we hope to leave behind a world remembered for a long time.”': {
            pt: '“Ao fim desta estrada, esperamos deixar para trás um mundo lembrado por muito tempo.”',
            ja: '「この道の果てに、長く人々の記憶へ残る世界を遺せたらと願っています。」'
        },
        '<i class="fab fa-x-twitter"></i> Follow @OzAshborne': { pt: '<i class="fab fa-x-twitter"></i> Seguir @OzAshborne', ja: '<i class="fab fa-x-twitter"></i> @OzAshborneをフォロー' },
        'Ashbone Games — crafting <em>The Ashen OZ</em> with passion, precision, and gratitude to our global community of Ozians.': {
            pt: 'Ashbone Games — criando <em>The Ashen OZ</em> com paixão, precisão e gratidão à nossa comunidade global de Ozians.',
            ja: 'Ashbone Games — 世界中のオジアンへの感謝と情熱を込めて『<em>灰色のオズ</em>』を制作しています。'
        },

        /* ==================== LIGHTBOX ATTRIBUTES (data-title / data-desc) ==================== */
        '1st Closed Playtest on Discord': { pt: '1º Closed Playtest no Discord', ja: 'Discord 第1回クローズドプレイテスト' },
        'Thank You, Ozians!': { pt: 'Obrigado, Ozians!', ja: 'ありがとう、オジアンの皆さん！' },
        'Official Key Visual — The Ashen OZ': { pt: 'Arte Principal Oficial — The Ashen OZ', ja: '公式キービジュアル — 灰色のオズ' },
        'Munchkin Country — Awakening': { pt: 'Terra Munchkin — Despertar', ja: 'マンチキン領 — 目覚め' },
        'Chain Attack Combo System': { pt: 'Sistema de Combo Chain Attack', ja: 'チェインアタック・コンボシステム' },
        'Dorothy’s Hollow Memories': { pt: 'As Memórias Vazias de Dorothy', ja: 'ドロシーの空洞になった記憶' },
        'Combat Philosophy — Directional 3-Hit Combo': { pt: 'Filosofia de Combate — Combo Direcional de 3 Golpes', ja: '戦闘哲学 — 方向入力3連コンボ' },
        "Act Boss — The Forgotten Chef, 'Yob'": { pt: "Chefe de Ato — O Chef Esquecido, 'Yob'", ja: '幕ボス — 忘れられた料理長「ヨブ」' },
        'Soul Rite — Die of Fate (Revival)': { pt: 'Rito da Alma — Dado do Destino (Reviver)', ja: '魂の儀式 — 運命のダイス（蘇生）' },
        'Prologue: The Ashen Die': { pt: 'Prólogo: O Dado Cinzento', ja: 'プロローグ：灰色のダイス' },
        'Whispersong Grove — † Gale’s Notes †': { pt: 'Bosque do Canto Sussurrado — † Notas de Gale †', ja: '囁き唄の森 — † ゲイルの手記 †' },
        "The Fallen Orphanage & Mysterious Boy 'Tip'": { pt: "O Orfanato Caído & o Garoto Misterioso 'Tip'", ja: '崩れた孤児院と謎の少年「ティップ」' },
        'Vertical Exploration Rooms': { pt: 'Salas de Exploração Verticais', ja: '縦長探索エリア' },
        'Soul Rite — Rite of Choice (Purify vs Absorb)': { pt: 'Rito da Alma — Rito da Escolha (Purificar vs Absorver)', ja: '魂の儀式 — 選択の儀（浄化／吸収）' },
        'Dorothy Ashborne — Official Playable Character Sheet': { pt: 'Dorothy Ashborne — Ficha Oficial de Personagem', ja: 'ドロシー・アッシュボーン — 公式プロフィールシート' },
        'Dorothy Ashborne — Character & Weapon Kit Sheet': { pt: 'Dorothy Ashborne — Folha de Personagem & Armas', ja: 'ドロシー・アッシュボーン — キャラクター＆武器設定画' },
        'Dorothy Ashborne — Combat Animation & Umbrella Transforms': { pt: 'Dorothy Ashborne — Animações de Combate & Transformações', ja: 'ドロシー・アッシュボーン — 戦闘モーション＆傘変形' },
        'Toto — Official Companion & Soul Pact Sheet': { pt: 'Toto — Ficha Oficial de Companheiro & Pacto de Alma', ja: 'トト — 公式仲間＆魂の誓約シート' },
        'Adaptive, Multi-Strategy Combat': { pt: 'Combate Adaptativo Multiestratégia', ja: '適応型マルチストラテジー戦闘' },
        '[X] Directional 3-Hit Combo': { pt: '[X] Combo Direcional de 3 Golpes', ja: '[X] 方向入力3連コンボ' },
        '[Z] Jump & [C] Instant Burst Dash': { pt: '[Z] Pulo & [C] Dash Explosivo', ja: '[Z] ジャンプ＆[C] 瞬間ダッシュ' },
        '[Space] Dreamcatcher Anchor Movement': { pt: '[Space] Movimento por Âncoras Filtro-Sonhos', ja: '[Space] ドリームキャッチャー立体移動' },
        '[Space] Chain Attack — Impale & Stagger': { pt: '[Space] Ataque Chain — Perfurar & Atordoar', ja: '[Space] チェインアタック — 貫通＆怯み' },
        '[LShift] Parry & Guard System': { pt: '[LShift] Sistema de Aparo & Guarda', ja: '[LShift] パリィ＆ガードシステム' },
        '[X] Riposte — Lethal Critical Execution': { pt: '[X] Riposte — Execução Crítica Letal', ja: '[X] リポスト — 致命的クリティカル処刑' },
        '[X] Boss Weak-Point Finish': { pt: '[X] Finalização de Ponto Fraco em Chefes', ja: '[X] ボス弱点フィニッシュ' },
        'The Ashen Dice’s 6 Facets & Dice Kits': { pt: 'As 6 Facetas do Dado Cinzento & Kits de Dados', ja: '灰色のダイスの6ファセット＆ダイスキット' },
        'The Ashen Dice: Phantom — Skill Evolution': { pt: 'Dado Cinzento: Espectro — Evolução de Habilidades', ja: '灰色のダイス：亡霊 — スキル進化' },
        'Assembly Kit — Umbrellas (Sawblade & Bloody Canopy)': { pt: 'Kit de Montagem — Guarda-Chuvas (Serra-Lâmina & Copa Sangrenta)', ja: 'アセンブリ — 傘（鋸刃＆血塗れの傘布）' },
        'Assembly Kit — Shoes (Silver Shoes & Crimson Impact)': { pt: 'Kit de Montagem — Sapatos (Sapatos de Prata & Impacto Carmesim)', ja: 'アセンブリ — 靴（銀の靴＆クリムゾン・インパクト）' },
        'Equip Items — Active & Passive Charms': { pt: 'Itens Equipáveis — Amuletos Ativos & Passivos', ja: '装備アイテム — アクティブ＆パッシブチャーム' },
        'Assembly Kit — Dice (Hell Dice & Red Dice)': { pt: 'Kit de Montagem — Dados (Dado Infernal & Dado Vermelho)', ja: 'アセンブリ — ダイス（ヘルダイス＆レッドダイス）' },
        'The Witch of the East': { pt: 'A Bruxa do Leste', ja: '東の魔女' },
        'The Witch’s Wraith — Official Gale’s Notes Card': { pt: 'O Espectro da Bruxa — Carta Oficial das Notas de Gale', ja: '魔女の亡霊 — 公式ゲイルの手記カード' },
        'Blood Shoes Acquired': { pt: 'Sapatos de Sangue Obtidos', ja: '血染めの靴を獲得' },
        'Scarecrow — Mid-Boss & Soul Pact Companion': { pt: 'Espantalho — Subchefe & Companheiro de Pacto', ja: 'カカシ — 中ボス＆魂の誓約の仲間' },
        'Mid-Boss Room — Scarecrow Phase II': { pt: 'Sala de Subchefe — Espantalho Fase II', ja: '中ボス部屋 — カカシ フェーズII' },
        'Soul Pact EX Skill — Spatial Cleave': { pt: 'Habilidade EX de Pacto — Corte Espacial', ja: '魂の誓約EXスキル — 空間斬り' },
        "The Forgotten Chef — 'Dorothy, the Dish'": { pt: "O Chef Esquecido — 'Dorothy, o Prato'", ja: '忘れられた料理長 — 「料理されるドロシー」' },
        "Forgotten Chef 'Yob' — Phase I Spectral Fish Charge": { pt: "Chef Esquecido 'Yob' — Fase I Investida de Peixe Espectral", ja: '忘れられた料理長「ヨブ」— フェーズI 怨霊食人魚' },
        'Back to the Ashes — Defeat Sequence': { pt: 'De Volta às Cinzas — Sequência de Derrota', ja: 'BACK TO THE ASHES — 敗北演出' },
        'Munchkin Shreddier — † Gale’s Notes †': { pt: 'Munchkin Shreddier — † Notas de Gale †', ja: 'マンチキン・シュレッダー — † ゲイルの手記 †' },
        'Munchkin Gazer — † Gale’s Notes †': { pt: 'Munchkin Gazer — † Notas de Gale †', ja: 'マンチキン・ゲイザー — † ゲイルの手記 †' },
        'Munchkin Assaulter — † Gale’s Notes †': { pt: 'Munchkin Assaulter — † Notas de Gale †', ja: 'マンチキン・アサルター — † ゲイルの手記 †' },
        'Munchkin Watcher — † Gale’s Notes †': { pt: 'Munchkin Watcher — † Notas de Gale †', ja: 'マンチキン・ウォッチャー — † ゲイルの手記 †' },
        'Phantasm Fetus — † Gale’s Notes †': { pt: 'Feto Fantasma — † Notas de Gale †', ja: 'ファンタズム・フィータス — † ゲイルの手記 †' },
        'Gloomwing Moth — † Gale’s Notes †': { pt: 'Mariposa Asa-Sombria — † Notas de Gale †', ja: 'グルームウィング・モス — † ゲイルの手記 †' },
        'Crimson Stalker — † Gale’s Notes †': { pt: 'Espreitador Carmesim — † Notas de Gale †', ja: 'クリムゾン・ストーカー — † ゲイルの手記 †' },
        'Official Ozians Discord Server': { pt: 'Servidor Oficial dos Ozians no Discord', ja: '公式オジアン Discordサーバー' },

        /* Lightbox descriptions */
        'Scan the official QR code or join discord.gg/5bvgyKB48U for playtest keys, devlogs, and community rewards.': {
            pt: 'Escaneie o QR oficial ou entre em discord.gg/5bvgyKB48U para chaves do playtest, devlogs e recompensas.',
            ja: '公式QRコードまたは discord.gg/5bvgyKB48U から参加してキー受け取りや開発日誌・特典をチェック。'
        },
        'Official thank-you illustration by Ashbone Games celebrating our growing community of Ozians.': {
            pt: 'Ilustração oficial de agradecimento da Ashbone Games celebrando nossa comunidade crescente de Ozians.',
            ja: '広がり続けるオジアン・コミュニティへの感謝を込めたAshbone Games公式イラスト。'
        },
        "Hand-drawn key artwork visualizing Dorothy's two worlds—memory and nightmare—compressed into one frame.": {
            pt: 'Ilustração principal desenhada à mão condensando os dois mundos de Dorothy — memória e pesadelo — em um só quadro.',
            ja: '記憶と悪夢というドロシーの二つの世界を一枚に凝縮した手描きキービジュアル。'
        },
        "Dorothy awakens along a fractured Golden Road far from the orphanage, beside the Witch's Umbrella.": {
            pt: 'Dorothy desperta em uma Estrada Dourada rachada, longe do orfanato, ao lado do Guarda-Chuva da Bruxa.',
            ja: '孤児院から遠く離れたひび割れた黄金の道で、魔女の傘の傍らに目覚めるドロシー。'
        },
        'Space (Chain) → X (Horizontal) → X (Diagonal) → X (Overhead Smash) → Link into Ultimate (A), Chain (Space), or Dash Cancel (C).': {
            pt: 'Space (Chain) → X (Horizontal) → X (Diagonal) → X (Golpe Vertical) → Encadeie com Ultimate (A), Chain (Space) ou Cancel de Dash (C).',
            ja: 'Space（チェイン）→ X（横斬り）→ X（斜め斬り）→ X（叩きつけ）→ 奥義（A）・チェイン（Space）・ダッシュ（C）へ派生。'
        },
        'An emotional narrative following abandonment, trauma, and the hidden cost of every Soul Rite choice.': {
            pt: 'Uma narrativa emocional sobre abandono, trauma e o custo oculto de cada escolha no Rito da Alma.',
            ja: '遺棄とトラウマ、そして魂の儀式における選択の代償を描く感情豊かな物語。'
        },
        "One beat too slow, you're devoured. One beat too fast, you tear them apart.": {
            pt: 'Um tempo lento demais, e você é devorado. Um tempo à frente, e você os despedaça.',
            ja: '一拍遅れれば喰われる。一拍先んじれば引き裂ける。'
        },
        'With up to three shifting phases, each battle demands adaptation. Victory requires learning through repeated defeat.': {
            pt: 'Com até três fases mutáveis, cada batalha exige adaptação. A vitória exige aprender com cada derrota.',
            ja: '最大3段階に変化するフェーズへの適応が必須。敗北を重ねて学び抜くことで勝利が拓ける。'
        },
        'The die appears, offering six chances to defy death: choose Soul Stitching to press on, or Soul Retrieval to return to the Orphanage with your fragments.': {
            pt: 'O dado surge com seis chances de desafiar a morte: escolha Costura de Alma para seguir ou Resgate de Alma para voltar ao Orfanato com seus fragmentos.',
            ja: '死に抗う6度の機会：ソウル・スティッチングで続行するか、ソウル・リトリーバルで欠片を持ち帰り孤児院へ戻るかを選択。'
        },
        "Official narrative card introducing Dorothy Ashborne's life in the 1917 Kansas orphanage.": {
            pt: 'Carta narrativa oficial apresentando a vida de Dorothy Ashborne no orfanato do Kansas em 1917.',
            ja: '1917年カンザスの孤児院におけるドロシー・アッシュボーンの日々を描く公式ストーリーカード。'
        },
        'The storm that tore the Kansas orphanage from its roots and cast Dorothy into Ashen OZ.': {
            pt: 'A tempestade que arrancou o orfanato do Kansas pela raiz e lançou Dorothy em The Ashen OZ.',
            ja: 'カンザスの孤児院を根こそぎ巻き上げ、ドロシーを灰色のオズへ落とした大竜巻。'
        },
        'A graveyard of singing trees along the Golden Road leading to Munchkin Village.': {
            pt: 'Um cemitério de árvores cantantes à beira da Estrada Dourada rumo à Vila Munchkin.',
            ja: 'マンチキン村へ続く黄金の道沿いに佇む「歌う樹木の墓場」。'
        },
        'Munchkin Undercity → Winkie Wasteland → Crimson Lake → Emerald City.': {
            pt: 'Subcidade Munchkin → Ermo dos Winkies → Lago Carmesim → Cidade das Esmeraldas.',
            ja: 'マンチキン地下都市 → ウィンキーの荒野 → 深紅の湖 → エメラルドの都。'
        },
        'Arriving at the shattered orphanage, Dorothy meets Tip—a masked stranger who claims to know her from before.': {
            pt: 'Ao chegar ao orfanato destruído, Dorothy encontra Tip — um estranho mascarado que afirma já conhecê-la.',
            ja: '崩れた孤児院へ辿り着いたドロシーは、かつての彼女を知るという仮面の少年ティップに出会う。'
        },
        'Metroidvania-style vertical shafts with rising toxic sludge, healing wells, secret shops, and hidden relics.': {
            pt: 'Poços verticais estilo Metroidvania com lodo tóxico ascendente, fontes de cura, lojas secretas e relíquias.',
            ja: '迫り上がる毒液を避けつつ登る縦長エリア。回復・秘密の店・隠し遺物が存在する。'
        },
        'Strange inhabitants offer story quests, eerie bargains, and high-stakes gambles amid floating wreckage.': {
            pt: 'Habitantes estranhos oferecem missões narrativas, barganhas sombrias e apostas arriscadas entre ruínas flutuantes.',
            ja: '浮かぶ廃墟の住人たちが、物語クエストや不気味な取引、ハイリスクな賭けを持ちかける。'
        },
        'Ashbone Games — The Ashen OZ Team & Contact': {
            pt: 'Ashbone Games — Equipe e Contato de The Ashen OZ',
            ja: 'Ashbone Games — 灰色のオズ 開発チーム＆お問い合わせ'
        },
        '<strong>Berserker</strong>': { pt: '<strong>Berserker</strong>', ja: '<strong>バーサーカー</strong>' },
        '<strong>Soldier</strong>': { pt: '<strong>Soldado</strong>', ja: '<strong>ソルジャー</strong>' },
        '<strong>Scouter</strong>': { pt: '<strong>Batedor</strong>', ja: '<strong>スカウター</strong>' },
        '<strong>Invoker</strong>': { pt: '<strong>Invocador</strong>', ja: '<strong>インヴォーカー</strong>' },
        '<strong>Trapper</strong>': { pt: '<strong>Armadilheiro</strong>', ja: '<strong>トラッパー</strong>' },
        '<strong>Exploder</strong>': { pt: '<strong>Detonador</strong>', ja: '<strong>エクスプローダー</strong>' },
        '<strong>Guardian</strong>': { pt: '<strong>Guardião</strong>', ja: '<strong>ガーディアン</strong>' },
        '<strong>Mid / Final Boss</strong>': { pt: '<strong>Subchefe / Chefe Final</strong>', ja: '<strong>中ボス／最終ボス</strong>' },
        'Void & Memory': { pt: 'Vazio & Memória', ja: '虚無と記憶' },
        'The Four Witches': { pt: 'As Quatro Bruxas', ja: '四人の魔女' },
        'Soul Pact Companions': { pt: 'Companheiros de Pacto', ja: '魂の誓約の仲間たち' },
        'The Memory Loop': { pt: 'O Ciclo da Memória', ja: '記憶のループ' },
        "1917 Kansas orphanage survivor cast into Oz by the Ashen Die. Wields the Witch's Umbrella and Blood Shoes.": {
            pt: 'Sobrevivente de um orfanato no Kansas em 1917, lançada em Oz pelo Dado Cinzento. Empunha o Guarda-Chuva da Bruxa e os Sapatos de Sangue.',
            ja: '1917年カンザスの孤児院から灰色のダイスによってオズへ落ちた少女。魔女の傘と血染めの靴を操る。'
        },
        "Witch's Umbrella modes (Basic, Chained, Parry), four weapon classes, facial expressions, and the 6 Facets of the Ashen Dice.": {
            pt: 'Modos do Guarda-Chuva da Bruxa (Básico, Chained, Aparo), quatro classes de armas, expressões faciais e as 6 Facetas do Dado Cinzento.',
            ja: '魔女の傘の各形態（通常・チェイン・パリィ）、4種の武器クラス、表情集、灰色のダイスの6ファセットを網羅。'
        },
        'Chained Action, 3-Hit Ground Combo (Atk1-3), Up/Down Aerial Slashes, Face Turntable, and Umbrella Blade / Drill transformations.': {
            pt: 'Ação Chained, combo terrestre de 3 golpes (Atk1–3), cortes aéreos para cima/baixo, rotação facial e transformações Lâmina/Broca.',
            ja: 'チェインアクション、地上3連撃（Atk1〜3）、空中上下斬り、顔ターンアラウンド、ブレード／ドリル変形。'
        },
        'From worn-out stuffed toy to living sanctuary in Oz, featuring his locket pendant, emotions, and Spin: ToTornado! Soul Pact action.': {
            pt: 'De pelúcia gasta a santuário vivo em Oz, trazendo seu medalhão, expressões e a ação de Pacto de Alma Giro: ToTornado!',
            ja: '古びたぬいぐるみから命を宿したオズの安らぎ。ロケット、表情、そして魂の誓約技「回転：トトルネード！」を収録。'
        },
        'A core combat system designed to stay thrilling across fast-paced, platform-heavy environments—without ever making Oz forgiving.': {
            pt: 'Um sistema de combate projetado para permanecer empolgante em cenários rápidos e cheios de plataformas — sem jamais tornar Oz fácil.',
            ja: 'ハイスピードで足場の多い環境でも爽快に戦える戦闘基盤——それでいて決して易しくはない。'
        },
        'Horizontal Slash → Diagonal Slash → Overhead Smash, plus Upward (↑+X) and Downward (↓+X) aerial slashes.': {
            pt: 'Corte Horizontal → Corte Diagonal → Golpe Vertical, além de cortes aéreos para Cima (↑+X) e para Baixo (↓+X).',
            ja: '横斬り → 斜め斬り → 叩きつけに加え、上斬り（↑+X）と下斬り（↓+X）の空中斬撃を連携。'
        },
        "Speed Philosophy: 'The instant burst of a dash defines true speed.' 15m/s (~54 km/h) burst mobility.": {
            pt: 'Filosofia de Velocidade: “A explosão instantânea de um dash define a verdadeira velocidade.” Mobilidade de 15 m/s (~54 km/h).',
            ja: 'スピード哲学：「瞬間的なダッシュの爆発力こそが真のスピードを定義する。」秒速15m（時速約54km）の高速機動。'
        },
        'Action Philosophy: The Chained System connects both combat and exploration through glowing Dreamcatcher anchors.': {
            pt: 'Filosofia de Ação: o Sistema Chained conecta combate e exploração através de âncoras Filtro-Sonhos brilhantes.',
            ja: 'アクション哲学：チェインシステムは輝くドリームキャッチャーを通じて戦闘と探索をひとつに繋ぐ。'
        },
        'Uses the same key as Dreamcatcher. Launches a high-speed piercing dash onto red-marked targets to stagger them.': {
            pt: 'Usa a mesma tecla do Filtro-Sonhos. Dispara uma estocada veloz em alvos marcados em vermelho para atordoá-los.',
            ja: 'ドリームキャッチャーと同じキーで発動。赤く標的化された敵へ高速貫通突進して怯ませる。'
        },
        'High-risk, high-reward deflection. Timed perfectly, the umbrella deflects strikes with brief invulnerability and leaves foes Groggy.': {
            pt: 'Deflexão de alto risco e recompensa. No tempo exato, o guarda-chuva deflete golpes com breve invulnerabilidade e deixa inimigos Atordoados (Groggy).',
            ja: 'ハイリスク・ハイリターンの弾き返し。正確なタイミングで弾けば一瞬の無敵を得て敵をグロッキー状態にする。'
        },
        'Close in on a Groggy enemy after a successful parry to trigger a camera-zoom Riposte dealing devastating near-instant-kill damage.': {
            pt: 'Aproxime-se de um inimigo Atordoado após um aparo bem-sucedido para disparar um Riposte com zoom de câmera e dano quase fatal.',
            ja: 'パリィ成功でグロッキーになった敵へ接近すると、カメラズーム付きの即死級リポストが発動。'
        },
        'Chain onto an exposed boss weak point to unleash a devastating aerial finishing strike without consuming the Blood Vial gauge.': {
            pt: 'Use o Chain no ponto fraco exposto de um chefe para desferir uma finalização aérea devastadora sem gastar o Frasco de Sangue.',
            ja: 'ボスの弱点へチェインを決めると、血の瓶ゲージを消費せずに致命的な空中フィニッシュを叩き込める。'
        },
        'When Dorothy falls, the Ashen Die appears with six chances to defy death: Soul Stitching or Soul Retrieval.': {
            pt: 'Quando Dorothy cai, o Dado Cinzento surge com seis chances de desafiar a morte: Costura de Alma ou Resgate de Alma.',
            ja: 'ドロシーが倒れると灰色のダイスが現れ、死に抗う6度の機会（ソウル・スティッチング／リトリーバル）を与える。'
        },
        'Seven Dice Kits (Carnage, Skull, Golden, Ashen, Crimson, Witchcraft, Hollow) powering six distinct combat Facets.': {
            pt: 'Sete Kits de Dados (Carnage, Skull, Golden, Ashen, Crimson, Witchcraft e Hollow) alimentando seis Facetas de combate.',
            ja: '7種のダイスキット（カーネイジ、スカル、ゴールデン、アッシュン、クリムゾン、ウィッチクラフト、ホロウ）と6ファセット。'
        },
        '1. Phantom Ejection (homing wisps on combos), 2. Chained Phantom (spectral rush), 3. Blackshade Trace (shadow predator).': {
            pt: '1. Ejeção Fantasma (chamas teleguiadas nos combos), 2. Fantasma Encadeado (avanço espectral), 3. Rastro Sombra Negra (predador sombrio).',
            ja: '1. ファントム射出（追尾する魂）、2. チェイン・ファントム（亡霊突進）、3. ブラックシェイド残影（影の捕食者）。'
        },
        "Customize Spear, Canopy, and Handle. Bloody Canopy inflicts 80 Bleed DPS for 10s; Gale warns: 'No healing. Just bleeding until death.'": {
            pt: 'Personalize Ponta, Copa e Cabo. A Copa Sangrenta aplica 80 DPS de sangramento por 10s; Gale avisa: “Sem cura. Apenas sangrando até a morte.”',
            ja: '穂先・傘布・柄を換装可能。血塗れの傘布は10秒間80出血DPSを付与。ゲイルの警告：「治癒はない。死ぬまで血を流し続けるのみ。」'
        },
        'Upgrade Shoes and Mobility skills. Silver Shoes damage foes on stomp; Crimson Impact channels blood energy for high-speed knockback dashes.': {
            pt: 'Melhore sapatos e mobilidade. Sapatos de Prata causam dano ao pisar; Impacto Carmesim canaliza sangue em dashes velozes de repulsão.',
            ja: '靴と機動スキルを強化。銀の靴は踏みつけダメージを与え、クリムゾン・インパクトは血の力で敵を吹き飛ばす突進を放つ。'
        },
        "Equip relics from Baum's Oz books like The Love Magnet and Specto Magic to mint emerald currency across Oz.": {
            pt: 'Equipe relíquias dos livros de Oz de Baum, como o Ímã do Amor e a Magia Specto para forjar moedas de esmeralda por toda Oz.',
            ja: '愛の磁石やオズ全域で使える通貨を生み出すスペクト魔法など、ボーム原作由来の魔道具チャームを装備。'
        },
        'Hell Dice boosts Legendary Facet odds; Red Dice increases critical chance by 10% on the selected facet.': {
            pt: 'O Dado Infernal aumenta a chance de Facetas Lendárias; o Dado Vermelho eleva em 10% a chance de crítico na faceta escolhida.',
            ja: 'ヘルダイスはレジェンダリーファセットの出現率を高め、レッドダイスは選択ファセットの会心率を10%上昇させる。'
        },
        'Key Boss illustration: eyes blooming along her clawed hands, walking a trail of crimson in the Blood Shoes.': {
            pt: 'Ilustração principal de chefe: olhos desabrochando nas mãos com garras, deixando um rastro carmesim nos Sapatos de Sangue.',
            ja: '鉤爪の手に無数の瞳が咲き、血染めの靴で鮮血の跡を残す東の魔女の公式ボスアート。'
        },
        'Lys, the Witch of Eastern Murkvale, revived by blind hatred after being crushed beneath the fallen orphanage.': {
            pt: 'Lys, a Bruxa do Leste de Murkvale, revivida por ódio cego após ser esmagada sob o orfanato caído.',
            ja: '墜落した孤児院に押し潰され、盲目の憎悪によって蘇ったマークヴェイル東部の魔女リス。'
        },
        "Obtained upon defeating the Witch's Wraith—unlocking double jump, wall cling, and mid-air dash.": {
            pt: 'Obtidos ao derrotar o Espectro da Bruxa — liberando pulo duplo, agarre em parede e dash aéreo.',
            ja: '魔女の亡霊を倒して獲得。二段ジャンプ・壁掴み・空中ダッシュを解放する移動レリック。'
        },
        "Wields a bloodstained harvester's scythe surrounded by crows. Purify him to unlock his Soul Pact and switchable Scythe weapon.": {
            pt: 'Empunha uma foice ensanguentada cercado de corvos. Purifique-o para liberar seu Pacto de Alma e a Foice jogável.',
            ja: '烏を従え血塗られた大鎌を振るう。浄化することで魂の誓約と切替武器「カカシの大鎌」が解放される。'
        },
        'Phase II introduces collapsing floor hazards and sweeping dark-ink scythe patterns.': {
            pt: 'A Fase II introduz pisos que desabam e amplos padrões de corte com tinta negra.',
            ja: 'フェーズIIでは崩れる床ギミックと広範囲の黒墨大鎌パターンが追加される。'
        },
        'Summon Scarecrow with [A] when the Pact gauge is full to break Super Armor and extend combos.': {
            pt: 'Invoque o Espantalho com [A] quando a barra de Pacto encher para quebrar Super Armadura e estender combos.',
            ja: '誓約ゲージ満タン時に[A]でカカシを召喚し、スーパーアーマーを砕きながらコンボを継続。'
        },
        'Act Boss concept art showing Yob sprinkling green seasoning over a cauldron holding Dorothy.': {
            pt: 'Arte conceitual do Chefe de Ato mostrando Yob salpicando tempero verde sobre o caldeirão onde está Dorothy.',
            ja: 'ドロシーの入った大鍋へ緑の香辛料を振りかける幕ボス「ヨブ」のコンセプトアート。'
        },
        "Yob swings his butcher's cleaver to launch spectral man-eating fish skeletons across the banquet table.": {
            pt: 'Yob brande seu cutelo de açougueiro para lançar esqueletos espectrais de peixes devoradores pela mesa de banquete.',
            ja: 'ヨブが巨大な包丁を振るい、宴の卓上へ怨霊化した食人魚の骸骨を突進させる。'
        },
        'Falling in the Boss Room shatters Dorothy back into ashes—triggering the Die of Fate revival rite.': {
            pt: 'Cair na Sala de Chefe estilhaça Dorothy de volta em cinzas — ativando o rito de ressurreição do Dado do Destino.',
            ja: 'ボス部屋で敗北するとドロシーは灰へと砕け散り、運命のダイスの蘇生儀式が発動する。'
        },
        'Former Murkvale soldiers whose fractured memories leave them slashing endlessly in sorrow and confusion.': {
            pt: 'Antigos soldados de Murkvale cujas memórias estilhaçadas os fazem golpear sem fim em tristeza e confusão.',
            ja: '記憶を砕かれ、悲しみと困惑の中で果てなく刃を振り続けるマークヴェイルの元兵士。'
        },
        'A twisted ranged watcher whose vanished memories collapsed into a single pale, glowing eye.': {
            pt: 'Um observador distorcido de longo alcance cujas memórias apagadas colapsaram em um único olho pálido brilhante.',
            ja: '失われた記憶がひとつの淡く光る瞳へ潰れた、異形の遠距離監視者。'
        },
        'Once devoted village shields, now hulking Super Armor chargers driven by twisted loyalty.': {
            pt: 'Outrora escudos devotados da vila, agora gigantes de investida com Super Armadura movidos por lealdade distorcida.',
            ja: 'かつて村を守った献身的な衛兵。今は歪んだ忠誠心とスーパーアーマーで突進する巨漢。'
        },
        'Hollow-faced sentinels consumed by an obsession with watching every movement in Munchkin Country.': {
            pt: 'Sentinelas de rosto oco consumidos pela obsessão de vigiar cada movimento na Terra Munchkin.',
            ja: 'マンチキン領のあらゆる動きを監視し続ける執着に呑まれた、虚ろな顔の番人。'
        },
        'An unfinished emotion born from fractured memories that feeds on the fear and loss of others.': {
            pt: 'Uma emoção inacabada nascida de memórias quebradas que se alimenta do medo e da perda alheios.',
            ja: '砕けた記憶から生まれた未完の感情。他者の恐怖と喪失を糧とする。'
        },
        'Scatters shimmering euphoric dust that traps minds inside false visions of their happiest memories.': {
            pt: 'Espalha pó eufórico cintilante que aprisiona mentes em visões falsas de suas memórias mais felizes.',
            ja: '幸福な記憶を模倣した輝く鱗粉を撒き散らし、心を偽りの夢へ閉じ込める。'
        },
        'Born beneath the Blood Lake from congealed blood and unbled emotions. When its eye opens, blood has already been spilled.': {
            pt: 'Nascido sob o Lago de Sangue a partir de sangue coagulado e emoções represadas. Quando seu olho se abre, o sangue já foi derramado.',
            ja: '血の湖の底で凝固した血と感情から生まれた怪物。その目が開いたとき、すでに血は流されている。'
        },
        "Ashbone Games' thank-you illustration to the community celebrating our first 1,500 closed playtesters.": {
            pt: 'Ilustração de agradecimento da Ashbone Games à comunidade celebrando nossos primeiros 1.500 playtesters.',
            ja: '初のクローズドプレイテスト1,500名参加を祝う、Ashbone Gamesからの感謝イラスト。'
        },
        'Scan the QR code or visit discord.gg/5bvgyKB48U for community events, bug reports, and playtest access.': {
            pt: 'Escaneie o código QR ou acesse discord.gg/5bvgyKB48U para eventos da comunidade, relatórios de bugs e acesso ao playtest.',
            ja: 'QRコードまたは discord.gg/5bvgyKB48U から参加し、コミュニティイベントや不具合報告・プレイテスト案内をチェック。'
        },
        'Your post-boss decisions branch Dorothy\'s journey into Normal, True, and Corrupted Endings.': {
            pt: 'Suas decisões após os chefes ramificam a jornada de Dorothy nos finais Normal, Verdadeiro e Corrompido.',
            ja: 'ボス撃破後の選択により、ノーマル・トゥルー・堕落の3つの結末へ分岐する。'
        }
    };

    /* Normalized lookup map */
    const DICT = new Map();
    Object.keys(RAW_DICT).forEach((k) => {
        DICT.set(norm(k), RAW_DICT[k]);
    });

    /* Gallery & Form UI Helpers */
    const GALLERY_CAT_I18N = {
        all: {
            en: { label: 'All Sections' },
            pt: { label: 'Todas as Seções' },
            ja: { label: 'すべて表示' }
        },
        oficial: {
            pt: { label: 'Arte Principal & História', desc: 'Pôsteres oficiais, cartas narrativas, banners do Playtest no Discord e emblemas do estúdio.' },
            ja: { label: 'キーアート＆物語', desc: '公式ポスター、物語カード、Discordプレイテスト告知、スタジオロゴ。' }
        },
        dorothy: {
            pt: { label: 'Dorothy & Toto', desc: 'Dossiê oficial da protagonista, folhas de animação, transformações do guarda-chuva e ficha do Toto.' },
            ja: { label: 'ドロシー＆トト', desc: '主人公プロフィール、アニメーション設定画、傘変形、トトの魂の誓約シート。' }
        },
        bosses: {
            pt: { label: 'Chefes', desc: 'Retratos oficiais e Notas de Gale da Bruxa do Leste, Espectro de Lys, Espantalho e Chef Esquecido.' },
            ja: { label: 'ボス', desc: '東の魔女、魔女の亡霊リス、カカシ、忘れられた料理長ヨブの公式アート＆手記。' }
        },
        monstros: {
            pt: { label: 'Monstros (Bestiário)', desc: 'Sete entradas oficiais das † Notas de Gale † documentando os habitantes corrompidos de Murkvale e do Lago de Sangue.' },
            ja: { label: 'モンスター図鑑', desc: 'マークヴェイルと血の湖に棲む7体のアッシュキンを記録した『† ゲイルの手記 †』。' }
        },
        cenas: {
            pt: { label: 'Mundo & Cenários', desc: 'Mapa dos 4 Atos, despertar na Terra Munchkin, Tip no Orfanato, a baleia pálida colossal e salas de eventos.' },
            ja: { label: '世界観＆シーン', desc: '全4幕マップ、マンチキン領の目覚め、ティップ、巨大な白い鯨、イベント部屋。' }
        },
        jogabilidade: {
            pt: { label: 'Gameplay & Combate', desc: 'Combos Chain Attack, Filtro-Sonhos, dash de 15 m/s, Aparo & Riposte, Finalizações e Dado do Destino.' },
            ja: { label: '戦闘＆ゲームプレイ', desc: 'チェインコンボ、ドリームキャッチャー、秒速15mダッシュ、パリィ＆リポスト、運命のダイス。' }
        },
        variedades: {
            pt: { label: 'Dados, Kit & Finais', desc: 'As 6 Facetas do Dado Cinzento, evolução Espectro, telas do Kit de Montagem e o Rito Purificar vs. Absorver.' },
            ja: { label: 'ダイス・UI・結末', desc: '灰色のダイスの6ファセット、亡霊スキル、アセンブリUI、浄化／吸収の選択。' }
        },
        spoilers: {
            pt: { label: 'Spoilers & Extras', desc: 'Momentos da história in-game, chefe tutorial, obtenção dos Sapatos de Sangue, Fase II do Espantalho e fases de Yob.' },
            ja: { label: 'ネタバレ＆エクストラ', desc: '物語の名場面、チュートリアルボス、血染めの靴獲得、カカシ第2形態、ヨブ戦の記録。' }
        }
    };

    const GALLERY_UI = {
        en: {
            showing: (v, t) => `Showing ${v} of ${t} artworks`,
            works: (n) => `${n} Works`,
            spoilerTitle: 'Story & Boss Spoilers Archive',
            spoilerDesc: 'Contains in-game story reveals, mid-boss phases, and Act Boss encounters.',
            reveal: 'Reveal All Spoilers',
            conceal: 'Conceal Spoilers',
            peek: 'Peek Spoiler',
            inspect: 'Inspect',
            emptyTitle: 'No Matching Pages in the Grimoire',
            emptyDesc: 'Try clearing your search term or selecting “All Sections”.',
            copied: 'Copied <strong>ashbonegames@gmail.com</strong> to clipboard.',
            emailFallback: 'Official studio email: <strong>ashbonegames@gmail.com</strong>',
            draftReady: 'Your email draft to <strong>ashbonegames@gmail.com</strong> is ready in your mail app. Thank you for reaching out!',
            langLabel: 'Language'
        },
        pt: {
            showing: (v, t) => `Exibindo ${v} de ${t} obras`,
            works: (n) => `${n} Obras`,
            spoilerTitle: 'Arquivo de Spoilers de História e Chefes',
            spoilerDesc: 'Contém revelações da história in-game, fases de subchefes e confrontos contra Chefes de Ato.',
            reveal: 'Revelar Todos os Spoilers',
            conceal: 'Ocultar Spoilers',
            peek: 'Espiar Spoiler',
            inspect: 'Ampliar',
            emptyTitle: 'Nenhuma Página Encontrada no Grimório',
            emptyDesc: 'Tente limpar a busca ou selecionar “Todas as Seções”.',
            copied: '<strong>ashbonegames@gmail.com</strong> copiado para a área de transferência.',
            emailFallback: 'E-mail oficial do estúdio: <strong>ashbonegames@gmail.com</strong>',
            draftReady: 'Seu rascunho de e-mail para <strong>ashbonegames@gmail.com</strong> foi aberto no seu cliente de e-mail. Obrigado pelo contato!',
            langLabel: 'Idioma'
        },
        ja: {
            showing: (v, t) => `全${t}作品中 ${v}件を表示`,
            works: (n) => `${n}作品`,
            spoilerTitle: '物語＆ボス戦ネタバレ・アーカイブ',
            spoilerDesc: 'ゲーム本編の物語展開、中ボス第2形態、幕ボス戦のスクリーンショットを含みます。',
            reveal: 'すべてのネタバレを表示',
            conceal: 'ネタバレを隠す',
            peek: 'ネタバレを見る',
            inspect: '拡大する',
            emptyTitle: '該当するページが見つかりません',
            emptyDesc: '検索ワードを消去するか「すべて表示」を選択してください。',
            copied: '<strong>ashbonegames@gmail.com</strong> をクリップボードにコピーしました。',
            emailFallback: '公式メールアドレス：<strong>ashbonegames@gmail.com</strong>',
            draftReady: '<strong>ashbonegames@gmail.com</strong> 宛てのメール作成画面を開きました。お問い合わせありがとうございます！',
            langLabel: '言語'
        }
    };

    const TAG_MAP = {
        'Key Visual': { pt: 'Arte Principal', ja: 'キービジュアル' },
        'Official': { pt: 'Oficial', ja: '公式' },
        'Lore': { pt: 'Lore', ja: '物語' },
        'Text Card': { pt: 'Carta de Texto', ja: 'テキストカード' },
        'Prologue': { pt: 'Prólogo', ja: 'プロローグ' },
        'Banner': { pt: 'Banner', ja: 'バナー' },
        'Branding': { pt: 'Identidade', ja: 'ブランディング' },
        'Community': { pt: 'Comunidade', ja: 'コミュニティ' },
        'Playtest': { pt: 'Playtest', ja: 'プレイテスト' },
        'Chibi': { pt: 'Chibi', ja: 'ちびキャラ' },
        'Logo': { pt: 'Logo', ja: 'ロゴ' },
        'Studio': { pt: 'Estúdio', ja: 'スタジオ' },
        'Protagonist': { pt: 'Protagonista', ja: '主人公' },
        'Profile': { pt: 'Perfil', ja: 'プロフィール' },
        'Companion': { pt: 'Companheiro', ja: '仲間' },
        'Soul Pact': { pt: 'Pacto de Alma', ja: '魂の誓約' },
        'Concept Sheet': { pt: 'Folha Conceitual', ja: '設定画' },
        'Weapons': { pt: 'Armas', ja: '武器' },
        'Animation': { pt: 'Animação', ja: 'モーション' },
        'Transforms': { pt: 'Transformações', ja: '変形' },
        'Avatar': { pt: 'Avatar', ja: 'アイコン' },
        'Icon': { pt: 'Ícone', ja: 'アイコン' },
        'Boss Art': { pt: 'Arte de Chefe', ja: 'ボス画' },
        'Witch': { pt: 'Bruxa', ja: '魔女' },
        'Tutorial Boss': { pt: 'Chefe Tutorial', ja: 'チュートリアルボス' },
        'Gale’s Notes': { pt: 'Notas de Gale', ja: 'ゲイルの手記' },
        'Mid-Boss': { pt: 'Subchefe', ja: '中ボス' },
        'Act Boss': { pt: 'Chefe de Ato', ja: '幕ボス' },
        'Bestiary': { pt: 'Bestiário', ja: '図鑑' },
        'Melee': { pt: 'Corpo a Corpo', ja: '近接' },
        'Ranged': { pt: 'Distância', ja: '遠距離' },
        'Charger': { pt: 'Investida', ja: '突進' },
        'Sentinel': { pt: 'Sentinela', ja: '監視' },
        'Phantasm': { pt: 'Espectro', ja: '亡霊' },
        'Aerial': { pt: 'Aéreo', ja: '飛行' },
        'Blood Lake': { pt: 'Lago de Sangue', ja: '血の湖' },
        'World Map': { pt: 'Mapa-Múndi', ja: 'ワールドマップ' },
        '4 Acts': { pt: '4 Atos', ja: '全4幕' },
        'Act I': { pt: 'Ato I', ja: '第1幕' },
        'Scene': { pt: 'Cena', ja: 'シーン' },
        'Orphanage': { pt: 'Orfanato', ja: '孤児院' },
        'Exploration': { pt: 'Exploração', ja: '探索' },
        'Atmosphere': { pt: 'Atmosfera', ja: '雰囲気' },
        'Landmark': { pt: 'Marco Visual', ja: '名所' },
        'Event Room': { pt: 'Sala de Evento', ja: 'イベント部屋' },
        'Story': { pt: 'História', ja: '物語' },
        'Combat Flow': { pt: 'Fluxo de Combate', ja: '戦闘フロー' },
        'Core': { pt: 'Base', ja: 'コア' },
        'Controls': { pt: 'Controles', ja: '操作' },
        'Combo': { pt: 'Combo', ja: 'コンボ' },
        'Mobility': { pt: 'Mobilidade', ja: '機動' },
        'Dash': { pt: 'Dash', ja: 'ダッシュ' },
        'Chained System': { pt: 'Sistema Chained', ja: 'チェインシステム' },
        'Traversal': { pt: 'Travessia', ja: '移動' },
        'Chain Attack': { pt: 'Ataque Chain', ja: 'チェイン攻撃' },
        'Stagger': { pt: 'Atordoamento', ja: '怯み' },
        'Combo Tree': { pt: 'Árvore de Combo', ja: 'コンボ派生' },
        'Cancel': { pt: 'Cancelamento', ja: 'キャンセル' },
        'Parry': { pt: 'Aparo', ja: 'パリィ' },
        'Defense': { pt: 'Defesa', ja: '防御' },
        'Riposte': { pt: 'Riposte', ja: 'リポスト' },
        'Critical': { pt: 'Crítico', ja: '会心' },
        'Boss Fight': { pt: 'Luta de Chefe', ja: 'ボス戦' },
        'Finisher': { pt: 'Finalização', ja: 'フィニッシュ' },
        'Roguelite Loop': { pt: 'Ciclo Roguelite', ja: 'ループ構造' },
        'Revival': { pt: 'Reviver', ja: '蘇生' },
        'Ashen Dice': { pt: 'Dado Cinzento', ja: '灰色のダイス' },
        '6 Facets': { pt: '6 Facetas', ja: '6ファセット' },
        'Facet V': { pt: 'Faceta V', ja: 'ファセットV' },
        'Skills': { pt: 'Habilidades', ja: 'スキル' },
        'Endings': { pt: 'Finais', ja: '結末' },
        'Choices': { pt: 'Escolhas', ja: '選択' },
        'Assembly Kit': { pt: 'Kit de Montagem', ja: 'アセンブリ' },
        'Charms': { pt: 'Amuletos', ja: 'チャーム' },
        'Dice Kit': { pt: 'Kit de Dados', ja: 'ダイスキット' },
        'Story Moment': { pt: 'Momento da História', ja: '物語の一幕' },
        'Awakening': { pt: 'Despertar', ja: '覚醒' },
        'Lore Card': { pt: 'Carta de Lore', ja: 'ロアカード' },
        'Grove': { pt: 'Bosque', ja: '森' },
        'Encounter': { pt: 'Confronto', ja: '対峙' },
        'Relic Drop': { pt: 'Relíquia', ja: 'レリック' },
        'Environment': { pt: 'Cenário', ja: '背景' },
        'Concept': { pt: 'Conceito', ja: 'コンセプト' },
        'Battle Room': { pt: 'Sala de Batalha', ja: '戦闘部屋' },
        'Gameplay': { pt: 'Gameplay', ja: 'ゲームプレイ' },
        'EX Skill': { pt: 'Habilidade EX', ja: 'EXスキル' },
        'Scarecrow': { pt: 'Espantalho', ja: 'カカシ' },
        'Phase II': { pt: 'Fase II', ja: 'フェーズII' },
        'Phase I': { pt: 'Fase I', ja: 'フェーズI' },
        'Attack Pattern': { pt: 'Padrão de Ataque', ja: '攻撃パターン' },
        'Defeat': { pt: 'Derrota', ja: '敗北' },
        'Loop': { pt: 'Ciclo', ja: 'ループ' }
    };

    /* Gallery 60-item translation overrides by asset src */
    const GALLERY_ASSET_I18N = {
        'assets/images/galery/blackground%20oficial.png': {
            pt: { title: 'Arte Principal Oficial — “O Oz que você conhecia se foi.”', desc: 'Pôster promocional capturando Dorothy sob as raízes retorcidas e a chuva negra de The Ashen OZ.' },
            ja: { title: '公式キービジュアル — 「あなたが知っていたオズは、もうない。」', desc: '捻じれた根と黒い雨の下に佇むドロシーを描いた公式メインポスター。' }
        },
        'assets/images/galery/historia.png': {
            pt: { title: 'Carta de História — “Por que todos me abandonaram?”', desc: 'Ficha oficial revelando as memórias vazias e o isolamento de Dorothy no orfanato do Kansas.' },
            ja: { title: 'ストーリーカード — 「どうして……みんな私を置いていったの……？」', desc: 'カンザスの孤児院での孤独と空洞になった記憶を綴る公式ロアカード。' }
        },
        'assets/images/galery/prologo.png': {
            pt: { title: 'Prólogo: O Dado Cinzento', desc: 'A descoberta no sótão que libertou o furacão e arrancou o orfanato pela raiz rumo a Oz.' },
            ja: { title: 'プロローグ：灰色のダイス', desc: '屋根裏での出会いが大竜巻を呼び、孤児院ごとドロシーをオズへ放り出す。' }
        },
        'assets/images/galery/footee.png': {
            pt: { title: 'Banner Panorâmico — The Ashen OZ', desc: 'Arte panorâmica oficial com Dorothy, o Dado Cinzento flutuante e o emblema da Ashbone Games.' },
            ja: { title: 'パノラマバナー — 灰色のオズ', desc: 'ドロシーと浮かぶ灰色のダイス、Ashbone Gamesロゴを配した公式ワイドバナー。' }
        },
        'assets/images/galery/disc.avif': {
            pt: { title: '1º Closed Playtest no Discord', desc: 'Convite oficial do Discord com código QR de acesso para discord.gg/5bvgyKB48U.' },
            ja: { title: 'Discord 第1回クローズドプレイテスト', desc: 'discord.gg/5bvgyKB48U へのQRコード付き公式プレイテスト招待バナー。' }
        },
        'assets/images/galery/agradecimento.png': {
            pt: { title: 'Obrigado, Ozians!', desc: 'Ilustração chibi comemorativa agradecendo aos 1.500 Ozians do Primeiro Closed Playtest.' },
            ja: { title: 'ありがとう、オジアンの皆さん！', desc: '第1回クローズドプレイテスト参加者1,500名への感謝を込めた公式ちびイラスト。' }
        },
        'assets/images/galery/logo.webp': {
            pt: { title: 'Ashbone Games — Logo Oficial do Estúdio', desc: 'Assinatura visual oficial do estúdio Ashbone Games.' },
            ja: { title: 'Ashbone Games — 公式スタジオロゴ', desc: 'Ashbone Games の公式ワードマーク。' }
        },
        'assets/images/galery/dorothy/sobre.jfif': {
            pt: { title: 'Dorothy Ashborne — Ficha de Personagem Jogável', desc: 'Perfil oficial: 14 anos (regredida para ~7), orfanato no Kansas em 1917, ama Toto e fitas vermelhas, carrega o Dado Cinzento.' },
            ja: { title: 'ドロシー・アッシュボーン — 公式キャラクターシート', desc: '推定14歳（オズでは約7歳へ退行）、1917年カンザスの孤児院出身。トトと赤いリボンを大切にする。' }
        },
        'assets/images/galery/dorothy/companheiro.jfif': {
            pt: { title: 'Toto — Ficha de Companheiro & Pacto de Alma', desc: 'O único santuário de Dorothy — de pelúcia gasta a companheiro vivo com a ação Giro: ToTornado!' },
            ja: { title: 'トト — 仲間＆魂の誓約シート', desc: '古びたぬいぐるみから命を宿したドロシー唯一の安らぎ。魂の誓約技「トトルネード！」を放つ。' }
        },
        'assets/images/galery/dorothy/animacione%201.png': {
            pt: { title: 'Dorothy — Modos do Guarda-Chuva & 4 Classes de Armas', desc: 'Folha de produção cobrindo os estados Básico, Chained e Aparo Giratório, expressões e as 6 Facetas.' },
            ja: { title: 'ドロシー — 傘形態＆4種の武器クラス', desc: '通常・チェイン・回転パリィの傘仕様、表情集、6ファセットをまとめた設定画。' }
        },
        'assets/images/galery/dorothy/animaciones%202.jfif': {
            pt: { title: 'Dorothy — Movimentos de Combate & Transformações', desc: 'Detalhamento de Chained Action, Atk1–3, Ataques Aéreos, rotação de rosto, Lâmina e Broca do Guarda-Chuva.' },
            ja: { title: 'ドロシー — 戦闘モーション＆傘変形', desc: 'チェイン突進、地上3連撃、空中上下攻撃、顔ターンアラウンド、ブレード／ドリル変形を解説。' }
        },
        'assets/images/galery/dorothy/icon.png': {
            pt: { title: 'Dorothy Ashborne — Ícone Oficial', desc: 'Avatar oficial de Dorothy com suas presilhas vermelhas em X.' },
            ja: { title: 'ドロシー・アッシュボーン — 公式アイコン', desc: '赤いX字ヘアピンが印象的なドロシーの公式クローズアップアイコン。' }
        },
        'assets/images/galery/bosses/boss%201.jfif': {
            pt: { title: 'A Bruxa do Leste', desc: 'Ilustração macabra de chefe: olhos abertos em suas mãos e passos deixando rastro de sangue nos Sapatos Carmesins.' },
            ja: { title: '東の魔女', desc: '両手に瞳を宿し、血染めのヒールで鮮血の跡を残す東の魔女の公式ボスアート。' }
        },
        'assets/images/galery/bosses/quem%20sera.png': {
            pt: { title: 'O Espectro da Bruxa (Lys) — † Notas de Gale †', desc: '“…Ousa roubar… minha visão…?” — Lys de Murkvale, esmagada sob o orfanato e revivida por ódio cego.' },
            ja: { title: '魔女の亡霊（リス）— † ゲイルの手記 †', desc: '「……私の視界を……奪う気か……？」— 孤児院に押し潰され盲目の怨霊と化した東部の魔女。' }
        },
        'assets/images/galery/bosses/boss%202.jfif': {
            pt: { title: 'Espantalho — Subchefe & Companheiro', desc: 'Ceifador cercado de corvos empunhando uma foice ensanguentada. Purificá-lo libera seu Pacto de Alma e sua Foice.' },
            ja: { title: 'カカシ — 中ボス＆仲間', desc: '烏を従え血塗られた大鎌を振るう番人。浄化することで魂の誓約と大鎌が解放される。' }
        },
        'assets/images/galery/bosses/boss%203.jfif': {
            pt: { title: 'Chef Esquecido — “Dorothy, o Prato”', desc: 'Yob, o chefe grotesco do Ato I temperando Dorothy dentro de seu caldeirão de ferro.' },
            ja: { title: '忘れられた料理長 — 「料理されるドロシー」', desc: '鉄の大鍋に入ったドロシーへ緑の香辛料を振りかける第1幕ボス「ヨブ」のコンセプトアート。' }
        },
        'assets/images/galery/monstros/1.jfif': {
            pt: { title: 'Munchkin Shreddier — “…Quem deu a ordem…?”', desc: 'Soldados quebrados de Murkvale golpeando sem parar com lâminas estilhaçadas em tristeza e confusão.' },
            ja: { title: 'マンチキン・シュレッダー — 「……誰が命令を下したんだ……？」', desc: '記憶を砕かれ、戸惑いと悲しみの中で欠けた刃を振り続けるマークヴェイルの元兵士。' }
        },
        'assets/images/galery/monstros/2.png': {
            pt: { title: 'Munchkin Gazer — “…Resta apenas uma luz desvanecendo…”', desc: 'Observador distorcido cujas memórias apagadas colapsaram em um único ponto pálido de luz.' },
            ja: { title: 'マンチキン・ゲイザー — 「……消えゆく光だけが残る……」', desc: '奪われた記憶がひとつの淡い光点へ潰れ、名も忘れた誰かを探し続ける監視者。' }
        },
        'assets/images/galery/monstros/3.jfif': {
            pt: { title: 'Munchkin Assaulter — “…Eu deveria proteger…”', desc: 'Antigos guardiões da vila reduzidos a brutos de investida movidos por lealdade distorcida.' },
            ja: { title: 'マンチキン・アサルター — 「……私は、守るはずだったのに……」', desc: '歪んだ忠誠心だけを胸に、見知らぬ者へ突進するかつての村の守護者。' }
        },
        'assets/images/galery/monstros/4.jfif': {
            pt: { title: 'Munchkin Watcher — “Enxergar não tem.. sentido..”', desc: 'Sentinelas de olhos vazios à espreita nas trevas, primeiros a detectar cada movimento em Munchkin.' },
            ja: { title: 'マンチキン・ウォッチャー — 「見ることに……意味などない……」', desc: '闇に潜み、マンチキン領のあらゆる動きを真っ先に察知する虚ろな番人。' }
        },
        'assets/images/galery/monstros/5.jfif': {
            pt: { title: 'Feto Fantasma — “…k…ke…wi…ah…oo…”', desc: 'Emoções não nascidas vagando como espectros malformados que se alimentam do medo e tremem diante de Dorothy.' },
            ja: { title: 'ファンタズム・フィータス — 「……キ……ケ……ウィ……ア……オ……」', desc: '生まれることのなかった感情が形を成した灰色の亡霊。恐怖を喰らい、ドロシーの前で震える。' }
        },
        'assets/images/galery/monstros/6.png': {
            pt: { title: 'Mariposa Asa-Sombria — “A doçura… é veneno.”', desc: 'Mariposa gigante que espalha pó eufórico aprisionando mentes em sonhos falsos de suas memórias mais felizes.' },
            ja: { title: 'グルームウィング・モス — 「甘さは……毒だ。」', desc: '幸福な記憶の幻を見せる燐粉を撒き散らし、旅人を目覚めぬ夢へ誘う巨大な蛾。' }
        },
        'assets/images/galery/monstros/7.png': {
            pt: { title: 'Espreitador Carmesim — “…O sangue… quente chama…”', desc: 'Predador nascido sob o Lago de Sangue. Quando seu olho costurado se abre, o sangue já foi derramado.' },
            ja: { title: 'クリムゾン・ストーカー — 「……温かい……血が呼んでいる……」', desc: '血の湖の底から生まれた捕食者。縫い目が開いた瞬間には、すでに血が流されている。' }
        },
        'assets/images/galery/cenas/mapa.png': {
            pt: { title: 'Estrutura em Atos: 4 Atos no Total', desc: 'Subcidade Munchkin → Ermo dos Winkies → Lago Carmesim → Cidade das Esmeraldas. Cada reino espelha o coração de Dorothy.' },
            ja: { title: '全4幕構成 (ACT Structure)', desc: 'マンチキン地下都市 → ウィンキーの荒野 → 深紅の湖 → エメラルドの都。各領域はドロシーの心を映す。' }
        },
        'assets/images/galery/cenas/1.png': {
            pt: { title: 'Terra Munchkin — Despertar', desc: 'Dorothy desperta longe do orfanato ao longo da Estrada Dourada partida, ao lado do Guarda-Chuva da Bruxa.' },
            ja: { title: 'マンチキン領 — 目覚め', desc: '孤児院から離れた黄金の道で、魔女の傘の傍らに目覚めるドロシー。' }
        },
        'assets/images/galery/cenas/2.png': {
            pt: { title: 'O Orfanato Caído & o Garoto Misterioso “Tip”', desc: 'Ao chegar ao orfanato destruído, Dorothy encontra Tip — um garoto mascarado que conhece seu passado.' },
            ja: { title: '崩れた孤児院と謎の少年「ティップ」', desc: '廃墟となった孤児院で、ドロシーの過去を知るという仮面の少年ティップに出会う。' }
        },
        'assets/images/galery/cenas/3.png': {
            pt: { title: 'Sala de Exploração Vertical', desc: 'Poços verticais estilo Metroidvania com resíduos tóxicos subindo, cura, lojas secretas e relíquias.' },
            ja: { title: '縦長探索部屋', desc: '迫り上がる毒液を回避しながら秘密の店や回復泉を探すメトロイドヴァニア風エリア。' }
        },
        'assets/images/galery/cenas/4.png': {
            pt: { title: 'A Colossal Baleia Pálida de Múltiplos Olhos', desc: 'Uma baleia branca monumental que desliza silenciosa por trás das pontes góticas da Subcidade Munchkin.' },
            ja: { title: '無数の瞳を持つ超巨大な白鯨', desc: 'マンチキン地下都市のゴシック橋梁の奥を静かに横切る幻想的な巨大白鯨。' }
        },
        'assets/images/galery/cenas/5.png': {
            pt: { title: 'Sala Fixa de Evento Narrativo', desc: 'Casas arruinadas flutuantes e habitantes sinistros oferecendo missões secundárias, buffs e apostas.' },
            ja: { title: '固定イベント部屋', desc: '宙に浮かぶ廃屋と不気味な住人が、物語クエストや強化・賭けの選択肢を提示する。' }
        },
        'assets/images/galery/jogabilidade/combo.png': {
            pt: { title: 'Fluxo de Combate Adaptativo Multiestratégia', desc: 'Sequência contínua em solo e ar: Atacar → Esquivar → Atacar → Finalizar → Movimento Vertical → Atacar.' },
            ja: { title: '適応型マルチストラテジー戦闘フロー', desc: '攻撃 → 回避 → 攻撃 → フィニッシュ → 縦移動 → 攻撃を途切れなく繋ぐアクション設計。' }
        },
        'assets/images/galery/jogabilidade/7.png': {
            pt: { title: 'Filosofia de Combate — Combo Direcional de 3 Golpes', desc: '“Um tempo lento demais, e você é devorado. Um tempo à frente, e você os despedaça.” Inclui cortes aéreos.' },
            ja: { title: '戦闘哲学 — 方向入力3連コンボ', desc: '「一拍遅れれば喰われる。一拍先んじれば引き裂ける。」空中上下斬撃を含む基本連撃。' }
        },
        'assets/images/galery/jogabilidade/8.png': {
            pt: { title: 'Filosofia de Velocidade — Pulo & Dash de 15 m/s', desc: '“A explosão instantânea de um dash define a verdadeira velocidade.” Pulo variável e esquiva a 54 km/h.' },
            ja: { title: 'スピード哲学 — ジャンプ＆秒速15mダッシュ', desc: '「瞬間的なダッシュの爆発力こそが真のスピードを定義する。」時速約54kmの回避機動。' }
        },
        'assets/images/galery/jogabilidade/9.png': {
            pt: { title: 'Filosofia de Ação — Âncoras Filtro-Sonhos', desc: 'Prenda a corrente do guarda-chuva nos Filtro-Sonhos brilhantes para unir combate e travessia sem cortes.' },
            ja: { title: 'アクション哲学 — ドリームキャッチャー', desc: '輝くアンカーへ傘の鎖を撃ち込み、戦闘と探索をひとつに繋ぐチェインシステム。' }
        },
        'assets/images/galery/jogabilidade/15.png': {
            pt: { title: 'Ataque Chain — Perfurar & Atordoar', desc: 'Avanço veloz em alvos destacados em vermelho para perfurar e atordoar — cuidado com contra-ataques de Super Armadura.' },
            ja: { title: 'チェインアタック — 貫通＆怯み', desc: '赤い標的へ高速突進して敵を怯ませる。スーパーアーマー持ちの反撃には注意。' }
        },
        'assets/images/galery/jogabilidade/16.png': {
            pt: { title: 'Sistema de Combo Chain Attack', desc: 'Space (Chain) → X → X → X → Encadeie em Ultimate (A), Chain (Space) ou Cancel de Dash (C).' },
            ja: { title: 'チェインアタック・コンボ体系', desc: 'Space（チェイン）→ X → X → X → 奥義（A）・再チェイン（Space）・ダッシュキャンセル（C）へ派生。' }
        },
        'assets/images/galery/jogabilidade/17.png': {
            pt: { title: 'Sistema de Aparo & Guarda [LShift]', desc: 'Deflexão de alto risco e recompensa: acerte o timing exato para invulnerabilidade breve e deixar o inimigo Groggy.' },
            ja: { title: 'パリィ＆ガードシステム [LShift]', desc: 'ハイリスク・ハイリターンの弾き返し。成功すれば一瞬の無敵と共に敵をグロッキー状態にする。' }
        },
        'assets/images/galery/jogabilidade/18.png': {
            pt: { title: 'Execução Riposte [X]', desc: 'Aplique um Riposte crítico cinematográfico com zoom de câmera em inimigos Groggy para dano quase fatal.' },
            ja: { title: 'リポスト処刑 [X]', desc: 'グロッキー状態の敵に接近して放つ、カメラズーム付きの即死級クリティカル反撃。' }
        },
        'assets/images/galery/jogabilidade/27.png': {
            pt: { title: 'Sala de Chefe — Finalização de Ponto Fraco [X]', desc: 'Mergulhe no ponto fraco exposto do chefe após um Chain sem gastar o medidor do Frasco de Sangue.' },
            ja: { title: 'ボス部屋 — 弱点フィニッシュ [X]', desc: '弱点へのチェイン成功後、血の瓶ゲージを消費せずに繰り出す必殺の追撃。' }
        },
        'assets/images/galery/jogabilidade/56.png': {
            pt: { title: 'Rito da Alma — Dado do Destino (Reviver)', desc: 'Seis chances contra a morte: escolha Costura de Alma para continuar ou Resgate de Alma para voltar ao Orfanato.' },
            ja: { title: '魂の儀式 — 運命のダイス（蘇生）', desc: '死に抗う6度の機会：続行する「ソウル・スティッチング」か、孤児院へ戻る「ソウル・リトリーバル」を選択。' }
        },
        'assets/images/galery/variedades/faces.jfif': {
            pt: { title: 'As 6 Facetas do Dado Cinzento & 7 Kits de Dados', desc: 'Furacão, Fogo Cinzento, Véu Gélido, Nulo, Espectro e Trovão — alimentados por 7 Kits de Dados únicos.' },
            ja: { title: '灰色のダイスの6ファセット＆7種のダイスキット', desc: 'ハリケーン、灰炎、氷霧、虚無、亡霊、雷鳴の6属性と7種類のダイス本体。' }
        },
        'assets/images/galery/variedades/phantom.png': {
            pt: { title: 'Dado Cinzento: Evolução Espectro (Phantom)', desc: 'Progressão visual de habilidades: Ejeção Fantasma, Fantasma Encadeado e Rastro Sombra Negra.' },
            ja: { title: '灰色のダイス：亡霊スキル進化', desc: 'ファントム射出、チェイン・ファントム、ブラックシェイド残影の3段階ビジュアル解説。' }
        },
        'assets/images/galery/variedades/escolhas%20.png': {
            pt: { title: 'Rito da Alma — Rito da Escolha (Caminhos de Final)', desc: 'Purifique ou Absorva chefes caídos para conduzir Dorothy aos finais Normal, Verdadeiro ou Corrompido.' },
            ja: { title: '魂の儀式 — 選択の儀（エンディング分岐）', desc: '倒したボスを「浄化」するか「吸収」するかで、ノーマル・トゥルー・堕落の3結末へ分岐。' }
        },
        'assets/images/galery/variedades/1.jfif': {
            pt: { title: 'Kit de Montagem — Guarda-Chuvas (Serra-Lâmina & Copa Sangrenta)', desc: 'Troque Ponta, Copa e Cabo com efeitos amaldiçoados registrados nas Notas de Gale.' },
            ja: { title: 'アセンブリ — 傘（鋸刃＆血塗れの傘布）', desc: '穂先・傘布・柄を組み替え、ゲイルの手記に記された呪いの効果を引き出す。' }
        },
        'assets/images/galery/variedades/2.jfif': {
            pt: { title: 'Kit de Montagem — Sapatos (Sapatos de Prata & Impacto Carmesim)', desc: 'Aprimore calçados e técnicas de mobilidade infundidas com o sangue da Bruxa.' },
            ja: { title: 'アセンブリ — 靴（銀の靴＆クリムゾン・インパクト）', desc: '魔女の血の力を宿した靴パーツと機動スキルを強化するUI画面。' }
        },
        'assets/images/galery/variedades/3.jfif': {
            pt: { title: 'Itens Equipáveis — Amuletos (Ímã do Amor & Magia Specto)', desc: 'Amuletos Ativos e Passivos inspirados na mitologia de Oz de L. Frank Baum.' },
            ja: { title: '装備アイテム — チャーム（愛の磁石＆スペクト魔法）', desc: 'ボーム原作の魔道具に着想を得たアクティブ＆パッシブチャーム装備画面。' }
        },
        'assets/images/galery/variedades/4.jfif': {
            pt: { title: 'Kit de Montagem — Dados (Dado Infernal & Dado Vermelho)', desc: 'Ajuste probabilidades de raridade Lendária e chance de crítico nas seis Facetas antes de cada partida.' },
            ja: { title: 'アセンブリ — ダイス（ヘルダイス＆レッドダイス）', desc: 'レジェンダリー出現率や会心率を高めるダイス本体の換装メニュー。' }
        },
        'assets/images/galery/spoilers%20extras/4.png': {
            pt: { title: 'Descobrindo o Guarda-Chuva da Bruxa do Leste', desc: '“…Meu corpo parece menor… E este guarda-chuva… o que é isso?” Dorothy encontra sua primeira arma.' },
            ja: { title: '東の魔女の傘との出会い', desc: '「……身体が小さくなってる……それにこの傘は……何？」ドロシーが最初の武器を手にする場面。' }
        },
        'assets/images/galery/spoilers%20extras/5.png': {
            pt: { title: 'A Névoa Verde-Escura Desperta', desc: 'No instante em que ela ergue o guarda-chuva, uma névoa esmeralda fria envolve Dorothy.' },
            ja: { title: '冷たい深緑の霧が目を覚ます', desc: '傘を握った瞬間、冷たく深い翠の霧がドロシーの身体へ絡みつく。' }
        },
        'assets/images/galery/spoilers%20extras/6.png': {
            pt: { title: 'Bosque do Canto Sussurrado — † Notas de Gale †', desc: 'Um cemitério de árvores cantantes à beira da Estrada Dourada onde o luto criou raízes.' },
            ja: { title: '囁き唄の森 — † ゲイルの手記 †', desc: '黄金の道沿いに広がる、悲嘆が樹皮に根付いた「歌う樹木の墓場」。' }
        },
        'assets/images/galery/spoilers%20extras/10.png': {
            pt: { title: 'O Orfanato Caído Esmaga Lys', desc: 'Lançado dos céus sobre Oz, o orfanato confronta Lys, a Bruxa do Leste.' },
            ja: { title: '墜落した孤児院がリスを押し潰す', desc: '空からオズへ落ちた孤児院が、東の魔女リスへと激突した瞬間。' }
        },
        'assets/images/galery/spoilers%20extras/11.png': {
            pt: { title: 'Chefe Tutorial — O Espectro da Bruxa', desc: '“Ser esmagada como uma formiga sob meus pés… por uma garotinha tola como você…!”' },
            ja: { title: 'チュートリアルボス — 魔女の亡霊', desc: '「貴様のような愚かな小娘に……虫けらのように押し潰されるとは……！」' }
        },
        'assets/images/galery/spoilers%20extras/50.png': {
            pt: { title: 'Sapatos de Sangue Obtidos', desc: 'Derrotar o Espectro da Bruxa concede os Sapatos de Sangue — aprimoráveis com pulo duplo, agarre em parede e dash aéreo.' },
            ja: { title: '血染めの靴を獲得', desc: '魔女の亡霊を倒して得る移動レリック。二段ジャンプ・壁掴み・空中ダッシュへ強化可能。' }
        },
        'assets/images/galery/spoilers%20extras/14.png': {
            pt: { title: 'Subcidade Munchkin — Ponto de Chegada', desc: 'Ampla vista vertical gótica mostrando Dorothy descendo às torres iluminadas da Subcidade.' },
            ja: { title: 'マンチキン地下都市 — 到達地点', desc: 'ランタンの灯る巨大な地下尖塔へと降り立つドロシーの壮大な背景コンセプト。' }
        },
        'assets/images/galery/spoilers%20extras/19.png': {
            pt: { title: 'Sala de Batalha — Arquétipos Inimigos Variados', desc: 'Inimigos à distância, aéreos, corpo a corpo e de investida coordenados em arenas aleatórias.' },
            ja: { title: '戦闘部屋 — 多彩な敵タイプの連携', desc: '遠距離・飛行・近接・突進型のアッシュキンがランダム生成アリーナで連携する。' }
        },
        'assets/images/galery/spoilers%20extras/22.png': {
            pt: { title: 'Pacto de Alma Selado com o Espantalho “Woo”', desc: 'Após a purificação, Dorothy sela um Pacto de Alma com o Espantalho, liberando sua Foice no Orfanato.' },
            ja: { title: 'カカシ「ウー」との魂の誓約', desc: '浄化後に魂の誓約を結び、孤児院でカカシの大鎌へ武器変更が可能になる。' }
        },
        'assets/images/galery/spoilers%20extras/23.png': {
            pt: { title: 'Habilidade EX do Espantalho — Corte Espacial', desc: 'Pressione [A] com a barra cheia para invocar o Espantalho em um golpe EX que quebra Super Armadura.' },
            ja: { title: 'カカシ魂の誓約EX — 空間斬り', desc: '誓約ゲージ満タン時に[A]で召喚。スーパーアーマーすら粉砕する強力なEX斬撃。' }
        },
        'assets/images/galery/spoilers%20extras/54.png': {
            pt: { title: 'Sala de Subchefe — Espantalho Fase II', desc: 'A Fase II intensifica o combate com pisos quebrados e amplos cortes de tinta negra.' },
            ja: { title: '中ボス部屋 — カカシ フェーズII', desc: '崩落する床ギミックと広範囲の黒墨大鎌パターンが加わる第2形態。' }
        },
        'assets/images/galery/spoilers%20extras/24.png': {
            pt: { title: 'Sala de Chefe de Ato — O Chef Esquecido, “Yob”', desc: '“Carne macia, ossos para o caldo! Hora de despertar o apetite!” Três fases mutáveis.' },
            ja: { title: '幕ボス部屋 — 忘れられた料理長「ヨブ」', desc: '「柔らかな肉、出汁にする骨！さあ、食欲を呼び覚ませ！」3段階フェーズの死闘。' }
        },
        'assets/images/galery/spoilers%20extras/25.png': {
            pt: { title: 'Yob Fase I — Peixe Devorador Espectral', desc: 'Yob corta o chão do banquete para lançar esqueletos espectrais de peixes devoradores pela sala.' },
            ja: { title: 'ヨブ フェーズI — 怨霊食人魚', desc: '包丁の一撃で怨霊化した食人魚の骸骨を前方へ突進させる攻撃パターン。' }
        },
        'assets/images/galery/spoilers%20extras/26.png': {
            pt: { title: 'BACK TO THE ASHES — Derrota para o Chefe', desc: 'Cair diante do Chef Esquecido reduz Dorothy de volta às cinzas antes da intervenção do Dado do Destino.' },
            ja: { title: 'BACK TO THE ASHES — ボス戦敗北', desc: 'ヨブに敗れたドロシーが灰へと散り、運命のダイスが発動する直前の演出。' }
        }
    };

    function normAssetKey(src) {
        if (!src) return '';
        return src
            .replace(/^assets\/images\/(?:galery|web)\//i, '')
            .replace(/\.[a-z0-9]+$/i, '')
            .toLowerCase();
    }

    const GALLERY_ASSET_BY_KEY = new Map();
    Object.keys(GALLERY_ASSET_I18N).forEach((k) => {
        GALLERY_ASSET_BY_KEY.set(normAssetKey(k), GALLERY_ASSET_I18N[k]);
    });

    function ensureJapaneseFont() {
        if (document.getElementById('notoSerifJpFont')) return;
        const link = document.createElement('link');
        link.id = 'notoSerifJpFont';
        link.rel = 'stylesheet';
        link.href = 'https://fonts.googleapis.com/css2?family=Noto+Serif+JP:wght@400;600;700&display=swap';
        document.head.appendChild(link);
    }

    const TARGET_SELECTOR = 'h1, h2, h3, h4, p, li, th, td, blockquote, label, option, a, button, span, div, strong';
    const BLOCK_CHILD_RE = /<(div|section|article|table|ul|ol|p|h[1-4]|li|blockquote|form|video|img|input|select|textarea)\b/i;

    let currentLang = 'en';
    let originalTitle = '';

    function getInitialLang() {
        try {
            const params = new URLSearchParams(window.location.search);
            const q = (params.get('lang') || '').toLowerCase();
            if (SUPPORTED.includes(q)) return q;
            const saved = (localStorage.getItem(STORAGE_KEY) || '').toLowerCase();
            if (SUPPORTED.includes(saved)) return saved;
        } catch (_) {}
        return 'en';
    }

    function snapshotOriginals() {
        if (!originalTitle) originalTitle = document.title;

        document.querySelectorAll(TARGET_SELECTOR).forEach((el) => {
            if (el.closest('script, style, .lang-switcher, #galleryMount, #ashenLightbox')) return;
            /* Never mark a child if an ancestor is already the translation owner */
            if (el.parentElement && el.parentElement.closest('[data-i18n-key]')) return;
            const html = el.innerHTML;
            if (BLOCK_CHILD_RE.test(html)) return;
            const key = norm(html);
            if (DICT.has(key) && !el.hasAttribute('data-orig-html')) {
                el.setAttribute('data-orig-html', html);
                el.setAttribute('data-i18n-key', key);
            }
        });

        /* Clean up any nested markers just in case */
        document.querySelectorAll('[data-i18n-key]').forEach((el) => {
            if (el.parentElement && el.parentElement.closest('[data-i18n-key]')) {
                el.removeAttribute('data-i18n-key');
                el.removeAttribute('data-orig-html');
            }
        });

        document.querySelectorAll('[placeholder]').forEach((el) => {
            if (!el.hasAttribute('data-orig-placeholder')) {
                el.setAttribute('data-orig-placeholder', el.getAttribute('placeholder'));
            }
        });

        document.querySelectorAll('[data-title], [data-desc]').forEach((el) => {
            if (el.hasAttribute('data-title') && !el.hasAttribute('data-orig-title')) {
                el.setAttribute('data-orig-title', el.getAttribute('data-title'));
            }
            if (el.hasAttribute('data-desc') && !el.hasAttribute('data-orig-desc')) {
                el.setAttribute('data-orig-desc', el.getAttribute('data-desc'));
            }
        });
    }

    function injectSwitchers() {
        const buildSwitcher = () => {
            const wrap = document.createElement('div');
            wrap.className = 'lang-switcher';
            wrap.setAttribute('role', 'group');
            wrap.setAttribute('aria-label', 'Language Selector');
            wrap.innerHTML = `
                <button type="button" class="lang-btn" data-set-lang="en">ENG</button>
                <button type="button" class="lang-btn" data-set-lang="pt">BR</button>
                <button type="button" class="lang-btn" data-set-lang="ja">JPN</button>
            `;
            wrap.querySelectorAll('[data-set-lang]').forEach((btn) => {
                btn.addEventListener('click', () => setLanguage(btn.getAttribute('data-set-lang')));
            });
            return wrap;
        };

        const navActions = document.querySelector('.nav-actions');
        if (navActions && !navActions.querySelector('.lang-switcher')) {
            const toggle = navActions.querySelector('#navToggle');
            const sw = buildSwitcher();
            if (toggle) {
                navActions.insertBefore(sw, toggle);
            } else {
                navActions.appendChild(sw);
            }
        }
    }

    function applyLanguage(lang) {
        currentLang = SUPPORTED.includes(lang) ? lang : 'en';

        document.documentElement.lang = currentLang === 'pt' ? 'pt-BR' : currentLang;
        if (currentLang === 'ja') ensureJapaneseFont();

        /* Title */
        const titleEntry = DICT.get(norm(originalTitle));
        document.title = (currentLang !== 'en' && titleEntry && titleEntry[currentLang])
            ? titleEntry[currentLang]
            : originalTitle;

        /* Inner HTML translations */
        document.querySelectorAll('[data-i18n-key]').forEach((el) => {
            const key = el.getAttribute('data-i18n-key');
            const entry = DICT.get(key);
            if (currentLang === 'en' || !entry || !entry[currentLang]) {
                el.innerHTML = el.getAttribute('data-orig-html');
            } else {
                el.innerHTML = entry[currentLang];
            }
        });

        /* Placeholders */
        document.querySelectorAll('[data-orig-placeholder]').forEach((el) => {
            const orig = el.getAttribute('data-orig-placeholder');
            const entry = DICT.get(norm(orig));
            el.setAttribute(
                'placeholder',
                (currentLang !== 'en' && entry && entry[currentLang]) ? entry[currentLang] : orig
            );
        });

        /* Lightbox data-title & data-desc */
        document.querySelectorAll('[data-orig-title]').forEach((el) => {
            const orig = el.getAttribute('data-orig-title');
            const entry = DICT.get(norm(orig));
            el.setAttribute(
                'data-title',
                (currentLang !== 'en' && entry && entry[currentLang]) ? entry[currentLang] : orig
            );
        });
        document.querySelectorAll('[data-orig-desc]').forEach((el) => {
            const orig = el.getAttribute('data-orig-desc');
            const entry = DICT.get(norm(orig));
            el.setAttribute(
                'data-desc',
                (currentLang !== 'en' && entry && entry[currentLang]) ? entry[currentLang] : orig
            );
        });

        /* Update active switcher states & mobile label */
        document.querySelectorAll('[data-set-lang]').forEach((btn) => {
            const isActive = btn.getAttribute('data-set-lang') === currentLang;
            btn.classList.toggle('active', isActive);
            btn.setAttribute('aria-pressed', String(isActive));
        });
        const mobLbl = document.querySelector('.mobile-lang-label');
        if (mobLbl) {
            mobLbl.textContent = (GALLERY_UI[currentLang] || GALLERY_UI.en).langLabel;
        }

        window.dispatchEvent(new CustomEvent('ashen:langchange', { detail: { lang: currentLang } }));
    }

    function setLanguage(lang) {
        if (!SUPPORTED.includes(lang)) return;
        try {
            localStorage.setItem(STORAGE_KEY, lang);
        } catch (_) {}
        applyLanguage(lang);
    }

    /* Public API for galery.html & team-contact.html */
    window.AshenI18n = {
        getLang: () => currentLang,
        setLang: setLanguage,
        ui: () => GALLERY_UI[currentLang] || GALLERY_UI.en,
        translateCat(cat) {
            if (currentLang === 'en') return cat;
            const ov = GALLERY_CAT_I18N[cat.id] && GALLERY_CAT_I18N[cat.id][currentLang];
            if (!ov) return cat;
            return Object.assign({}, cat, ov);
        },
        translateAsset(item) {
            if (currentLang === 'en') return item;
            const entry = GALLERY_ASSET_I18N[item.src] || GALLERY_ASSET_BY_KEY.get(normAssetKey(item.src));
            const ov = entry && entry[currentLang];
            const tags = (item.tags || []).map((t) => (TAG_MAP[t] && TAG_MAP[t][currentLang]) || t);
            return Object.assign({}, item, ov || {}, { tags });
        },
        allLabel() {
            return GALLERY_CAT_I18N.all[currentLang].label;
        }
    };

    function initI18n() {
        injectSwitchers();
        snapshotOriginals();
        applyLanguage(getInitialLang());
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initI18n);
    } else {
        initI18n();
    }
})();
