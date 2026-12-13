(function () {
            'use strict';

            const CATEGORIES = [
                {
                    id: 'oficial',
                    label: 'Key Art & Story',
                    icon: 'fa-crown',
                    desc: 'Official posters, narrative story cards, Discord Playtest banners, and studio emblems.'
                },
                {
                    id: 'dorothy',
                    label: 'Dorothy & Toto',
                    icon: 'fa-umbrella',
                    desc: 'Playable protagonist dossier, animation turnarounds, umbrella transformations, and Toto’s Soul Pact sheet.'
                },
                {
                    id: 'bosses',
                    label: 'Bosses',
                    icon: 'fa-skull',
                    desc: 'Key boss portraits and Gale’s Notes for the Witch of the East, Lys’s Wraith, Scarecrow, and the Forgotten Chef.'
                },
                {
                    id: 'monstros',
                    label: 'Monsters (Bestiary)',
                    icon: 'fa-ghost',
                    desc: 'Seven official † Gale’s Notes † entries documenting the diseased inhabitants of Murkvale and the Blood Lake.'
                },
                {
                    id: 'cenas',
                    label: 'World & Scenes',
                    icon: 'fa-map',
                    desc: 'The 4-Act realm map, Munchkin Country awakening, Tip at the Orphanage, the colossal pale whale, and event rooms.'
                },
                {
                    id: 'jogabilidade',
                    label: 'Gameplay & Combat',
                    icon: 'fa-khanda',
                    desc: 'Chain Attack combos, Dreamcatcher anchors, 15m/s dash philosophy, Parry & Riposte, Boss Finishers, and Die of Fate.'
                },
                {
                    id: 'variedades',
                    label: 'Dice, Kit & Endings',
                    icon: 'fa-dice-d6',
                    desc: 'The 6 Facets of the Ashen Dice, Phantom evolution, Assembly Kit UI screens, and the Purify vs. Absorb Soul Rite.'
                },
                {
                    id: 'screenshots',
                    label: 'Official Screenshots',
                    icon: 'fa-camera',
                    desc: 'In-game screenshots from the official Press Kit covering bosses, NPCs, combat arenas, and environments.'
                },
                {
                    id: 'spoilers',
                    label: 'Spoilers & Extras',
                    icon: 'fa-eye-slash',
                    isSpoiler: true,
                    desc: 'In-game story moments, tutorial boss reveal, Bloody Shoes acquisition, Scarecrow Phase II, and Yoop’s boss room phases.'
                }
            ];

            const ASSETS = [
                // === OFICIAL ===
                {
                    cat: 'oficial',
                    title: 'Official Key Visual — “The Oz you knew is gone.”',
                    src: 'assets/images/web/blackground%20oficial.webp',
                    desc: 'Main promotional poster capturing Dorothy beneath the twisted roots and black rain of Ashen OZ.',
                    tags: ['Key Visual', 'Official']
                },
                {
                    cat: 'oficial',
                    title: 'Story Card — “Why did everyone leave me?”',
                    src: 'assets/images/web/historia.webp',
                    desc: 'Official lore sheet revealing Dorothy’s hollow memories and isolation inside the Kansas orphanage.',
                    tags: ['Lore', 'Text Card'],
                    contain: true
                },
                {
                    cat: 'oficial',
                    title: 'Prologue: The Ashen Die',
                    src: 'assets/images/web/prologo.webp',
                    desc: 'The attic discovery that unleashed the hurricane and tore the orphanage from its roots into Oz.',
                    tags: ['Prologue', 'Text Card']
                },
                {
                    cat: 'oficial',
                    title: 'Panoramic Banner — The Ashen OZ',
                    src: 'assets/images/web/footee.webp',
                    desc: 'Wide header/footer artwork featuring Dorothy, the floating Ashen Die, and the official Ashbone Games emblem.',
                    tags: ['Banner', 'Branding'],
                    contain: true
                },
                {
                    cat: 'oficial',
                    title: '1st Closed Playtest on Discord',
                    src: 'assets/images/galery/disc.avif',
                    desc: 'Official Discord playtest invitation card featuring QR access to discord.gg/5bvgyKB48U.',
                    tags: ['Community', 'Playtest'],
                    contain: true
                },
                {
                    cat: 'oficial',
                    title: 'Thank You, Ozians!',
                    src: 'assets/images/web/agradecimento.webp',
                    desc: 'Celebratory chibi artwork thanking the 1,500 Ozians who joined the First Closed Playtest.',
                    tags: ['Community', 'Chibi'],
                    contain: true
                },
                {
                    cat: 'oficial',
                    title: 'Ashbone Games — Official Studio Logo',
                    src: 'assets/images/web/logo.webp',
                    desc: 'Official studio wordmark of Ashbone Games.',
                    tags: ['Logo', 'Studio'],
                    contain: true
                },
                {
                    cat: 'oficial',
                    title: 'The Ashen OZ — Official Game Logo (BI)',
                    src: 'assets/images/web/presskit/logo-game-ivory.png',
                    desc: 'Official ivory brand identity logo from the Press Kit.',
                    tags: ['Logo', 'Press Kit'],
                    contain: true
                },
                {
                    cat: 'oficial',
                    title: 'Ashbone Games — Official Studio Emblem (CI)',
                    src: 'assets/images/web/presskit/logo-studio-white.png',
                    desc: 'Official white corporate identity mark of Ashbone Games.',
                    tags: ['Logo', 'Press Kit'],
                    contain: true
                },
                {
                    cat: 'oficial',
                    title: 'Press Kit Key Art — Main Poster',
                    src: 'assets/images/web/presskit/keyart-main.jpg',
                    desc: 'Official Press Kit key art contrasting Dorothy’s emerald umbrella against gray OZ.',
                    tags: ['Key Visual', 'Press Kit']
                },
                {
                    cat: 'oficial',
                    title: 'Steam Header Capsule',
                    src: 'assets/images/web/presskit/capsule-header.jpg',
                    desc: 'Official 920×430 horizontal storefront banner.',
                    tags: ['Key Visual', 'Press Kit']
                },
                {
                    cat: 'oficial',
                    title: 'Steam Vertical Capsule',
                    src: 'assets/images/web/presskit/capsule-vertical.jpg',
                    desc: 'Official vertical storefront poster of Dorothy under the umbrella.',
                    tags: ['Key Visual', 'Press Kit'],
                    contain: true
                },
                {
                    cat: 'oficial',
                    title: 'Main Cast Lineup — Ozians',
                    src: 'assets/images/web/presskit/cast-lineup.jpg',
                    desc: 'Group portrait featuring Dorothy, Toto, Scarecrow, Jack Pumpkinhead, China Maiden, and companions.',
                    tags: ['Cast', 'Press Kit']
                },

                // === DOROTHY ===
                {
                    cat: 'dorothy',
                    title: 'Dorothy — “Anywhere is fine. Just not Kansas.”',
                    src: 'assets/images/web/presskit/dorothy-lore.jpg',
                    desc: 'Official Press Kit character card introducing Dorothy’s search for an exit and a place to belong.',
                    tags: ['Protagonist', 'Press Kit']
                },
                {
                    cat: 'dorothy',
                    title: 'Toto — “Even in darkness, you’re never alone.”',
                    src: 'assets/images/web/presskit/toto-lore.jpg',
                    desc: 'Official Press Kit lore card for Dorothy’s faithful black dog with a silver name tag.',
                    tags: ['Companion', 'Press Kit']
                },
                {
                    cat: 'dorothy',
                    title: 'Dorothy Ashborne — Playable Character Sheet',
                    src: 'assets/images/web/dorothy/sobre.webp',
                    desc: 'Official profile: Age 14 (regressed to ~7), 1917 Kansas orphanage, likes Toto & red ribbons, carries the Ashen Die.',
                    tags: ['Protagonist', 'Profile'],
                    contain: true
                },
                {
                    cat: 'dorothy',
                    title: 'Toto — Companion & Soul Pact Sheet',
                    src: 'assets/images/web/dorothy/companheiro.webp',
                    desc: 'Dorothy’s only sanctuary—from worn stuffed puppy to living companion wielding Spin: ToTornado!',
                    tags: ['Companion', 'Soul Pact'],
                    contain: true
                },
                {
                    cat: 'dorothy',
                    title: 'Dorothy — Umbrella Modes & 4 Weapon Classes',
                    src: 'assets/images/web/dorothy/animacione%201.webp',
                    desc: 'Production sheet covering Basic, Chained, and Rolling Parry umbrella states plus expressions and the 6 Facets.',
                    tags: ['Concept Sheet', 'Weapons'],
                    contain: true
                },
                {
                    cat: 'dorothy',
                    title: 'Dorothy — Combat Motion & Umbrella Transforms',
                    src: 'assets/images/web/dorothy/animaciones%202.webp',
                    desc: 'Detailed breakdown of Chained Action, Atk1–3, Up/Under Attacks, Face Turntable, Umbrella Blade, and Umbrella Drill.',
                    tags: ['Animation', 'Transforms'],
                    contain: true
                },
                {
                    cat: 'dorothy',
                    title: 'Dorothy Ashborne — Official Icon',
                    src: 'assets/images/web/dorothy/icon.webp',
                    desc: 'Close-up game avatar of Dorothy with her twin crimson hair clips.',
                    tags: ['Avatar', 'Icon'],
                    contain: true
                },

                // === BOSSES ===
                {
                    cat: 'bosses',
                    title: 'The Witch of the East',
                    src: 'assets/images/web/bosses/boss%201.webp',
                    desc: 'Macabre boss illustration: eyes embedded across her pale hands, striding through crimson blood in her cursed heels.',
                    tags: ['Boss Art', 'Witch'],
                    contain: true
                },
                {
                    cat: 'bosses',
                    title: 'The Witch’s Wraith (Lys) — † Gale’s Notes †',
                    src: 'assets/images/web/bosses/quem%20sera.webp',
                    desc: '“...Dare you steal... my sight...?” — Lys of eastern Murkvale, crushed beneath the orphanage and revived by blind hatred.',
                    tags: ['Tutorial Boss', 'Gale’s Notes'],
                    contain: true
                },
                {
                    cat: 'bosses',
                    title: 'Scarecrow — Mid-Boss & Companion',
                    src: 'assets/images/web/bosses/boss%202.webp',
                    desc: 'Harvester of crows wielding a bloodstained scythe. Purifying him unlocks his Soul Pact and playable Scythe.',
                    tags: ['Mid-Boss', 'Soul Pact'],
                    contain: true
                },
                {
                    cat: 'bosses',
                    title: 'Forgotten Chef — “Dorothy, the Dish”',
                    src: 'assets/images/web/bosses/boss%203.webp',
                    desc: 'Yoop, the grotesque Act I boss sprinkling green seasoning over Dorothy inside his iron cauldron.',
                    tags: ['Act Boss', 'Yoop'],
                    contain: true
                },
                {
                    cat: 'bosses',
                    title: 'Forgotten Chef Yoop — Character Sheet',
                    src: 'assets/images/web/presskit/boss-yoop.jpg',
                    desc: 'Official Press Kit illustration of Yoop wielding his cleaver in chef attire.',
                    tags: ['Act Boss', 'Yoop'],
                    contain: true
                },
                {
                    cat: 'bosses',
                    title: 'The Witch of the East — Animation & Skill Sheet',
                    src: 'assets/images/web/presskit/eastern-witch-sheet.jpg',
                    desc: 'Official combat poses including Flying Claw and Hand Vomit attack patterns.',
                    tags: ['Boss Art', 'Witch'],
                    contain: true
                },
                {
                    cat: 'bosses',
                    title: 'Glinda (Fake Glinda) — Intro Reveal',
                    src: 'assets/images/web/presskit/boss-fake-glinda.jpg',
                    desc: 'Gilded golden-haloed boss concept unveiled in the official Press Kit.',
                    tags: ['Boss Art', 'Press Kit'],
                    contain: true
                },
                {
                    cat: 'bosses',
                    title: 'Glinda’s Handmaidens — Concept Art',
                    src: 'assets/images/web/presskit/glinda-handmaidens.jpg',
                    desc: 'Hooded attendants serving Glinda’s gilded court.',
                    tags: ['Boss Art', 'Press Kit'],
                    contain: true
                },

                // === MONSTROS ===
                {
                    cat: 'monstros',
                    title: 'Munchkin Shreddier — “...Who gave the order...?”',
                    src: 'assets/images/web/monstros/1.webp',
                    desc: 'Broken Murkvale soldiers swinging jagged shard-blades in endless sorrow and confusion.',
                    tags: ['Bestiary', 'Melee'],
                    contain: true
                },
                {
                    cat: 'monstros',
                    title: 'Munchkin Gazer — “...Only fading light remains...”',
                    src: 'assets/images/web/monstros/2.webp',
                    desc: 'Twisted watcher whose erased memories collapsed into a single pale point of glowing light.',
                    tags: ['Bestiary', 'Ranged'],
                    contain: true
                },
                {
                    cat: 'monstros',
                    title: 'Munchkin Assaulter — “...I was supposed to protect...”',
                    src: 'assets/images/web/monstros/3.webp',
                    desc: 'Former village guardians reduced to charging brutes driven by hollow, twisted loyalty.',
                    tags: ['Bestiary', 'Charger'],
                    contain: true
                },
                {
                    cat: 'monstros',
                    title: 'Munchkin Watcher — “Seeing is.. meaningless..”',
                    src: 'assets/images/web/monstros/4.webp',
                    desc: 'Hollow-eyed sentinels lurking in darkness, first to detect any movement in Munchkin Country.',
                    tags: ['Bestiary', 'Sentinel'],
                    contain: true
                },
                {
                    cat: 'monstros',
                    title: 'Phantasm Fetus — “...k...ke...wi...ah...oo...”',
                    src: 'assets/images/web/monstros/5.webp',
                    desc: 'Unborn emotions drifting as malformed ashen phantasms that feed on fear and tremble before Dorothy.',
                    tags: ['Bestiary', 'Phantasm'],
                    contain: true
                },
                {
                    cat: 'monstros',
                    title: 'Gloomwing Moth — “Sweetness... is poison.”',
                    src: 'assets/images/web/monstros/6.webp',
                    desc: 'Massive moth scattering euphoric dust that traps victims inside false dreams of their happiest memories.',
                    tags: ['Bestiary', 'Aerial'],
                    contain: true
                },
                {
                    cat: 'monstros',
                    title: 'Crimson Stalker — “...Warm... blood calls...”',
                    src: 'assets/images/web/monstros/7.webp',
                    desc: 'Predator born beneath the Blood Lake. When its stitched eye snaps open, blood has already been spilled.',
                    tags: ['Bestiary', 'Blood Lake'],
                    contain: true
                },
                {
                    cat: 'monstros',
                    title: 'Ashpit Worm — Baby Type',
                    src: 'assets/images/web/presskit/monster-ashpit-worm-baby.jpg',
                    desc: 'Coiled shadow burrower carrying a rusted iron cage upon its shell.',
                    tags: ['Bestiary', 'Press Kit'],
                    contain: true
                },
                {
                    cat: 'monstros',
                    title: 'Ashpit Worm — Giant Type',
                    src: 'assets/images/web/presskit/monster-ashpit-worm-giant.jpg',
                    desc: 'Massive ash-dwelling worm hauling crumbling towers across the abyss.',
                    tags: ['Bestiary', 'Press Kit'],
                    contain: true
                },
                {
                    cat: 'monstros',
                    title: 'The Mangaboo — Dragonfruit Man',
                    src: 'assets/images/web/presskit/monster-mangaboo-dragonfruit.jpg',
                    desc: 'Botanical monster reimagining Baum’s subterranean Mangaboos.',
                    tags: ['Bestiary', 'Press Kit'],
                    contain: true
                },
                {
                    cat: 'monstros',
                    title: 'The Mangaboo — Grape Man',
                    src: 'assets/images/web/presskit/monster-mangaboo-grapeman.jpg',
                    desc: 'Cluster-headed orchard brute lurking beneath OZ.',
                    tags: ['Bestiary', 'Press Kit'],
                    contain: true
                },
                {
                    cat: 'monstros',
                    title: 'Preservefolk — Ozians Concept',
                    src: 'assets/images/web/presskit/monster-preservefolk.jpg',
                    desc: 'Ambush creature sealed inside an amber brine jar.',
                    tags: ['Bestiary', 'Press Kit'],
                    contain: true
                },
                {
                    cat: 'monstros',
                    title: 'Vengeful Wraith — Ashen Dice: Revenant',
                    src: 'assets/images/web/presskit/monster-vengeful-wraith.jpg',
                    desc: 'Grinning spectral summon linked to the Revenant facet.',
                    tags: ['Bestiary', 'Press Kit'],
                    contain: true
                },

                // === CENAS ===
                {
                    cat: 'cenas',
                    title: 'ACT Structure: 4 Acts Total',
                    src: 'assets/images/web/cenas/mapa.webp',
                    desc: 'Munchkin Undercity → Winkie Wasteland → Crimson Lake → Emerald City. Each realm mirrors Dorothy’s fractured heart.',
                    tags: ['World Map', '4 Acts']
                },
                {
                    cat: 'cenas',
                    title: 'Munchkin Country — Awakening',
                    src: 'assets/images/web/cenas/1.webp',
                    desc: 'Dorothy awakens far from the orphanage along the fractured Golden Road beside the Witch’s Umbrella.',
                    tags: ['Act I', 'Scene']
                },
                {
                    cat: 'cenas',
                    title: 'The Fallen Orphanage & Mysterious Boy “Tip”',
                    src: 'assets/images/web/cenas/2.webp',
                    desc: 'Arriving at the shattered orphanage, Dorothy encounters Tip—a masked boy who remembers her past.',
                    tags: ['NPC', 'Orphanage']
                },
                {
                    cat: 'cenas',
                    title: 'Vertical Exploration Room',
                    src: 'assets/images/web/cenas/3.webp',
                    desc: 'Metroidvania-style vertical shafts with rising toxic sludge, healing wells, secret shops, and hidden relics.',
                    tags: ['Exploration', 'Metroidvania']
                },
                {
                    cat: 'cenas',
                    title: 'The Colossal Many-Eyed Pale Whale',
                    src: 'assets/images/web/cenas/4.webp',
                    desc: 'A surreal, monumental white whale drifting silently behind the gothic bridges of Munchkin Undercity.',
                    tags: ['Atmosphere', 'Landmark']
                },
                {
                    cat: 'cenas',
                    title: 'Fixed Narrative Event Room',
                    src: 'assets/images/web/cenas/5.webp',
                    desc: 'Floating ruined houses and eerie inhabitants offering side quests, buffs, and high-stakes gambles.',
                    tags: ['Event Room', 'Story']
                },
                {
                    cat: 'cenas',
                    title: 'The Orphanage — Concept Architecture',
                    src: 'assets/images/web/presskit/gales-orphanage.jpg',
                    desc: 'Official concept art of Dorothy’s twisted Kansas orphanage hub in OZ.',
                    tags: ['Orphanage', 'Press Kit'],
                    contain: true
                },
                {
                    cat: 'cenas',
                    title: 'The Fountain of Oblivion',
                    src: 'assets/images/web/presskit/fountain-of-oblivion.jpg',
                    desc: 'Haunting anatomical fountain monument from OZ’s forgotten depths.',
                    tags: ['Landmark', 'Press Kit']
                },
                {
                    cat: 'cenas',
                    title: 'Dream Whale — Colossal Sky Leviathan',
                    src: 'assets/images/web/presskit/dream-whale.jpg',
                    desc: 'A monumental pale whale drifting silently through the skies of Munchkin Undercity.',
                    tags: ['Landmark', 'Press Kit']
                },
                {
                    cat: 'cenas',
                    title: 'Tip — Enigmatic Boy NPC Sheet',
                    src: 'assets/images/web/presskit/npc-tip.jpg',
                    desc: 'Character turnaround and facial expressions for Tip.',
                    tags: ['NPC', 'Press Kit'],
                    contain: true
                },
                {
                    cat: 'cenas',
                    title: 'Jack Pumpkinhead — Good & Rotten Head',
                    src: 'assets/images/web/presskit/npc-jack-pumpkinhead.jpg',
                    desc: 'Dual personality sheet of OZ’s iconic pumpkin-headed wanderer.',
                    tags: ['NPC', 'Press Kit'],
                    contain: true
                },
                {
                    cat: 'cenas',
                    title: 'Johnny Dooit — Artisan Portrait',
                    src: 'assets/images/web/presskit/npc-johnny-dooit.jpg',
                    desc: 'Multi-armed craftsman carrying a wooden toolbox across OZ.',
                    tags: ['NPC', 'Press Kit'],
                    contain: true
                },
                {
                    cat: 'cenas',
                    title: 'Mouse Queen — Royal Sheet',
                    src: 'assets/images/web/presskit/npc-mouse-queen.jpg',
                    desc: 'Crowned sovereign of the field mice with expression studies.',
                    tags: ['NPC', 'Press Kit'],
                    contain: true
                },
                {
                    cat: 'cenas',
                    title: 'Shaggy Man — Nomad Concept',
                    src: 'assets/images/web/presskit/npc-shaggy-man.jpg',
                    desc: 'Hooded stranger associated with the Love Magnet.',
                    tags: ['NPC', 'Press Kit'],
                    contain: true
                },

                // === JOGABILIDADE ===
                {
                    cat: 'jogabilidade',
                    title: 'Adaptive, Multi-Strategy Combat Flow',
                    src: 'assets/images/web/jogabilidade/combo.webp',
                    desc: 'Continuous aerial and ground flow: Attack → Evade → Attack → Finish → Vertical Movement → Attack.',
                    tags: ['Combat Flow', 'Core']
                },
                {
                    cat: 'jogabilidade',
                    title: 'Combat Philosophy — 3-Hit Directional Combo',
                    src: 'assets/images/web/jogabilidade/7.webp',
                    desc: '“One beat too slow, you’re devoured. One beat too fast, you tear them apart.” Includes Up/Down aerial slashes.',
                    tags: ['Controls', 'Combo']
                },
                {
                    cat: 'jogabilidade',
                    title: 'Speed Philosophy — Jump & 15m/s Dash',
                    src: 'assets/images/web/jogabilidade/8.webp',
                    desc: '“The instant burst of a dash defines true speed.” Variable jump height and 54 km/h evasion dash.',
                    tags: ['Mobility', 'Dash']
                },
                {
                    cat: 'jogabilidade',
                    title: 'Action Philosophy — Dreamcatcher Anchors',
                    src: 'assets/images/web/jogabilidade/9.webp',
                    desc: 'Latch your umbrella chain onto glowing Dreamcatcher anchors to link combat and traversal seamlessly.',
                    tags: ['Chained System', 'Traversal']
                },
                {
                    cat: 'jogabilidade',
                    title: 'Chain Attack — Pierce & Stagger',
                    src: 'assets/images/web/jogabilidade/15.webp',
                    desc: 'High-speed chain dash targeting red-highlighted foes to impale and stagger them—watch for Super Armor counters.',
                    tags: ['Chain Attack', 'Stagger']
                },
                {
                    cat: 'jogabilidade',
                    title: 'Chain Attack Combo System',
                    src: 'assets/images/web/jogabilidade/16.webp',
                    desc: 'Space (Chain) → X → X → X → Link into Ultimate (A), Chain (Space), or Dash Cancel (C).',
                    tags: ['Combo Tree', 'Cancel']
                },
                {
                    cat: 'jogabilidade',
                    title: 'Parry & Guard System [LShift]',
                    src: 'assets/images/web/jogabilidade/17.webp',
                    desc: 'High-risk, high-reward deflection: nail the timing to deflect with invulnerability and render foes Groggy.',
                    tags: ['Parry', 'Defense']
                },
                {
                    cat: 'jogabilidade',
                    title: 'Riposte Execution [X]',
                    src: 'assets/images/web/jogabilidade/18.webp',
                    desc: 'Deliver a devastating camera-zoom critical Riposte to Groggy foes for near-instant-kill damage.',
                    tags: ['Riposte', 'Critical']
                },
                {
                    cat: 'jogabilidade',
                    title: 'Boss Room — Weak-Point Finish [X]',
                    src: 'assets/images/web/jogabilidade/27.webp',
                    desc: 'Plunge into an exposed boss weak point after a Chain without consuming your Blood Vial gauge.',
                    tags: ['Boss Fight', 'Finisher']
                },
                {
                    cat: 'jogabilidade',
                    title: 'Soul Rite — Die of Fate (Revival)',
                    src: 'assets/images/web/jogabilidade/56.webp',
                    desc: 'Six chances to defy death: choose Soul Stitching to continue or Soul Retrieval to return to the Orphanage.',
                    tags: ['Roguelite Loop', 'Revival']
                },

                // === VARIEDADES ===
                {
                    cat: 'variedades',
                    title: 'The Ashen Dice’s 6 Facets & 7 Dice Kits',
                    src: 'assets/images/web/variedades/faces.webp',
                    desc: 'Hurricane, Ashfire, Frostveil, Null, Revenant, and Thunderbolt—powered by 7 unique Dice Kits.',
                    tags: ['Ashen Dice', '6 Facets']
                },
                {
                    cat: 'variedades',
                    title: 'Three Facets in Action — Revenant, Ashfire & Thunderbolt',
                    src: 'assets/images/web/presskit/three-facets.jpg',
                    desc: 'Official comparison of facet icons, signature colors, and combat effects.',
                    tags: ['Ashen Dice', 'Press Kit'],
                    contain: true
                },
                {
                    cat: 'variedades',
                    title: 'The Ashen Dice: Phantom Evolution',
                    src: 'assets/images/web/variedades/phantom.webp',
                    desc: 'Phantom Ejection, Chained Phantom, and Blackshade Trace visual skill progression.',
                    tags: ['Facet V', 'Skills'],
                    contain: true
                },
                {
                    cat: 'variedades',
                    title: 'Soul Rite — Rite of Choice (Ending Paths)',
                    src: 'assets/images/web/variedades/escolhas%20.webp',
                    desc: 'Purify or Absorb fallen bosses to steer Dorothy toward Normal, True, or Corrupted Endings.',
                    tags: ['Endings', 'Choices']
                },
                {
                    cat: 'variedades',
                    title: 'Assembly Kit — Umbrellas (Sawblade & Bloody Canopy)',
                    src: 'assets/images/web/variedades/1.webp',
                    desc: 'Swap Spear, Canopy, and Handle components with cursed effects documented in Gale’s Notes.',
                    tags: ['Assembly Kit', 'UI']
                },
                {
                    cat: 'variedades',
                    title: 'Assembly Kit — Shoes (Silver Shoes & Crimson Impact)',
                    src: 'assets/images/web/variedades/2.webp',
                    desc: 'Enhance footwear and mobility techniques infused with the Witch’s blood.',
                    tags: ['Assembly Kit', 'UI']
                },
                {
                    cat: 'variedades',
                    title: 'Equip Items — Charms (Love Magnet & Specto Magic)',
                    src: 'assets/images/web/variedades/3.webp',
                    desc: 'Active and Passive charms inspired by Baum’s Oz mythology to reshape utility and currency.',
                    tags: ['Charms', 'UI']
                },
                {
                    cat: 'variedades',
                    title: 'Assembly Kit — Dice (Hell Dice & Red Dice)',
                    src: 'assets/images/web/variedades/4.webp',
                    desc: 'Tune rarity odds and critical chances across your six Facet slots before each run.',
                    tags: ['Dice Kit', 'UI']
                },

                // === OFFICIAL SCREENSHOTS (PRESS KIT) ===
                {
                    cat: 'screenshots',
                    title: 'Title Screen — The Ashen OZ',
                    src: 'assets/images/web/presskit/ss-title.jpg',
                    desc: 'Official main menu featuring Dorothy beneath her emerald umbrella.',
                    tags: ['Screenshot', 'UI']
                },
                {
                    cat: 'screenshots',
                    title: 'Prologue — Yellow Brick Road',
                    src: 'assets/images/web/presskit/ss-yellow-brick-road.jpg',
                    desc: 'Dorothy stepping onto the ruined Yellow Brick Road in the prologue.',
                    tags: ['Screenshot', 'Prologue']
                },
                {
                    cat: 'screenshots',
                    title: 'Roselawn Orphanage Hub',
                    src: 'assets/images/web/presskit/ss-roselawn-orphanage.jpg',
                    desc: 'The shattered Kansas orphanage resting inside OZ as Dorothy’s sanctuary.',
                    tags: ['Screenshot', 'Orphanage']
                },
                {
                    cat: 'screenshots',
                    title: 'Murkyveil — Atmospheric Exploration',
                    src: 'assets/images/web/presskit/ss-murkyveil.jpg',
                    desc: 'Navigating rain-slicked ruins and ghostly whispers in Murkyveil.',
                    tags: ['Screenshot', 'Scene']
                },
                {
                    cat: 'screenshots',
                    title: 'Claiming the Witch’s Umbrella',
                    src: 'assets/images/web/presskit/ss-umbrella.jpg',
                    desc: 'Emerald mist awakening as Dorothy lifts her primary weapon.',
                    tags: ['Screenshot', 'Awakening']
                },
                {
                    cat: 'screenshots',
                    title: 'Boss Fight — Wicked Witch of the East',
                    src: 'assets/images/web/presskit/ss-boss-witch-east.jpg',
                    desc: 'Confronting the Wicked Witch of the East in crimson-lit combat.',
                    tags: ['Screenshot', 'Boss Fight']
                },
                {
                    cat: 'screenshots',
                    title: 'Boss Fight — Witch of the East Claw Barrage',
                    src: 'assets/images/web/presskit/ss-boss-witch-attack.jpg',
                    desc: 'Evading the Eastern Witch’s relentless claw sweep attack.',
                    tags: ['Screenshot', 'Boss Fight']
                },
                {
                    cat: 'screenshots',
                    title: 'Boss Fight — Scarecrow Flame Arena',
                    src: 'assets/images/web/presskit/ss-boss-scarecrow.jpg',
                    desc: 'Intense aerial battle amidst towering pillars of fire against Scarecrow.',
                    tags: ['Screenshot', 'Boss Fight']
                },
                {
                    cat: 'screenshots',
                    title: 'Boss Fight — Forgotten Chef Yoop',
                    src: 'assets/images/web/presskit/ss-boss-yoop.jpg',
                    desc: 'Facing Yoop and his giant cleaver across the banquet hall.',
                    tags: ['Screenshot', 'Yoop']
                },
                {
                    cat: 'screenshots',
                    title: 'Ashen Dice — Facet Selection UI',
                    src: 'assets/images/web/presskit/ss-dice-select.jpg',
                    desc: 'Choosing one of three Revenant facet enhancements mid-run.',
                    tags: ['Screenshot', 'Ashen Dice']
                },
                {
                    cat: 'screenshots',
                    title: 'Ashen Dice — Revenant Build Choices',
                    src: 'assets/images/web/presskit/ss-revenant-select.jpg',
                    desc: 'Selecting Chained Phantom, Splintered Phantom, or Soul Corrosion.',
                    tags: ['Screenshot', 'Ashen Dice']
                },
                {
                    cat: 'screenshots',
                    title: 'Encounter — China Maiden',
                    src: 'assets/images/web/presskit/ss-china-maiden.jpg',
                    desc: 'Meeting the porcelain China Maiden inside a quiet OZ hall.',
                    tags: ['Screenshot', 'NPC']
                },
                {
                    cat: 'screenshots',
                    title: 'Orphanage Gathering — Jack, Tip & China Maiden',
                    src: 'assets/images/web/presskit/ss-npc-trio.jpg',
                    desc: 'Companions and wanderers gathered together inside the sanctuary.',
                    tags: ['Screenshot', 'NPC']
                },
                {
                    cat: 'screenshots',
                    title: 'Encounter — Shaggy Man & The Love Magnet',
                    src: 'assets/images/web/presskit/ss-meet-shaggyman.jpg',
                    desc: 'Shaggy Man explaining the power of the Love Magnet.',
                    tags: ['Screenshot', 'NPC']
                },
                {
                    cat: 'screenshots',
                    title: 'Encounter — Jack Pumpkinhead',
                    src: 'assets/images/web/presskit/ss-jack.jpg',
                    desc: 'Conversing with Jack Pumpkinhead inside the dimly lit hub.',
                    tags: ['Screenshot', 'NPC']
                },
                {
                    cat: 'screenshots',
                    title: 'Encounter — Mouse Queen’s Chamber',
                    src: 'assets/images/web/presskit/ss-mouse-queen.jpg',
                    desc: 'An audience with the Mouse Queen and her guards.',
                    tags: ['Screenshot', 'NPC']
                },
                {
                    cat: 'screenshots',
                    title: 'Encounter — Johnny Dooit’s Workshop',
                    src: 'assets/images/web/presskit/ss-johnny-dooit.jpg',
                    desc: 'Visiting Johnny Dooit amid gears and warm workshop lanterns.',
                    tags: ['Screenshot', 'NPC']
                },
                {
                    cat: 'screenshots',
                    title: 'Ruins — Fallen Glinda Statue',
                    src: 'assets/images/web/presskit/ss-glinda-head.jpg',
                    desc: 'Inspecting the inscription beneath a shattered statue of Glinda.',
                    tags: ['Screenshot', 'Scene']
                },
                {
                    cat: 'screenshots',
                    title: 'Golden Fields — Scarecrow Silhouette',
                    src: 'assets/images/web/presskit/ss-scarecrow-field.jpg',
                    desc: 'Dorothy walking beneath a suspended Scarecrow against amber fields.',
                    tags: ['Screenshot', 'Scene']
                },
                {
                    cat: 'screenshots',
                    title: 'Orphanage Jukebox — Original Soundtrack',
                    src: 'assets/images/web/presskit/ss-music.jpg',
                    desc: 'In-game music box listing tracks from Ashen OZ’s melancholic score.',
                    tags: ['Screenshot', 'UI']
                },
                {
                    cat: 'screenshots',
                    title: 'Moonlit Forest — Nunkie Encounter',
                    src: 'assets/images/web/presskit/ss-nunkie.jpg',
                    desc: 'A quiet emerald-lit clearing deep within the woods of OZ.',
                    tags: ['Screenshot', 'Scene']
                },

                // === SPOILERS EXTRAS ===
                {
                    cat: 'spoilers',
                    title: 'Discovering the Eastern Witch’s Umbrella',
                    src: 'assets/images/web/spoilers%20extras/4.webp',
                    desc: '“...My body feels smaller... And this umbrella... what is it?” Dorothy claims her first weapon.',
                    tags: ['Story Moment', 'Act I']
                },
                {
                    cat: 'spoilers',
                    title: 'The Dark-Green Mist Awakens',
                    src: 'assets/images/web/spoilers%20extras/5.webp',
                    desc: 'The moment she lifts the umbrella, a cold emerald mist coils around Dorothy.',
                    tags: ['Story Moment', 'Awakening']
                },
                {
                    cat: 'spoilers',
                    title: 'Whispersong Grove — † Gale’s Notes †',
                    src: 'assets/images/web/spoilers%20extras/6.webp',
                    desc: 'A graveyard of singing trees along the Golden Road where grief took root in the bark.',
                    tags: ['Lore Card', 'Grove']
                },
                {
                    cat: 'spoilers',
                    title: 'The Fallen Orphanage Crushes Lis',
                    src: 'assets/images/web/spoilers%20extras/10.webp',
                    desc: 'Cast out of the sky into Oz, the orphanage confronts Lis, the Witch of the East.',
                    tags: ['Story Moment', 'Witch']
                },
                {
                    cat: 'spoilers',
                    title: 'Tutorial Boss — The Witch Wraith',
                    src: 'assets/images/web/spoilers%20extras/11.webp',
                    desc: '“To be crushed like an ant beneath my feet... by a foolish little girl like you...!”',
                    tags: ['Tutorial Boss', 'Encounter']
                },
                {
                    cat: 'spoilers',
                    title: 'Bloody Shoes Acquired',
                    src: 'assets/images/web/spoilers%20extras/50.webp',
                    desc: 'Defeating the Witch’s Wraith awards the Bloody Shoes—upgradable for double jump, wall cling, and mid-air dash.',
                    tags: ['Relic Drop', 'Mobility']
                },
                {
                    cat: 'spoilers',
                    title: 'Munchkin Undercity — Arrival Point',
                    src: 'assets/images/web/spoilers%20extras/14.webp',
                    desc: 'Vast vertical gothic vista showing Dorothy descending into the glowing lantern towers of the Undercity.',
                    tags: ['Environment', 'Concept']
                },
                {
                    cat: 'spoilers',
                    title: 'Battle Room — Diverse Enemy Archetypes',
                    src: 'assets/images/web/spoilers%20extras/19.webp',
                    desc: 'Ranged, Aerial, Melee, and Charging Ashkin coordinated across randomized multi-platform battle arenas.',
                    tags: ['Battle Room', 'Gameplay']
                },
                {
                    cat: 'spoilers',
                    title: 'Soul Pact Forged with Scarecrow “Woo”',
                    src: 'assets/images/web/spoilers%20extras/22.webp',
                    desc: 'After purification, Dorothy binds a Soul Pact with Scarecrow, unlocking his Scythe at the Orphanage.',
                    tags: ['Mid-Boss', 'Soul Pact']
                },
                {
                    cat: 'spoilers',
                    title: 'Scarecrow Soul Pact EX — Spatial Cleave',
                    src: 'assets/images/web/spoilers%20extras/23.webp',
                    desc: 'Press [A] at full Pact gauge to summon Scarecrow for an EX strike that shatters Super Armor.',
                    tags: ['EX Skill', 'Scarecrow']
                },
                {
                    cat: 'spoilers',
                    title: 'Mid-Boss Room — Scarecrow Phase II',
                    src: 'assets/images/web/spoilers%20extras/54.webp',
                    desc: 'Phase II escalates with shattered floorboards and wide sweeping ink-scythe patterns.',
                    tags: ['Phase II', 'Mid-Boss']
                },
                {
                    cat: 'spoilers',
                    title: 'Act Boss Room — The Forgotten Chef, “Yoop”',
                    src: 'assets/images/web/spoilers%20extras/24.webp',
                    desc: '“Soft flesh, bones for the broth! Time to awaken your appetite!” Three shifting boss phases.',
                    tags: ['Act Boss', 'Yoop']
                },
                {
                    cat: 'spoilers',
                    title: 'Yoop Phase I — Spectral Man-Eating Fish',
                    src: 'assets/images/web/spoilers%20extras/25.webp',
                    desc: 'Yoop cleaves the banquet floor to unleash charging ghostly fish skeletons across the room.',
                    tags: ['Phase I', 'Attack Pattern']
                },
                {
                    cat: 'spoilers',
                    title: 'BACK TO THE ASHES — Boss Defeat',
                    src: 'assets/images/web/spoilers%20extras/26.webp',
                    desc: 'Falling to the Forgotten Chef scatters Dorothy back into ash before the Die of Fate intervenes.',
                    tags: ['Defeat', 'Loop']
                }
            ];

            let activeCat = 'all';
            let searchQuery = '';
            let spoilersRevealed = false;

            const pillsEl = document.getElementById('filterPills');
            const mountEl = document.getElementById('galleryMount');
            const counterEl = document.getElementById('galleryCounter');
            const searchEl = document.getElementById('gallerySearch');

            function buildPills() {
                const i18n = window.AshenI18n;
                const allLabel = i18n ? i18n.allLabel() : 'All Sections';
                const allBtn = `
                    <button type="button" class="filter-pill ${activeCat === 'all' ? 'active' : ''}" data-cat="all">
                        <i class="fas fa-layer-group"></i> ${allLabel}
                        <span class="pill-count">${ASSETS.length}</span>
                    </button>
                `;
                const catBtns = CATEGORIES.map((rawCat) => {
                    const c = i18n ? i18n.translateCat(rawCat) : rawCat;
                    const count = ASSETS.filter((a) => a.cat === c.id).length;
                    const extraClass = c.isSpoiler ? 'spoiler-pill' : '';
                    return `
                        <button type="button" class="filter-pill ${extraClass} ${activeCat === c.id ? 'active' : ''}" data-cat="${c.id}">
                            <i class="fas ${c.icon}"></i> ${c.label}
                            <span class="pill-count">${count}</span>
                        </button>
                    `;
                }).join('');
                pillsEl.innerHTML = allBtn + catBtns;

                pillsEl.querySelectorAll('.filter-pill').forEach((btn) => {
                    btn.addEventListener('click', () => {
                        activeCat = btn.getAttribute('data-cat');
                        buildPills();
                        renderGallery();
                    });
                });
            }

            function matchesSearch(rawItem, translatedItem) {
                if (!searchQuery) return true;
                const hay = `${rawItem.title} ${rawItem.desc} ${rawItem.tags.join(' ')} ${translatedItem.title} ${translatedItem.desc} ${translatedItem.tags.join(' ')} ${rawItem.cat}`.toLowerCase();
                return hay.includes(searchQuery);
            }

            function renderGallery() {
                const i18n = window.AshenI18n;
                const ui = i18n ? i18n.ui() : {
                    showing: (v, t) => `Showing ${v} of ${t} artworks`,
                    works: (n) => `${n} Works`,
                    spoilerTitle: 'Story & Boss Spoilers Archive',
                    spoilerDesc: 'Contains in-game story reveals, mid-boss phases, and Act Boss encounters.',
                    reveal: 'Reveal All Spoilers',
                    conceal: 'Conceal Spoilers',
                    peek: 'Peek Spoiler',
                    inspect: 'Inspect',
                    emptyTitle: 'No Matching Pages in the Grimoire',
                    emptyDesc: 'Try clearing your search term or selecting “All Sections”.'
                };

                const catsToShow = activeCat === 'all'
                    ? CATEGORIES
                    : CATEGORIES.filter((c) => c.id === activeCat);

                let totalVisible = 0;
                const flatVisibleList = [];
                const sectionsHtml = [];

                catsToShow.forEach((rawCat) => {
                    const cat = i18n ? i18n.translateCat(rawCat) : rawCat;
                    const items = ASSETS
                        .filter((a) => a.cat === cat.id)
                        .map((a) => ({ raw: a, tr: i18n ? i18n.translateAsset(a) : a }))
                        .filter(({ raw, tr }) => matchesSearch(raw, tr))
                        .map(({ tr }) => tr);
                    if (!items.length) return;
                    totalVisible += items.length;

                    const isSpoilerHidden = cat.isSpoiler && !spoilersRevealed;

                    const spoilerBar = cat.isSpoiler
                        ? `
                            <div class="spoiler-banner">
                                <div>
                                    <strong class="font-heading text-crimson" style="font-size: 0.85rem; letter-spacing: 0.14em;">
                                        <i class="fas fa-triangle-exclamation"></i> ${ui.spoilerTitle}
                                    </strong>
                                    <p class="text-ash" style="margin: 0.2rem 0 0; font-size: 0.94rem;">
                                        ${ui.spoilerDesc}
                                    </p>
                                </div>
                                <button type="button" class="btn ${spoilersRevealed ? 'btn-ghost' : 'btn-crimson'} btn-sm" id="toggleSpoilersBtn">
                                    <i class="fas ${spoilersRevealed ? 'fa-eye-slash' : 'fa-eye'}"></i>
                                    ${spoilersRevealed ? ui.conceal : ui.reveal}
                                </button>
                            </div>
                        `
                        : '';

                    const cardsHtml = items.map((item) => {
                        const globalIdx = flatVisibleList.length;
                        flatVisibleList.push(item);

                        const thumbClass = [
                            'media-thumb',
                            item.contain ? 'contain' : '',
                            isSpoilerHidden ? 'spoiler-blurred' : ''
                        ].filter(Boolean).join(' ');

                        return `
                            <article class="media-card">
                                <div class="${thumbClass}" data-gal-idx="${globalIdx}">
                                    <img src="${item.src}" alt="${item.title}" loading="lazy" decoding="async" width="640" height="360">
                                    <div class="media-thumb-overlay">
                                        <span class="expand-pill">
                                            <i class="fas ${isSpoilerHidden ? 'fa-eye' : 'fa-expand'}"></i>
                                            ${isSpoilerHidden ? ui.peek : ui.inspect}
                                        </span>
                                    </div>
                                </div>
                                <div class="media-body">
                                    <h3>${item.title}</h3>
                                    <p>${item.desc}</p>
                                    <div class="tag-row">
                                        ${item.tags.map((t) => `<span class="ashen-tag ${cat.isSpoiler ? 'crimson' : ''}">${t}</span>`).join('')}
                                    </div>
                                </div>
                            </article>
                        `;
                    }).join('');

                    sectionsHtml.push(`
                        <div class="archive-group" id="sec-${cat.id}">
                            <div class="archive-group-head">
                                <div>
                                    <span class="section-kicker" style="margin-bottom: 0;">${ui.works(items.length)}</span>
                                    <h2>${cat.label}</h2>
                                </div>
                                <p class="archive-group-desc">${cat.desc}</p>
                            </div>
                            ${spoilerBar}
                            <div class="archive-grid">${cardsHtml}</div>
                        </div>
                    `);
                });

                counterEl.textContent = ui.showing(totalVisible, ASSETS.length);

                if (!sectionsHtml.length) {
                    mountEl.innerHTML = `
                        <div class="empty-state">
                            <i class="fas fa-feather-pointed" style="font-size: 2rem; color: var(--gold); margin-bottom: 0.75rem;"></i>
                            <h3 class="font-display" style="margin: 0 0 0.5rem;">${ui.emptyTitle}</h3>
                            <p>${ui.emptyDesc}</p>
                        </div>
                    `;
                    return;
                }

                mountEl.innerHTML = sectionsHtml.join('');

                const spoilerBtn = document.getElementById('toggleSpoilersBtn');
                if (spoilerBtn) {
                    spoilerBtn.addEventListener('click', () => {
                        spoilersRevealed = !spoilersRevealed;
                        renderGallery();
                    });
                }

                mountEl.querySelectorAll('[data-gal-idx]').forEach((thumb) => {
                    thumb.addEventListener('click', () => {
                        const idx = parseInt(thumb.getAttribute('data-gal-idx'), 10);
                        if (window.AshenLightbox && !isNaN(idx)) {
                            window.AshenLightbox.openList(flatVisibleList, idx);
                        }
                    });
                });
            }

            window.selectGalleryCategory = function (catId) {
                activeCat = catId;
                searchQuery = '';
                searchEl.value = '';
                buildPills();
                renderGallery();
            };

            searchEl.addEventListener('input', (e) => {
                searchQuery = e.target.value.trim().toLowerCase();
                renderGallery();
            });

            window.addEventListener('ashen:langchange', () => {
                buildPills();
                renderGallery();
            });

            document.querySelectorAll('[data-select-cat]').forEach((link) => {
                link.addEventListener('click', () => {
                    const c = link.getAttribute('data-select-cat');
                    if (c) window.selectGalleryCategory(c);
                });
            });

            function initGallery() {
                buildPills();
                renderGallery();
            }

            if (document.readyState === 'loading') {
                document.addEventListener('DOMContentLoaded', initGallery);
            } else {
                initGallery();
            }
        })();