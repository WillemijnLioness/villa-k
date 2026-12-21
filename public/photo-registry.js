/* =============================================================================
   PHOTO REGISTRY  —  production build
   Shared across index.html (VKF), retreats.html (CDR) and admin.html.

   Storage: server-side via /api/photos (Express + overrides.json on Railway volume).
   Admin writes use PUT /api/photos/:site/:slot and DELETE /api/photos/:site/:slot.
   ============================================================================= */

const PHOTO_REGISTRY = {
  /* ---------- Villa Koukouvayia Farms ---------- */
  vkf: {
    hero: {
      label: 'Hero — landing slideshow',
      hint: 'Upload in this order: (1) estate wide shot — long linger opener, (2–3) aerial drone estate N→S and S→N, (4) both buildings together, (5) Guest House feature, (6) Garden Suite. Landscape 2400×1600px. Auto-advances every 7s.',
      multiple: true,
      defaults: ['https://images.squarespace-cdn.com/content/v1/693ebd5cd625ea5b123f1a7e/1765913265474-7GSHD4W7HHH1ORTASBW5/VKF1.png']
    },
    intro: {
      label: 'Welcome / About panel',
      hint: 'Vertical 4:5 portrait orientation works best.',
      multiple: false,
      defaults: ['https://images.squarespace-cdn.com/content/v1/693ebd5cd625ea5b123f1a7e/1765912097838-BPPGSEP2YNM8MGDA01PK/Main+House4.jpeg']
    },
    directions_arrival: {
      label: 'Directions page — arrival photo',
      hint: 'Placeholder is the estate aerial shot. H&R suggested something thematically connected to "arriving" — e.g. the drone footage of the coast road, a shot of the Sfakia road, or a slideshow from the "Roads & Byways" folder in the Visual Media Catalog. Landscape, wide crop.',
      multiple: false,
      defaults: ['https://images.squarespace-cdn.com/content/v1/693ebd5cd625ea5b123f1a7e/1765913273406-LERF3E0TYHOX4KIQ1B46/VKF7.png']
    },
    mh_main: {
      label: 'Main House — slideshow',
      hint: 'Upload in order: exterior verandas, interior living spaces, kitchen, bedrooms (Koukouvayia Suite, Griffons’ Nest, Falcons’ Nest), bathrooms, roof terrace. 4:3 landscape.',
      multiple: true,
      defaults: ['https://images.squarespace-cdn.com/content/v1/693ebd5cd625ea5b123f1a7e/1765912097838-BPPGSEP2YNM8MGDA01PK/Main+House4.jpeg']
    },
    gh_main: {
      label: 'Guest House — slideshow',
      hint: 'Upload in order: exterior verandas, southeast patio, interior living, kitchen, Hawks’ Nest master bedroom, Crows’ Nest bedroom, roof terrace, private garden. 4:3 landscape.',
      multiple: true,
      defaults: ['https://images.squarespace-cdn.com/content/v1/693ebd5cd625ea5b123f1a7e/1765912538543-OD3YLBKMIUQNS2PI8BMA/GH2.png']
    },
    hero_set: {
      label: "Home — opening slideshow",
      hint: "H&R “10) Intro Estate” set, in folder order.",
      multiple: true,
      defaults: ["/hero/0000.jpg", "/hero/0010.jpg", "/hero/0015.jpg", "/hero/0020.jpg", "/hero/0025.jpg", "/hero/0030.jpg", "/hero/0035.jpg", "/hero/0040.jpg"]
    },

    mh_home: {
      label: "Main House — home page slideshow",
      hint: "H&R set 2026-12. 4:3 landscape.",
      multiple: true,
      defaults: ["/rooms/set/1000-2019-0704-177-a.jpg", "/rooms/set/1005-2019-0704-161.jpg", "/rooms/set/1030-2021-0925-101.jpg", "/rooms/set/1105-2021-0531-100.jpg", "/rooms/set/1110-2019-0704-174.jpg", "/rooms/set/1120-2024-0916-105.jpg", "/rooms/set/1130-2024-0909-100.jpg", "/rooms/set/1135-2021-0120-100.jpg", "/rooms/set/1140-2021-0329-106.jpg", "/rooms/set/1145-2024-0621-200.jpg", "/rooms/set/1150-2021-0213-100.jpg", "/rooms/set/1160-2021-0213-101.jpg", "/rooms/set/0215-2019-0704-178.jpg", "/rooms/set/0225-2019-0920-101-a.jpg", "/rooms/set/0240-2024-0709-102.jpg", "/rooms/set/0281-2019-0710-204.jpg", "/rooms/set/0310-2025-0802-100.jpg", "/rooms/set/1205-2025-0331-100.jpg", "/rooms/set/1215-2025-0331-103.jpg", "/rooms/set/1230-2019-1129-224.jpg", "/rooms/set/1235-2023-1127-200.jpg", "/rooms/set/1305-2025-0720-106.jpg", "/rooms/set/1305-2026-1104-111.jpg", "/rooms/set/1310-2026-1104-109.jpg", "/rooms/set/1325-2022-1124-101.jpg", "/rooms/set/1330-2019-0921-103.jpg", "/rooms/set/1405-2019-1204-100.jpg", "/rooms/set/1410-2019-1204-106.jpg", "/rooms/set/1505-2019-1105-106.jpg", "/rooms/set/1515-2019-1105-101.jpg", "/rooms/set/1545-2019-1105-119.jpg", "/rooms/set/1550-2019-1127-100.jpg", "/rooms/set/1555-2019-1127-111.jpg", "/rooms/set/1582-2019-1120-104.jpg", "/rooms/set/1586-2025-0720-102.jpg", "/rooms/set/1592-2017-0728-245.jpg", "/rooms/set/1605-2019-1106-108.jpg", "/rooms/set/1615-2019-1106-101.jpg", "/rooms/set/1630-2019-1203-300.jpg", "/rooms/set/5411-2019-1103-102.jpg", "/rooms/set/5530-2024-0506-104.jpg"]
    },

    gh_home: {
      label: "Guest House — home page slideshow",
      hint: "H&R set 2026-12. 4:3 landscape.",
      multiple: true,
      defaults: ["/rooms/set/2000-2019-0729-201.jpg", "/rooms/set/2010-2019-0704-179.jpg", "/rooms/set/2105-2019-0728-108.jpg", "/rooms/set/2115-2019-0728-104.jpg", "/rooms/set/2125-2021-0329-102.jpg", "/rooms/set/2135-2019-0728-100.jpg", "/rooms/set/2140-2019-0704-138.jpg", "/rooms/set/2150-2019-0704-167.jpg", "/rooms/set/2155-2019-0728-109.jpg", "/rooms/set/0245-2024-0706-101.jpg", "/rooms/set/0250-2019-1103-103.jpg", "/rooms/set/0265-2019-0710-201.jpg", "/rooms/set/0305-2022-0612-209.jpg", "/rooms/set/0255-2021-0822-600.jpg", "/rooms/set/0310-2025-0802-100.jpg", "/rooms/set/2200-2024-1008-141.jpg", "/rooms/set/2205-2019-1019-123.jpg", "/rooms/set/2310-2019-0728-116.jpg", "/rooms/set/2315-2024-0727-101.jpg", "/rooms/set/2415-2019-0728-117.jpg", "/rooms/set/2420-2019-0728-119.jpg", "/rooms/set/2505-2024-1008-105.jpg", "/rooms/set/2515-2024-1008-100.jpg", "/rooms/set/2530-2019-0727-106.jpg", "/rooms/set/2540-2024-1008-110.jpg", "/rooms/set/2550-2020-0131-110.jpg", "/rooms/set/2560-2019-1019-112.jpg", "/rooms/set/2565-2024-1008-117.jpg", "/rooms/set/2570-2019-1019-116.jpg", "/rooms/set/2590-2020-0131-101.jpg", "/rooms/set/2600-2019-1019-129.jpg", "/rooms/set/2610-2019-1019-109.jpg", "/rooms/set/2620-2019-1019-110.jpg", "/rooms/set/5570-2025-0310-200.jpg", "/rooms/set/5585-2020-0313-301.jpg", "/rooms/set/5590-2019-0727-115.jpg", "/rooms/set/5580-2024-0625-105.jpg"]
    },

    estate_home: {
      label: "Entire Estate — home page slideshow",
      hint: "H&R set 2026-12, with programs, without gear. 4:3 landscape.",
      multiple: true,
      defaults: ["/rooms/set/0000-2016-0310-140-c.jpg", "/rooms/set/0005-2019-0704-181.jpg", "/rooms/set/0015-2019-0729-201.jpg", "/rooms/set/0025-2021-0711-102.jpg", "/rooms/set/0030-2021-0909-114.jpg", "/rooms/set/0015-2021-0609-102.jpg", "/rooms/set/0025-2024-0715-100.jpg", "/rooms/set/0105-2021-0120-100.jpg", "/rooms/set/0110-2026-0521-104.jpg", "/rooms/set/0120-2026-0521-108.jpg", "/rooms/set/0125-2019-0311-102.jpg", "/rooms/set/0130-2021-0531-100.jpg", "/rooms/set/0145-2024-0916-101.jpg", "/rooms/set/0150-2024-0909-100.jpg", "/rooms/set/0160-2021-0213-100.jpg", "/rooms/set/0165-2021-0213-101.jpg", "/rooms/set/0205-2019-0728-100.jpg", "/rooms/set/0300-2021-0609-104.jpg", "/rooms/set/0310-2025-0712-101.jpg", "/rooms/set/0205-2024-0709-105.jpg", "/rooms/set/0226-2019-0920-101-a.jpg", "/rooms/set/0250-2019-1103-103.jpg", "/rooms/set/0265-2019-0710-201.jpg", "/rooms/set/0285-2021-0829-600.jpg", "/rooms/set/0310-2025-0802-100.jpg", "/rooms/set/1215-2025-0331-103.jpg", "/rooms/set/2200-2024-1008-141.jpg", "/rooms/set/3205-2023-0129-106.jpg", "/rooms/set/3310-2023-0128-103.jpg", "/rooms/set/1410-2019-1204-106.jpg", "/rooms/set/1505-2019-1105-106.jpg", "/rooms/set/2505-2024-1008-105.jpg", "/rooms/set/3502-2022-1120-236.jpg", "/rooms/set/4740-2026-1104-101.jpg", "/rooms/set/4742-2026-1104-106.jpg", "/rooms/set/4749-2021-0120-110.jpg", "/rooms/set/4770-2024-0423-112.jpg", "/rooms/set/4776-2024-0427-605.jpg", "/rooms/set/4820-2026-1105-144.jpg", "/rooms/set/4760-2019-0417-106.jpg", "/rooms/set/4774-2024-0423-213.jpg", "/rooms/set/4775-2024-0430-303.jpg", "/rooms/set/4800-2026-1105-128.jpg", "/rooms/set/4825-2026-1105-157.jpg", "/rooms/set/5585-2020-0313-301.jpg", "/rooms/set/5125-2021-0917-101.jpg", "/rooms/set/5530-2024-0506-104.jpg", "/rooms/set/5580-2024-0625-105.jpg", "/rooms/set/5595-2023-0328-100.jpg"]
    },

    rooms_estate: {
      label: "Property page — Entire Estate",
      hint: "H&R set 2026-12, in folder order. 4:3 landscape.",
      multiple: true,
      defaults: ["/rooms/set/0000-2016-0310-140-c.jpg", "/rooms/set/0005-2019-0704-181.jpg", "/rooms/set/0010-2019-0704-161.jpg", "/rooms/set/0015-2019-0729-201.jpg", "/rooms/set/0020-2025-0513-100.jpg", "/rooms/set/0025-2021-0711-102.jpg", "/rooms/set/0030-2021-0909-114.jpg", "/rooms/set/0035-2021-0909-111.jpg", "/rooms/set/0040-2021-0925-101.jpg", "/rooms/set/0005-2019-1114-207.jpg", "/rooms/set/0015-2021-0609-102.jpg", "/rooms/set/0020-2023-0106-107.jpg", "/rooms/set/0025-2024-0715-100.jpg", "/rooms/set/0105-2021-0120-100.jpg", "/rooms/set/0110-2026-0521-104.jpg", "/rooms/set/0120-2026-0521-108.jpg", "/rooms/set/0125-2019-0311-102.jpg", "/rooms/set/0130-2021-0531-100.jpg", "/rooms/set/0145-2024-0916-101.jpg", "/rooms/set/0150-2024-0909-100.jpg", "/rooms/set/0160-2021-0213-100.jpg", "/rooms/set/0165-2021-0213-101.jpg", "/rooms/set/0200-2019-0728-104.jpg", "/rooms/set/0205-2019-0728-100.jpg", "/rooms/set/0220-2019-0704-167.jpg", "/rooms/set/0300-2021-0609-104.jpg", "/rooms/set/0310-2025-0712-101.jpg", "/rooms/set/0500-2021-0826-200.jpg", "/rooms/set/0205-2024-0709-105.jpg", "/rooms/set/0215-2019-0704-178.jpg", "/rooms/set/0226-2019-0920-101-a.jpg", "/rooms/set/0245-2024-0706-101.jpg", "/rooms/set/0250-2019-1103-103.jpg", "/rooms/set/0265-2019-0710-201.jpg", "/rooms/set/0285-2021-0829-600.jpg", "/rooms/set/0305-2022-0612-209.jpg", "/rooms/set/0255-2021-0822-600.jpg", "/rooms/set/0290-2015-0727-131.jpg", "/rooms/set/0310-2025-0802-100.jpg", "/rooms/set/1215-2025-0331-103.jpg", "/rooms/set/1235-2023-1127-200.jpg", "/rooms/set/2200-2024-1008-141.jpg", "/rooms/set/3205-2023-0129-106.jpg", "/rooms/set/1305-2025-0720-106.jpg", "/rooms/set/1305-2026-1104-111.jpg", "/rooms/set/1310-2026-1104-109.jpg", "/rooms/set/2310-2019-0728-116.jpg", "/rooms/set/3310-2023-0128-103.jpg", "/rooms/set/1410-2019-1204-106.jpg", "/rooms/set/2415-2019-0728-117.jpg", "/rooms/set/3400-2024-1102-133.jpg", "/rooms/set/1505-2019-1105-106.jpg", "/rooms/set/1550-2019-1127-100.jpg", "/rooms/set/1586-2025-0720-102.jpg", "/rooms/set/2505-2024-1008-105.jpg", "/rooms/set/2560-2019-1019-112.jpg", "/rooms/set/3502-2022-1120-236.jpg", "/rooms/set/3532-2022-1120-259.jpg", "/rooms/set/3560-2023-0618-135.jpg", "/rooms/set/1615-2019-1106-101.jpg", "/rooms/set/2610-2019-1019-109.jpg", "/rooms/set/3602-2022-1120-273.jpg", "/rooms/set/4740-2026-1104-101.jpg", "/rooms/set/4742-2026-1104-106.jpg", "/rooms/set/4744-2026-1106-101.jpg", "/rooms/set/4748-2021-0120-105.jpg", "/rooms/set/4748-2021-0120-107.jpg", "/rooms/set/4749-2021-0120-110.jpg", "/rooms/set/4770-2024-0423-112.jpg", "/rooms/set/4776-2024-0427-605.jpg", "/rooms/set/4778-2024-0422-104.jpg", "/rooms/set/4820-2026-1105-144.jpg", "/rooms/set/4760-2019-0417-106.jpg", "/rooms/set/4774-2024-0423-213.jpg", "/rooms/set/4775-2024-0430-303.jpg", "/rooms/set/4780-2024-0430-304.jpg", "/rooms/set/4800-2026-1105-128.jpg", "/rooms/set/4810-2026-1105-139.jpg", "/rooms/set/4815-2026-1105-134.jpg", "/rooms/set/4825-2026-1105-157.jpg", "/rooms/set/5585-2020-0313-301.jpg", "/rooms/set/5125-2021-0917-101.jpg", "/rooms/set/5015-2022-0926-500.jpg", "/rooms/set/5400-2017-0722-200.jpg", "/rooms/set/5405-2025-0312-103.jpg", "/rooms/set/5405-2026-1103-106.jpg", "/rooms/set/5410-2015-0815-114.jpg", "/rooms/set/5411-2019-1103-102.jpg", "/rooms/set/5505-2022-0823-403.jpg", "/rooms/set/5520-2019-0311-106.jpg", "/rooms/set/5530-2024-0506-104.jpg", "/rooms/set/5535-2019-0418-103.jpg", "/rooms/set/5545-2026-1105-146.jpg", "/rooms/set/5575-2025-0329-104.jpg", "/rooms/set/5580-2024-0625-105.jpg", "/rooms/set/5595-2023-0328-100.jpg"]
    },

    stay_start: {
      label: "Booking form — before a stay type is chosen",
      hint: "Exterior shots.",
      multiple: true,
      defaults: ["/rooms/set/0000-2016-0310-140-c.jpg", "/rooms/set/0005-2019-0704-181.jpg", "/rooms/set/0010-2019-0704-161.jpg", "/rooms/set/0015-2019-0729-201.jpg", "/rooms/set/0020-2025-0513-100.jpg", "/rooms/set/0025-2021-0711-102.jpg", "/rooms/set/0030-2021-0909-114.jpg", "/rooms/set/0035-2021-0909-111.jpg", "/rooms/set/0040-2021-0925-101.jpg"]
    },

    stay_holiday: {
      label: "Booking form — Holiday",
      hint: "Shown when Holiday is chosen.",
      multiple: true,
      defaults: ["/rooms/set/0226-2019-0920-101-a.jpg", "/rooms/set/0105-2021-0120-100.jpg", "/rooms/set/5585-2020-0313-301.jpg", "/rooms/set/5615-2009-0716-114.jpg", "/rooms/set/5635-2006-0716-137.jpg", "/rooms/set/0285-2021-0829-600.jpg", "/rooms/set/5590-2019-0727-115.jpg", "/rooms/set/5610-2025-0321-101.jpg", "/rooms/set/0310-2025-0802-100.jpg", "/rooms/set/5580-2024-0625-105.jpg", "/rooms/set/5575-2025-0329-104.jpg"]
    },

    stay_work: {
      label: "Booking form — Work-stay",
      hint: "Shown when Work-Stay is chosen.",
      multiple: true,
      defaults: ["/rooms/set/5570-2025-0310-200.jpg", "/rooms/set/1582-2019-1120-104.jpg", "/rooms/set/1580-2019-1120-101.jpg", "/rooms/set/1525-2019-1105-108.jpg", "/rooms/set/0145-2024-0916-101.jpg", "/rooms/set/1555-2019-1127-111.jpg"]
    },

    stay_retreat: {
      label: "Booking form — Retreat",
      hint: "Shown when Retreat is chosen.",
      multiple: true,
      defaults: ["/rooms/set/4742-2026-1104-106.jpg", "/rooms/set/4740-2026-1104-101.jpg", "/rooms/set/4749-2021-0120-110.jpg", "/rooms/set/4770-2024-0423-112.jpg", "/rooms/set/4776-2024-0427-605.jpg", "/rooms/set/4820-2026-1105-144.jpg", "/rooms/set/5625-2019-0326-117.jpg", "/rooms/set/5630-2008-0726-120.jpg", "/rooms/set/4774-2024-0423-213.jpg", "/rooms/set/4775-2024-0430-303.jpg", "/rooms/set/4800-2026-1105-128.jpg", "/rooms/set/4825-2026-1105-157.jpg", "/rooms/set/4760-2019-0417-106.jpg"]
    },

    stay_event: {
      label: "Booking form — Celebration",
      hint: "Shown when Celebration is chosen.",
      multiple: true,
      defaults: ["/rooms/set/0310-2025-0712-101.jpg", "/rooms/set/0105-2021-0120-100.jpg", "/rooms/set/0015-2021-0609-102.jpg", "/rooms/set/1310-2026-1104-109.jpg", "/rooms/set/0265-2019-0710-201.jpg", "/rooms/set/0140-2024-0621-200.jpg", "/rooms/set/0500-2021-0826-200.jpg", "/rooms/set/0110-2026-0521-104.jpg", "/rooms/set/0120-2026-0521-108.jpg", "/rooms/set/0125-2019-0311-102.jpg", "/rooms/set/5530-2024-0506-104.jpg"]
    },

    cdr_activities: {
      label: "Home — Cretan Destination Retreats block",
      hint: "People doing activities.",
      multiple: true,
      defaults: ["/rooms/set/5625-2019-0326-117.jpg", "/rooms/set/5630-2008-0726-120.jpg", "/rooms/set/5615-2009-0716-114.jpg", "/rooms/set/4742-2026-1104-106.jpg", "/rooms/set/5610-2025-0321-101.jpg", "/rooms/set/5635-2006-0716-137.jpg", "/rooms/set/5600-2015-0727-130.jpg", "/rooms/set/4820-2026-1105-144.jpg", "/rooms/set/4800-2026-1105-128.jpg", "/rooms/set/4774-2024-0423-213.jpg", "/rooms/set/5620-2017-0406-201.jpg"]
    },

    gs_home: {
      label: 'Garden Suite — home page slideshow',
      hint: 'H&R photo set 2026-12, in folder order: yard and garden, pool, living, dining, kitchen, bedrooms (showing the bed configurations), baths and laundry. 4:3 landscape.',
      multiple: true,
      defaults: ["/rooms/set/3140-2021-0609-104.jpg", "/rooms/set/3115-2019-0729-202.jpg", "/rooms/set/3115-2025-0712-101.jpg", "/rooms/set/3120-2024-0927-106.jpg", "/rooms/set/3165-2021-0826-200.jpg", "/rooms/set/0245-2024-0706-101.jpg", "/rooms/set/0280-2024-0927-175.jpg", "/rooms/set/0281-2019-0710-204.jpg", "/rooms/set/0285-2021-0829-600.jpg", "/rooms/set/0290-2015-0727-131.jpg", "/rooms/set/3205-2023-0129-106.jpg", "/rooms/set/3210-2022-1120-228.jpg", "/rooms/set/3230-2022-1120-218.jpg", "/rooms/set/3235-2022-1120-219.jpg", "/rooms/set/3240-2024-1102-129-a.jpg", "/rooms/set/3310-2023-0128-103.jpg", "/rooms/set/3315-2023-0128-111.jpg", "/rooms/set/3320-2026-1105-160.jpg", "/rooms/set/3400-2024-1102-133.jpg", "/rooms/set/3405-2019-0418-115.jpg", "/rooms/set/3410-2019-0418-118.jpg", "/rooms/set/3502-2022-1120-236.jpg", "/rooms/set/3510-2022-1116-201.jpg", "/rooms/set/3514-2022-1120-243.jpg", "/rooms/set/3532-2022-1120-259.jpg", "/rooms/set/3546-2024-1102-163.jpg", "/rooms/set/3548-2024-1102-180.jpg", "/rooms/set/3560-2023-0618-135.jpg", "/rooms/set/3562-2023-0618-600.jpg", "/rooms/set/3563-2023-0618-110.jpg", "/rooms/set/3602-2022-1120-273.jpg", "/rooms/set/3608-2022-1120-274.jpg", "/rooms/set/3620-2022-1120-284.jpg", "/rooms/set/3630-2024-1102-147.jpg"]
    },
    estate_main: {
      label: 'Entire Estate — slideshow',
      hint: 'Upload in order: aerial/drone overview, pool area, ceremony grove, roof terraces, social spaces. Wide/aerial shots work best. 4:3 landscape.',
      multiple: true,
      defaults: ['https://images.squarespace-cdn.com/content/v1/693ebd5cd625ea5b123f1a7e/1765913273406-LERF3E0TYHOX4KIQ1B46/VKF7.png']
    },
    combo_mgh_left: {
      label: 'Combo card — Main + Guest (left tile)',
      hint: 'Square-ish image of the Main House.',
      multiple: false,
      defaults: ['https://images.squarespace-cdn.com/content/v1/693ebd5cd625ea5b123f1a7e/1765912097838-BPPGSEP2YNM8MGDA01PK/Main+House4.jpeg']
    },
    combo_mgh_right: {
      label: 'Combo card — Main + Guest (right tile)',
      hint: 'Square-ish image of the Guest House.',
      multiple: false,
      defaults: ['https://images.squarespace-cdn.com/content/v1/693ebd5cd625ea5b123f1a7e/1765912538543-OD3YLBKMIUQNS2PI8BMA/GH2.png']
    },
    combo_mgs_left: {
      label: 'Combo card — Main + Garden (left tile)',
      hint: 'Square-ish image of the Main House.',
      multiple: false,
      defaults: ['https://images.squarespace-cdn.com/content/v1/693ebd5cd625ea5b123f1a7e/1765912097838-BPPGSEP2YNM8MGDA01PK/Main+House4.jpeg']
    },
    combo_mgs_right: {
      label: 'Combo card — Main + Garden (right tile)',
      hint: 'Square-ish image of the Garden Suite.',
      multiple: false,
      defaults: ['https://images.squarespace-cdn.com/content/v1/693ebd5cd625ea5b123f1a7e/1765913265386-JXN9VM21R4GNDPH7I3EP/VKF2.png']
    },
    combo_ggs_left: {
      label: 'Combo card — Guest + Garden (left tile)',
      hint: 'Square-ish image of the Guest House.',
      multiple: false,
      defaults: ['https://images.squarespace-cdn.com/content/v1/693ebd5cd625ea5b123f1a7e/1765912538543-OD3YLBKMIUQNS2PI8BMA/GH2.png']
    },
    combo_ggs_right: {
      label: 'Combo card — Guest + Garden (right tile)',
      hint: 'Square-ish image of the Garden Suite.',
      multiple: false,
      defaults: ['https://images.squarespace-cdn.com/content/v1/693ebd5cd625ea5b123f1a7e/1765913265386-JXN9VM21R4GNDPH7I3EP/VKF2.png']
    },
    location: {
      label: 'Crete location panel',
      hint: 'Vertical 5:6. Landscape, sea, mountains, or estate exterior.',
      multiple: false,
      defaults: ['https://images.squarespace-cdn.com/content/v1/693ebd5cd625ea5b123f1a7e/1765913276068-WMFI73UGU4W9E032AF91/VKF9.png']
    },
    hosts_portrait: {
      label: 'About page — Heidi, Richard & Logan portrait',
      hint: 'Warm, candid photo of the hosts at the property. 4:5 portrait works best. Can also be a lifestyle shot of the estate.',
      multiple: false,
      defaults: ['https://images.squarespace-cdn.com/content/v1/693ebd5cd625ea5b123f1a7e/1765912097838-BPPGSEP2YNM8MGDA01PK/Main+House4.jpeg']
    },
    reviews_banner: {
      label: 'Reviews section — banner photo',
      hint: 'Full-width landscape photo shown above the guest reviews. Best: pool terrace, olive grove canopy, or estate overview at golden hour. Wide 16:9 or 3:1 crop. Candidate shots: 2021-0909 (114), 2017-1004 (101), 2021-0925 (100).',
      multiple: false,
      defaults: ['https://images.squarespace-cdn.com/content/v1/693ebd5cd625ea5b123f1a7e/1765913273406-LERF3E0TYHOX4KIQ1B46/VKF7.png']
    },

    /* ---- Rooms page (/rooms): living spaces + one slideshow per bedroom. Defaults from the pre-ML site. ---- */
    rooms_main_house: {
      label: "Rooms page — Main House living spaces",
      hint: "Slideshow beside the Main House description on /rooms (living room, kitchen, baths, terraces). 4:3 landscape.",
      multiple: true,
      defaults: ["/rooms/set/1000-2019-0704-177-a.jpg", "/rooms/set/1005-2019-0704-161.jpg", "/rooms/set/1010-2016-0310-140-c.jpg", "/rooms/set/1015-2021-0909-114.jpg", "/rooms/set/1020-2021-0909-111.jpg", "/rooms/set/1025-2021-0925-100.jpg", "/rooms/set/1030-2021-0925-101.jpg", "/rooms/set/1100-2023-0106-107.jpg", "/rooms/set/1105-2021-0531-100.jpg", "/rooms/set/1110-2019-0704-174.jpg", "/rooms/set/1115-2022-0710-201.jpg", "/rooms/set/1120-2024-0916-105.jpg", "/rooms/set/1125-2024-0916-101.jpg", "/rooms/set/1130-2024-0909-100.jpg", "/rooms/set/1135-2021-0120-100.jpg", "/rooms/set/1140-2021-0329-106.jpg", "/rooms/set/1145-2024-0621-200.jpg", "/rooms/set/1150-2021-0213-100.jpg", "/rooms/set/1155-2017-0728-249.jpg", "/rooms/set/1160-2021-0213-101.jpg", "/rooms/set/0215-2019-0704-178.jpg", "/rooms/set/0225-2019-0920-101-a.jpg", "/rooms/set/0235-2018-1003-197.jpg", "/rooms/set/0240-2024-0709-102.jpg", "/rooms/set/0245-2017-0728-206.jpg", "/rooms/set/0280-2024-0927-175.jpg", "/rooms/set/0281-2019-0710-204.jpg", "/rooms/set/0285-2021-0829-600.jpg", "/rooms/set/0290-2015-0727-131.jpg", "/rooms/set/0310-2025-0802-100.jpg", "/rooms/set/1205-2025-0331-100.jpg", "/rooms/set/1210-2025-0331-104.jpg", "/rooms/set/1215-2025-0331-103.jpg", "/rooms/set/1220-2025-0331-102.jpg", "/rooms/set/1225-2025-0331-101.jpg", "/rooms/set/1230-2019-1129-224.jpg", "/rooms/set/1235-2023-1127-200.jpg", "/rooms/set/1305-2025-0720-106.jpg", "/rooms/set/1305-2026-1104-111.jpg", "/rooms/set/1310-2026-1104-109.jpg", "/rooms/set/1315-2026-1104-120.jpg", "/rooms/set/1325-2022-1124-101.jpg", "/rooms/set/1330-2019-0921-103.jpg", "/rooms/set/1405-2019-1204-100.jpg", "/rooms/set/1410-2019-1204-106.jpg", "/rooms/set/1415-2019-1204-103.jpg", "/rooms/set/1425-2019-1204-107.jpg", "/rooms/set/1505-2019-1105-106.jpg", "/rooms/set/1515-2019-1105-101.jpg", "/rooms/set/1545-2019-1105-119.jpg", "/rooms/set/1550-2019-1127-100.jpg", "/rooms/set/1555-2019-1127-111.jpg", "/rooms/set/1582-2019-1120-104.jpg", "/rooms/set/1586-2025-0720-102.jpg", "/rooms/set/1592-2017-0728-245.jpg", "/rooms/set/1605-2019-1106-108.jpg", "/rooms/set/1610-2019-1106-102.jpg", "/rooms/set/1615-2019-1106-101.jpg", "/rooms/set/1630-2019-1203-300.jpg", "/rooms/set/1650-2019-1203-302.jpg", "/rooms/set/5320-2019-1215-102.jpg", "/rooms/set/5405-2025-0312-103.jpg", "/rooms/set/5405-2026-1103-106.jpg", "/rooms/set/5410-2015-0815-114.jpg", "/rooms/set/5411-2019-1103-102.jpg", "/rooms/set/5505-2022-0823-403.jpg", "/rooms/set/5520-2019-0311-106.jpg", "/rooms/set/5530-2024-0506-104.jpg"]
    },
    rooms_guest_house: {
      label: "Rooms page — Guest House living spaces",
      hint: "Slideshow beside the Guest House description on /rooms (living room, kitchen, baths, terraces). 4:3 landscape.",
      multiple: true,
      defaults: ["/rooms/set/2000-2019-0729-201.jpg", "/rooms/set/2010-2019-0704-179.jpg", "/rooms/set/2015-2019-1029-300.jpg", "/rooms/set/2105-2019-0728-108.jpg", "/rooms/set/2110-2019-0728-107.jpg", "/rooms/set/2115-2019-0728-104.jpg", "/rooms/set/2120-2024-1009-107.jpg", "/rooms/set/2125-2021-0329-102.jpg", "/rooms/set/2135-2019-0728-100.jpg", "/rooms/set/2140-2019-0704-138.jpg", "/rooms/set/2145-2024-1009-116.jpg", "/rooms/set/2150-2019-0704-167.jpg", "/rooms/set/2155-2019-0728-109.jpg", "/rooms/set/2160-2018-1003-164.jpg", "/rooms/set/0245-2024-0706-101.jpg", "/rooms/set/0250-2019-1103-103.jpg", "/rooms/set/0265-2019-0710-201.jpg", "/rooms/set/0270-2024-0927-174.jpg", "/rooms/set/0275-2019-0704-168.jpg", "/rooms/set/0280-2024-0927-175.jpg", "/rooms/set/0285-2021-0829-600.jpg", "/rooms/set/0305-2022-0612-209.jpg", "/rooms/set/0255-2021-0822-600.jpg", "/rooms/set/0290-2015-0727-131.jpg", "/rooms/set/0310-2025-0802-100.jpg", "/rooms/set/2200-2024-1008-141.jpg", "/rooms/set/2205-2019-1019-123.jpg", "/rooms/set/2310-2019-0728-116.jpg", "/rooms/set/2315-2024-0727-101.jpg", "/rooms/set/2415-2019-0728-117.jpg", "/rooms/set/2420-2019-0728-119.jpg", "/rooms/set/2505-2024-1008-105.jpg", "/rooms/set/2515-2024-1008-100.jpg", "/rooms/set/2530-2019-0727-106.jpg", "/rooms/set/2550-2020-0131-110.jpg", "/rooms/set/2560-2019-1019-112.jpg", "/rooms/set/2565-2024-1008-117.jpg", "/rooms/set/2590-2020-0131-101.jpg", "/rooms/set/2600-2019-1019-129.jpg", "/rooms/set/2610-2019-1019-109.jpg", "/rooms/set/2615-2019-1019-111.jpg", "/rooms/set/2620-2019-1019-110.jpg", "/rooms/set/2630-2020-0127-101.jpg", "/rooms/set/5590-2019-0727-115.jpg", "/rooms/set/5405-2025-0312-103.jpg", "/rooms/set/5405-2026-1103-106.jpg", "/rooms/set/5415-2015-0815-115.jpg", "/rooms/set/5575-2025-0329-104.jpg", "/rooms/set/5580-2024-0625-105.jpg", "/rooms/set/5585-2020-0313-301.jpg"]
    },
    rooms_garden_house: {
      label: "Rooms page — Garden Suite living spaces",
      hint: "Slideshow beside the Garden Suite description on /rooms (living room, kitchen, baths, terraces). 4:3 landscape.",
      multiple: true,
      defaults: ["/rooms/set/3140-2021-0609-104.jpg", "/rooms/set/3000-2024-0927-110-a.jpg", "/rooms/set/3005-2024-0927-111-a.jpg", "/rooms/set/3110-2021-0609-105.jpg", "/rooms/set/3112-2019-0704-135.jpg", "/rooms/set/3115-2019-0729-202.jpg", "/rooms/set/3115-2025-0712-101.jpg", "/rooms/set/3120-2024-0927-106.jpg", "/rooms/set/3125-2021-0711-114.jpg", "/rooms/set/3135-2024-0927-108.jpg", "/rooms/set/3145-2019-0704-145.jpg", "/rooms/set/3165-2021-0826-200.jpg", "/rooms/set/3167-2025-0624-100.jpg", "/rooms/set/3175-2025-0916-111.jpg", "/rooms/set/0245-2024-0706-101.jpg", "/rooms/set/0280-2024-0927-175.jpg", "/rooms/set/0281-2019-0710-204.jpg", "/rooms/set/0285-2021-0829-600.jpg", "/rooms/set/0290-2015-0727-131.jpg", "/rooms/set/0295-2019-1003-100.jpg", "/rooms/set/3205-2023-0129-106.jpg", "/rooms/set/3210-2022-1120-228.jpg", "/rooms/set/3230-2022-1120-218.jpg", "/rooms/set/3235-2022-1120-219.jpg", "/rooms/set/3240-2024-1102-129-a.jpg", "/rooms/set/3310-2023-0128-103.jpg", "/rooms/set/3315-2023-0128-111.jpg", "/rooms/set/3320-2026-1105-160.jpg", "/rooms/set/3400-2024-1102-133.jpg", "/rooms/set/3405-2019-0418-115.jpg", "/rooms/set/3410-2019-0418-118.jpg", "/rooms/set/3415-2024-1101-221.jpg", "/rooms/set/3502-2022-1120-236.jpg", "/rooms/set/3510-2022-1116-201.jpg", "/rooms/set/3514-2022-1120-243.jpg", "/rooms/set/3516-2022-1120-242.jpg", "/rooms/set/3532-2022-1120-259.jpg", "/rooms/set/3534-2023-0129-127.jpg", "/rooms/set/3546-2024-1102-163.jpg", "/rooms/set/3548-2024-1102-180.jpg", "/rooms/set/3560-2023-0618-135.jpg", "/rooms/set/3562-2023-0618-600.jpg", "/rooms/set/3563-2023-0618-110.jpg", "/rooms/set/3586-2022-1120-209.jpg", "/rooms/set/3590-2023-0129-112.jpg", "/rooms/set/3602-2022-1120-273.jpg", "/rooms/set/3606-2023-0129-123.jpg", "/rooms/set/3608-2022-1120-274.jpg", "/rooms/set/3610-2023-0128-168.jpg", "/rooms/set/3620-2022-1120-284.jpg", "/rooms/set/3622-2022-1120-283.jpg", "/rooms/set/3626-2024-1101-224-a.jpg", "/rooms/set/3630-2024-1102-147.jpg", "/rooms/set/3634-2024-1102-143.jpg", "/rooms/set/5525-2024-0111-100.jpg", "/rooms/set/5535-2019-0418-103.jpg", "/rooms/set/5545-2026-1105-146.jpg", "/rooms/set/5575-2025-0329-104.jpg", "/rooms/set/5580-2024-0625-105.jpg", "/rooms/set/5595-2023-0328-100.jpg"]
    },
    rooms_common: {
      label: "The Farm's Recreational Gear & Game Rooms",
      hint: "Pool, patio, exercise room, gear, gardens. 4:3 landscape.",
      multiple: true,
      defaults: ["/rooms/set/4700-2024-0729-100.jpg", "/rooms/set/4701-2026-0206-106-a.jpg", "/rooms/set/4702-2024-0729-105.jpg", "/rooms/set/4703-2021-0120-104.jpg", "/rooms/set/4705-2025-0911-101.jpg", "/rooms/set/4706-2025-0911-102.jpg", "/rooms/set/4708-2025-0911-103.jpg", "/rooms/set/4710-2025-0911-109.jpg", "/rooms/set/4712-2025-0911-110.jpg", "/rooms/set/4718-2025-0911-112-b.jpg", "/rooms/set/4720-2025-0911-113.jpg", "/rooms/set/4726-2025-0911-108.jpg", "/rooms/set/4728-2025-0911-104.jpg", "/rooms/set/4730-2025-0911-106.jpg", "/rooms/set/4732-2025-0911-105.jpg", "/rooms/set/4800-2018-0513-100-a.jpg", "/rooms/set/4800-2021-0711-108.jpg"]
    },
    room_koukouvayia: {
      label: "Rooms page — Koukouvayia Suite (Main House)",
      hint: "Slideshow for the Koukouvayia Suite, shown in its house and in the Entire Estate list. 4:3 landscape.",
      multiple: true,
      defaults: ["/rooms/set/1505-2019-1105-106.jpg", "/rooms/set/1510-2019-1105-116.jpg", "/rooms/set/1515-2019-1105-101.jpg", "/rooms/set/1520-2019-1122-105.jpg", "/rooms/set/1525-2019-1105-108.jpg", "/rooms/set/1530-2019-1105-124.jpg", "/rooms/set/1535-2019-1106-108.jpg", "/rooms/set/1540-2021-0527-200.jpg", "/rooms/set/1545-2019-1105-119.jpg"]
    },
    room_falcon: {
      label: "Rooms page — Falcons’ Nest (Main House)",
      hint: "Slideshow for the Falcons’ Nest, shown in its house and in the Entire Estate list. 4:3 landscape.",
      multiple: true,
      defaults: ["/rooms/set/1550-2019-1127-100.jpg", "/rooms/set/1552-2019-1127-107.jpg", "/rooms/set/1554-2019-1030-111.jpg", "/rooms/set/1555-2019-1127-111.jpg", "/rooms/set/1556-2019-1030-119.jpg", "/rooms/set/1562-2015-0815-116.jpg"]
    },
    room_griffon: {
      label: "Rooms page — Griffons’ Nest (Main House)",
      hint: "Slideshow for the Griffons’ Nest, shown in its house and in the Entire Estate list. 4:3 landscape.",
      multiple: true,
      defaults: ["/rooms/set/1580-2019-1120-101.jpg", "/rooms/set/1582-2019-1120-104.jpg", "/rooms/set/1584-2019-1120-105.jpg", "/rooms/set/1586-2025-0720-102.jpg", "/rooms/set/1588-2025-0720-103.jpg", "/rooms/set/1590-2025-0720-104.jpg", "/rooms/set/1592-2017-0728-245.jpg"]
    },
    room_hawk: {
      label: "Rooms page — Hawks’ Nest (Guest House)",
      hint: "Slideshow for the Hawks’ Nest, shown in its house and in the Entire Estate list. 4:3 landscape.",
      multiple: true,
      defaults: ["/rooms/set/2505-2024-1008-105.jpg", "/rooms/set/2510-2024-1008-104.jpg", "/rooms/set/2515-2024-1008-100.jpg", "/rooms/set/2530-2019-0727-106.jpg", "/rooms/set/2540-2024-1008-110.jpg", "/rooms/set/2545-2020-0131-105.jpg", "/rooms/set/2550-2020-0131-110.jpg"]
    },
    room_crow: {
      label: "Rooms page — Crows’ Nest (Guest House)",
      hint: "Slideshow for the Crows’ Nest, shown in its house and in the Entire Estate list. 4:3 landscape.",
      multiple: true,
      defaults: ["/rooms/set/2560-2019-1019-112.jpg", "/rooms/set/2565-2024-1008-117.jpg", "/rooms/set/2570-2019-1019-116.jpg", "/rooms/set/2575-2016-0806-100.jpg", "/rooms/set/2580-2018-0814-100.jpg", "/rooms/set/2590-2020-0131-101.jpg", "/rooms/set/2595-2015-0815-115.jpg"]
    },
    room_pheasant: {
      label: "Rooms page — Pheasants’ Nest (Garden Suite)",
      hint: "Slideshow for the Pheasants’ Nest, shown in its house and in the Entire Estate list. 4:3 landscape.",
      multiple: true,
      defaults: ["/rooms/set/3502-2022-1120-236.jpg", "/rooms/set/3504-2022-1120-235.jpg", "/rooms/set/3506-2024-1102-152.jpg", "/rooms/set/3508-2024-1102-153.jpg", "/rooms/set/3510-2022-1116-201.jpg", "/rooms/set/3512-2022-1105-105.jpg", "/rooms/set/3514-2022-1120-243.jpg", "/rooms/set/3516-2022-1120-242.jpg", "/rooms/set/3518-2022-1120-249.jpg", "/rooms/set/3520-2022-1120-248.jpg"]
    },
    room_partridge: {
      label: "Rooms page — Partridges’ Nest (Garden Suite)",
      hint: "Slideshow for the Partridges’ Nest, shown in its house and in the Entire Estate list. 4:3 landscape.",
      multiple: true,
      defaults: ["/rooms/set/3530-2024-1102-159-a.jpg", "/rooms/set/3532-2022-1120-259.jpg", "/rooms/set/3534-2023-0129-127.jpg", "/rooms/set/3536-2022-1120-268.jpg", "/rooms/set/3538-2023-0128-154.jpg", "/rooms/set/3540-2022-1120-267.jpg", "/rooms/set/3542-2024-1102-174.jpg", "/rooms/set/3546-2024-1102-163.jpg", "/rooms/set/3548-2024-1102-180.jpg", "/rooms/set/3550-2024-1102-164.jpg", "/rooms/set/3552-2024-1102-181.jpg", "/rooms/set/3554-2024-1102-176.jpg", "/rooms/set/3556-2024-1102-160.jpg"]
    },
    room_swallow: {
      label: "Rooms page — Swallows’ Nest (Garden Suite)",
      hint: "Slideshow for the Swallows’ Nest, shown in its house and in the Entire Estate list. 4:3 landscape.",
      multiple: true,
      defaults: ["/rooms/set/3560-2023-0618-135.jpg", "/rooms/set/3561-2024-1102-182.jpg", "/rooms/set/3562-2023-0618-600.jpg", "/rooms/set/3563-2023-0618-110.jpg", "/rooms/set/3564-2023-0618-100.jpg", "/rooms/set/3565-2023-0618-215.jpg", "/rooms/set/3566-2023-0618-210.jpg", "/rooms/set/3567-2023-0618-221.jpg", "/rooms/set/3568-2023-0618-223.jpg", "/rooms/set/3569-2023-0618-702.jpg", "/rooms/set/3570-2023-0618-405.jpg", "/rooms/set/3571-2023-0618-406.jpg", "/rooms/set/3573-2023-0618-401.jpg", "/rooms/set/3574-2023-0619-110.jpg", "/rooms/set/3576-2023-0618-704.jpg", "/rooms/set/3578-2023-0618-703.jpg"]
    },
    room_chaperone: {
      label: "Rooms page — Starlings’ Nest (Garden Suite)",
      hint: "Slideshow for the Starlings’ Nest, shown in its house and in the Entire Estate list. 4:3 landscape.",
      multiple: true,
      defaults: ["/rooms/set/3582-2022-1120-211.jpg", "/rooms/set/3586-2022-1120-209.jpg", "/rooms/set/3588-2022-1120-232.jpg", "/rooms/set/3590-2023-0129-112.jpg"]
    }

  },

  /* ---------- Cretan Destination Retreats ---------- */
  rpl: {
    hero: {
      label: 'Hero — main banner',
      hint: 'Wide landscape image at the top of the homepage. 2400×1600px ideal.',
      multiple: false,
      defaults: ['https://retreatplaylove.com/assets/images/image01.png?v=7758b6f7']
    },
    intro: {
      label: 'About / Hosts panel',
      hint: 'Photo of Heidi & Richard, or a candid hosting moment. 4:5 portrait.',
      multiple: false,
      defaults: ['https://retreatplaylove.com/assets/images/image02.jpg?v=7758b6f7']
    },
    photography: {
      label: 'Photography Retreat — feature image',
      hint: 'Should evoke landscape photography on Crete.',
      multiple: false,
      defaults: ['https://retreatplaylove.com/assets/images/image06.jpg?v=7758b6f7']
    },
    trek: {
      label: 'White Mountain Trek — feature image',
      hint: 'High alpine, dramatic. Lefka Ori scenery.',
      multiple: false,
      defaults: ['https://retreatplaylove.com/assets/images/image05.jpg?v=7758b6f7']
    },
    cities: {
      label: 'Cities of History — feature image',
      hint: 'Thessaloniki, Olympus or ancient sites.',
      multiple: false,
      defaults: ['https://retreatplaylove.com/assets/images/image04.jpg?v=7758b6f7']
    },
    harvest: {
      label: 'Cretan Harvest — feature image',
      hint: 'Olive groves, harvest, vineyards, food.',
      multiple: false,
      defaults: ['https://retreatplaylove.com/assets/images/image07.jpg?v=7758b6f7']
    },
    custom: {
      label: 'Custom itinerary — feature image',
      hint: 'Something evocative of personal, off-the-beaten-path travel.',
      multiple: false,
      defaults: ['https://images.squarespace-cdn.com/content/v1/693ebd5cd625ea5b123f1a7e/1765913276068-WMFI73UGU4W9E032AF91/VKF9.png']
    }
  }
};

/* ---------- API helpers ---------- */

let _cachedOverrides = null;

async function loadOverrides() {
  if (_cachedOverrides) return _cachedOverrides;
  try {
    const res = await fetch('/api/photos');
    _cachedOverrides = await res.json();
    return _cachedOverrides;
  } catch {
    return {};
  }
}

async function putPhotoSlot(site, slot, file) {
  const fd = new FormData();
  fd.append('image', file);
  const res = await fetch(`/api/photos/${site}/${slot}`, { method: 'PUT', body: fd });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: res.statusText }));
    throw new Error(err.error || res.statusText);
  }
  const data = await res.json();
  if (_cachedOverrides) {
    if (!_cachedOverrides[site]) _cachedOverrides[site] = {};
    _cachedOverrides[site][slot] = [data.url];
  }
  return data.url;
}

async function appendPhotoSlot(site, slot, file) {
  const fd = new FormData();
  fd.append('image', file);
  const res = await fetch(`/api/photos/${site}/${slot}`, { method: 'POST', body: fd });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: res.statusText }));
    throw new Error(err.error || res.statusText);
  }
  const data = await res.json();
  if (_cachedOverrides) {
    if (!_cachedOverrides[site]) _cachedOverrides[site] = {};
    _cachedOverrides[site][slot] = data.urls;
  }
  return data.urls;
}

async function deletePhotoSlot(site, slot) {
  const res = await fetch(`/api/photos/${site}/${slot}`, { method: 'DELETE' });
  if (!res.ok) throw new Error(res.statusText);
  if (_cachedOverrides?.[site]) delete _cachedOverrides[site][slot];
}

async function deletePhotoSlotAt(site, slot, index) {
  const res = await fetch(`/api/photos/${site}/${slot}/${index}`, { method: 'DELETE' });
  if (!res.ok) throw new Error(res.statusText);
  if (_cachedOverrides?.[site]?.[slot]) {
    _cachedOverrides[site][slot].splice(index, 1);
    if (_cachedOverrides[site][slot].length === 0) delete _cachedOverrides[site][slot];
  }
}

async function resetAllPhotos() {
  const res = await fetch('/api/photos', { method: 'DELETE' });
  if (!res.ok) throw new Error(res.statusText);
  _cachedOverrides = null;
}

/* ---------- Resolution helpers ---------- */

function getPhotoUrlFromOverrides(siteKey, slotKey, overrides, index = 0) {
  const userUrls = overrides[siteKey]?.[slotKey];
  if (userUrls && userUrls[index]) return userUrls[index];
  const slot = PHOTO_REGISTRY[siteKey]?.[slotKey];
  if (!slot) return null;
  return slot.defaults[index] || slot.defaults[0] || null;
}

function getAllUrlsForSlot(siteKey, slotKey, overrides) {
  const userUrls = overrides[siteKey]?.[slotKey];
  if (userUrls && userUrls.length) return userUrls;
  return PHOTO_REGISTRY[siteKey]?.[slotKey]?.defaults || [];
}

/* Apply overrides to all data-photo-slot images on the page. Async — called once on load. */
async function applyPhotoOverrides(root = document) {
  const imgs = root.querySelectorAll('img[data-photo-slot]');
  if (!imgs.length) return;
  const overrides = await loadOverrides();
  imgs.forEach(img => {
    const [siteKey, slotKey] = img.dataset.photoSlot.split(':');
    const urls = getAllUrlsForSlot(siteKey, slotKey, overrides);
    if (!urls.length) return;
    if (urls.length > 1 && typeof window.buildCarousel === 'function') {
      window.buildCarousel(img, urls);
    } else {
      if (img.src !== urls[0]) img.src = urls[0];
      img.style.cursor = 'zoom-in';
      img.addEventListener('click', () => {
        if (typeof window.openLightbox === 'function') window.openLightbox(urls, 0);
      });
    }
  });
}

/* Auto-apply on load. */
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => applyPhotoOverrides());
} else {
  applyPhotoOverrides();
}
