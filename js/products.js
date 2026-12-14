/**
 * PHANTOM GARAGE — Demo Product Catalogue, Categories & Motorcycle Compatibility Data
 * NOTE: All products, specifications, stock counts, and RM prices are fictional
 * demonstration data. Compatibility lists are model-family guidance only — never
 * universal fitment. Verify model year, engine variant, and part number before ordering.
 */

window.PHANTOM_DATA = (function () {
  'use strict';

  const FITMENT_DISCLAIMER =
    'Compatibility listed is model-family guidance only and does NOT represent universal fitment. Exact fitment must be verified by model year, engine variant (Carburetor/FI, generation V1–V8), and OEM/aftermarket part number prior to installation.';

  const MOTORCYCLES = [
    {
      id: 'yamaha-lc135',
      name: 'Yamaha LC135',
      make: 'Yamaha',
      shortName: 'LC135',
      engineSpec: '135cc SOHC 4-Valve Liquid-Cooled (Carb V1–V7 / FI V8)',
      platformNote: 'Verify 4-speed / 5-speed clutch spec and Carb vs FI generation.'
    },
    {
      id: 'yamaha-y15zr',
      name: 'Yamaha Y15ZR',
      make: 'Yamaha',
      shortName: 'Y15ZR',
      engineSpec: '150cc SOHC 4-Valve Liquid-Cooled Fuel Injection (V1–V2)',
      platformNote: 'Verify V1 / V2 ECU pinout, cylinder bore spec, and 5-speed clutch basket.'
    },
    {
      id: 'yamaha-y16zr',
      name: 'Yamaha Y16ZR',
      make: 'Yamaha',
      shortName: 'Y16ZR',
      engineSpec: '155cc SOHC VVA 4-Valve Liquid-Cooled FI (6-Speed Assist & Slipper)',
      platformNote: 'Verify VVA cylinder head clearances, 6-speed clutch spec, and ECU connector.'
    },
    {
      id: 'honda-rs150r',
      name: 'Honda RS150R',
      make: 'Honda',
      shortName: 'RS150R',
      engineSpec: '150cc DOHC 4-Valve Liquid-Cooled Fuel Injection (V1–V2)',
      platformNote: 'Verify DOHC valvetrain dimensions, RS150R/RS-X harness pinout, and bore pitch.'
    },
    {
      id: 'honda-wave-125',
      name: 'Honda Wave 125',
      make: 'Honda',
      shortName: 'Wave 125',
      engineSpec: '125cc SOHC 2-Valve Air-Cooled (Carb / S / R / Ultimo)',
      platformNote: 'Verify Wave 125S/125R/125X carb manifold bolt pattern and CDI socket type.'
    },
    {
      id: 'suzuki-raider-r150',
      name: 'Suzuki Raider R150',
      make: 'Suzuki',
      shortName: 'Raider R150',
      engineSpec: '147cc DOHC 4-Valve Oil/Liquid-Cooled (Carb / FI)',
      platformNote: 'Verify Carburetor vs FI generation, oil-cooled vs liquid-cooled cylinder geometry.'
    }
  ];

  const CATEGORIES = [
    {
      slug: 'engine-parts',
      code: '01',
      name: 'Engine Parts',
      shortDesc: 'Ceramic cylinder blocks, forged high-compression pistons, and MLS sealing kits built for sustained RPM.',
      focus: 'Bore Stability, Thermal Dissipation & Compression Integrity',
      image: 'assets/images/product-cylinder-block.jpg'
    },
    {
      slug: 'fuel-system',
      code: '02',
      name: 'Fuel System',
      shortDesc: 'Precision flat-slide carburetors and calibrated brass jet kits for crisp throttle modulation.',
      focus: 'Air-Fuel Atomization & Mid-to-Top-End Response',
      image: 'assets/images/product-carburetor.jpg'
    },
    {
      slug: 'camshaft-valve',
      code: '03',
      name: 'Camshaft & Valve',
      shortDesc: 'High-lift CNC-ground street camshafts and swirl-polished stainless valves for stronger breathing.',
      focus: 'Volumetric Efficiency & High-RPM Valvetrain Stability',
      image: 'assets/images/product-camshaft.jpg'
    },
    {
      slug: 'ignition-system',
      code: '04',
      name: 'Ignition System',
      shortDesc: 'Programmable FI ECU modules, racing CDI curves, and high-output coils for cleaner combustion.',
      focus: 'Ignition Timing Precision & Stronger Spark Energy',
      image: 'assets/images/product-ecu.jpg'
    },
    {
      slug: 'transmission',
      code: '05',
      name: 'Transmission',
      shortDesc: 'Heavy-duty Kevlar-carbon clutch plates and high-tensile spring sets engineered to stop clutch slip.',
      focus: 'Torque Transfer & Consistent Lever Engagement',
      image: 'assets/images/product-clutch-plate.jpg'
    }
  ];

  const PRODUCTS = [
    {
      id: 'PG-ENG-001',
      name: 'Racing Cylinder Block Kit',
      price: 289,
      category: 'engine-parts',
      categoryName: 'Engine Parts',
      image: 'assets/images/product-cylinder-block.jpg',
      featured: true,
      stockStatus: 'In Stock',
      stockCount: 14,
      shortDesc: '62mm Nikasil-ceramic plated aluminum cylinder block kit engineered for improved heat dissipation and bore durability.',
      description:
        'Machined from high-silicon die-cast aluminum and lined with a low-friction ceramic-composite bore coating, the Phantom Garage Racing Cylinder Block Kit is built for Malaysian street-spec and track-day kapcai upgrades. Enlarged water jacket channels stabilize operating temperatures under prolonged highway and spirited riding loads. Supplied as a model-specific part number — select exact engine code prior to installation.',
      specs: [
        { label: 'Bore Diameter', value: '62.0 mm (Model-Specific SKU)' },
        { label: 'Liner Coating', value: 'Ceramic-Composite Plated Sleeve' },
        { label: 'Body Material', value: 'High-Silicon ADC12 Cast Aluminum' },
        { label: 'Cooling Spec', value: 'Liquid-Cooled High-Flow Water Jacket' },
        { label: 'Included Hardware', value: 'Cylinder Block, Matched Piston Ring Spec Sheet' },
        { label: 'Catalogue Note', value: 'Demo Product Specification (Fictional Sample)' }
      ],
      compatibleModels: [
        {
          model: 'Yamaha LC135',
          note: 'Verify LC135 V1–V7 vs V8 FI crankcase deck clearance and water passage alignment.'
        },
        {
          model: 'Yamaha Y15ZR',
          note: 'Fits Y15ZR V1/V2 150cc block stud pitch; requires matching 62mm piston and ECU remap.'
        }
      ]
    },
    {
      id: 'PG-ENG-002',
      name: 'High Compression Piston Kit',
      price: 129,
      category: 'engine-parts',
      categoryName: 'Engine Parts',
      image: 'assets/images/product-piston-kit.jpg',
      featured: true,
      stockStatus: 'In Stock',
      stockCount: 22,
      shortDesc: 'CNC-machined forged aluminum high-dome piston with molybdenum skirt coating, hardened pin, and nitride rings.',
      description:
        'Designed for sharper mid-range torque and crisper throttle pickup, this High Compression Piston Kit pairs a forged alloy crown with precision-milled valve reliefs and a low-drag molybdenum disulfide skirt coating. Built to resist thermal expansion under elevated cylinder pressures. Always measure piston-to-valve clearance and squish band height during assembly.',
      specs: [
        { label: 'Construction', value: 'Forged 4032 Aluminum Alloy, CNC Machined' },
        { label: 'Crown Profile', value: 'High-Compression Dome w/ Deep Valve Pockets' },
        { label: 'Skirt Coating', value: 'Low-Friction Molybdenum Coating' },
        { label: 'Wrist Pin', value: '14 mm Hardened Chromoly Steel + Circlips' },
        { label: 'Ring Pack', value: 'Nitrided Top Ring, Tapered Second, 3-Piece Oil' },
        { label: 'Catalogue Note', value: 'Demo Product Specification (Fictional Sample)' }
      ],
      compatibleModels: [
        {
          model: 'Yamaha LC135',
          note: 'Verify bore diameter (57mm–62mm variants) and pin height by model year.'
        },
        {
          model: 'Yamaha Y15ZR',
          note: 'Verify piston dome clearance against stock vs ported cylinder head.'
        },
        {
          model: 'Yamaha Y16ZR',
          note: 'Verify VVA intake valve relief geometry and compression ratio with RON97 fuel.'
        }
      ]
    },
    {
      id: 'PG-ENG-003',
      name: 'Engine Gasket Set',
      price: 45,
      category: 'engine-parts',
      categoryName: 'Engine Parts',
      image: 'assets/images/product-gasket-set.jpg',
      featured: false,
      stockStatus: 'In Stock',
      stockCount: 38,
      shortDesc: 'Multi-layer steel (MLS) head gasket and Viton top-end overhaul seal set for high-compression builds.',
      description:
        'A reliable top-end build starts with consistent sealing under elevated combustion pressure. This Phantom Garage Engine Gasket Set combines a precision laser-cut multi-layer steel head gasket with high-temperature base, exhaust, tensioner, and oil-resistant Viton seals to prevent coolant seepage and compression loss.',
      specs: [
        { label: 'Head Gasket Type', value: 'Multi-Layer Steel (MLS) w/ Embossed Fire Ring' },
        { label: 'Thickness Spec', value: '0.50 mm Compressed (Model-Specific Cut)' },
        { label: 'Auxiliary Seals', value: 'Base Gasket, Tensioner, Exhaust & Viton O-Rings' },
        { label: 'Thermal Rating', value: 'Up to 260°C Continuous Sealing Stability' },
        { label: 'Application', value: 'Top-End Overhaul / Big-Bore Assembly' },
        { label: 'Catalogue Note', value: 'Demo Product Specification (Fictional Sample)' }
      ],
      compatibleModels: [
        {
          model: 'Yamaha Y15ZR',
          note: 'Match bore cut (57mm stock vs 62mm/63mm big bore) and cooling port pattern.'
        },
        {
          model: 'Yamaha Y16ZR',
          note: 'Verify 155cc VVA cylinder head dowels and coolant gallery shape.'
        },
        {
          model: 'Honda RS150R',
          note: 'Requires dedicated Honda DOHC RS150R part variant; do not cross-fit Yamaha cuts.'
        }
      ]
    },
    {
      id: 'PG-FUL-004',
      name: 'Performance Carburetor',
      price: 189,
      category: 'fuel-system',
      categoryName: 'Fuel System',
      image: 'assets/images/product-carburetor.jpg',
      featured: true,
      stockStatus: 'In Stock',
      stockCount: 11,
      shortDesc: '28mm CNC-finished flat-slide performance carburetor delivering rapid throttle response for carbureted kapcai.',
      description:
        'Engineered strictly for carbureted kapcai platforms, our 28mm flat-slide Performance Carburetor improves intake airflow velocity and fuel atomization across the rev range. Features a hard-anodized D-slide throttle valve, precision venturi finish, brass idle mixture screw, and billet drain plug for fast jetting changes at the workshop or circuit.',
      specs: [
        { label: 'Venturi Bore', value: '28 mm Flat-Slide (D-Slide Profile)' },
        { label: 'Body Material', value: 'Hard-Anodized Cast & CNC-Finished Aluminum' },
        { label: 'Baseline Jetting', value: 'Main Jet #115 / Pilot Jet #38 (Tunable)' },
        { label: 'Fuel Architecture', value: 'Carbureted Engines Only (Not for FI Models)' },
        { label: 'Tuning Access', value: 'Quick-Drain Float Bowl Hex Cap' },
        { label: 'Catalogue Note', value: 'Demo Product Specification (Fictional Sample)' }
      ],
      compatibleModels: [
        {
          model: 'Yamaha LC135',
          note: 'Carburetor models (V1–V7) only; requires matching 28mm intake manifold rubber.'
        },
        {
          model: 'Honda Wave 125',
          note: 'Carburetor Wave 125S/125R models; verify manifold angle, throttle cable, and airbox clearance.'
        },
        {
          model: 'Suzuki Raider R150',
          note: 'Carburetor Raider R150 variants only (not FI); verify intake boot diameter and cable length.'
        }
      ]
    },
    {
      id: 'PG-FUL-005',
      name: 'Carburetor Jet Kit',
      price: 29,
      category: 'fuel-system',
      categoryName: 'Fuel System',
      image: 'assets/images/product-jet-kit.jpg',
      featured: false,
      stockStatus: 'In Stock',
      stockCount: 45,
      shortDesc: 'Precision-drilled solid brass main jet, pilot jet, and needle tuning kit for accurate AFR dialing.',
      description:
        'Eliminate flat spots, lean top-end surges, and bogging after exhaust or cylinder upgrades. Each jet in the Phantom Garage Carburetor Jet Kit is CNC-machined from solid brass and flow-checked for consistent orifice tolerances, organized in a compact anodized workshop tray for rapid roadside or dyno tuning.',
      specs: [
        { label: 'Material', value: 'CNC-Machined C36000 Solid Brass' },
        { label: 'Main Jet Range', value: '10 Sizes (#100 to #128, Hex/Round Spec by Variant)' },
        { label: 'Pilot Jet Range', value: '5 Sizes (#32 to #42)' },
        { label: 'Accessories', value: '2x Tapered Jet Needles + E-Clip Set' },
        { label: 'Compatibility Rule', value: 'Verify Carburetor Thread Spec (PWK/PE/VM)' },
        { label: 'Catalogue Note', value: 'Demo Product Specification (Fictional Sample)' }
      ],
      compatibleModels: [
        {
          model: 'Yamaha LC135',
          note: 'Matches aftermarket PWK/PE carburetors and selected LC135 carb setups; verify thread pitch.'
        },
        {
          model: 'Honda Wave 125',
          note: 'For carbureted Wave 125 builds; confirm OEM Keihin vs aftermarket carb jet thread type.'
        },
        {
          model: 'Suzuki Raider R150',
          note: 'For carbureted Raider R150 setups; confirm Mikuni BS26 vs flat-slide carb thread spec.'
        }
      ]
    },
    {
      id: 'PG-CAM-006',
      name: 'Street Performance Camshaft',
      price: 159,
      category: 'camshaft-valve',
      categoryName: 'Camshaft & Valve',
      image: 'assets/images/product-camshaft.jpg',
      featured: true,
      stockStatus: 'In Stock',
      stockCount: 9,
      shortDesc: 'CNC-ground hardened billet steel Stage 1 street camshaft profiled for stronger mid-range pull and clean idle.',
      description:
        'Precision-ground from chilled billet tool steel and heat-treated for lobe durability, the Phantom Garage Street Performance Camshaft extends valve duration and lift without sacrificing daily rideability in Malaysian traffic. Paired with sealed low-friction cam bearings and balanced ramp profiles to reduce valvetrain noise.',
      specs: [
        { label: 'Profile Grade', value: 'Stage 1 Street / Touring Performance' },
        { label: 'Material', value: 'CNC-Ground Hardened Billet Alloy Steel' },
        { label: 'Lift Increase', value: '+0.65 mm Over OEM Baseline (Model-Specific)' },
        { label: 'Bearings', value: 'Pre-Installed High-Speed Sealed Ball Bearings' },
        { label: 'Recommended Pairing', value: 'Valve Clearance Check & Fuel/ECU Re-Tuning' },
        { label: 'Catalogue Note', value: 'Demo Product Specification (Fictional Sample)' }
      ],
      compatibleModels: [
        {
          model: 'Yamaha LC135',
          note: 'Verify LC135 decompression pin spec and head generation (V1–V7 vs V8).'
        },
        {
          model: 'Yamaha Y15ZR',
          note: 'Fits SOHC Y15ZR V1/V2 cylinder head; requires ECU fuel/ignition calibration.'
        },
        {
          model: 'Honda Wave 125',
          note: 'Requires dedicated Wave 125 2-valve SOHC part number; verify cam sprocket bolt pattern.'
        }
      ]
    },
    {
      id: 'PG-CAM-007',
      name: 'Stainless Valve Set',
      price: 99,
      category: 'camshaft-valve',
      categoryName: 'Camshaft & Valve',
      image: 'assets/images/product-valve-set.jpg',
      featured: false,
      stockStatus: 'Low Stock — 5 Left',
      stockCount: 5,
      shortDesc: 'Swirl-polished heat-resistant stainless steel intake and exhaust valve set built for high-RPM reliability.',
      description:
        'Built from martensitic and austenitic heat-resistant stainless steel alloys, our Stainless Valve Set improves port flow transition while resisting head warping and stem wear at sustained high RPM. Ideal for ported cylinder heads and camshaft upgrades. Always verify seat cutting diameter and stem length by engine variant.',
      specs: [
        { label: 'Valve Head Spec', value: 'Oversize 22 mm Intake / 19 mm Exhaust (Variant Dependent)' },
        { label: 'Alloy Spec', value: '21-4N Heat-Resistant Stainless Steel' },
        { label: 'Stem Finish', value: 'Hard-Chromed Low-Friction Stem' },
        { label: 'Set Contents', value: '4 Valves (2 Intake + 2 Exhaust) for 4-Valve Heads' },
        { label: 'Installation Note', value: 'Requires Professional Valve Seat Cutting & Lapping' },
        { label: 'Catalogue Note', value: 'Demo Product Specification (Fictional Sample)' }
      ],
      compatibleModels: [
        {
          model: 'Yamaha LC135',
          note: 'Confirm stock vs oversized seat rings and 4.5mm stem spec.'
        },
        {
          model: 'Yamaha Y15ZR',
          note: 'Compatible with ported/oversized Y15ZR cylinder heads; verify valve length.'
        },
        {
          model: 'Yamaha Y16ZR',
          note: 'Verify Y16ZR 155cc VVA cylinder head stem length and retainer lock grooves.'
        },
        {
          model: 'Honda RS150R',
          note: 'Requires RS150R DOHC shim-under-bucket valve length variant.'
        },
        {
          model: 'Suzuki Raider R150',
          note: 'Requires Raider R150 DOHC valve stem & head diameter variant.'
        }
      ]
    },
    {
      id: 'PG-IGN-008',
      name: 'Programmable ECU Module',
      price: 229,
      category: 'ignition-system',
      categoryName: 'Ignition System',
      image: 'assets/images/product-ecu.jpg',
      featured: true,
      stockStatus: 'In Stock',
      stockCount: 8,
      shortDesc: 'CNC billet-housed standalone programmable FI ECU with dual-map switching, RPM limiter adjustment, and PC tuning.',
      description:
        'Take full control of fuel injection pulse width, ignition advance tables, and rev-limiter strategy on modern fuel-injected Malaysian kapcai machines. Housed in a weather-sealed matte-black CNC billet aluminum chassis with finned thermal dissipation, the Phantom Garage Programmable ECU Module unlocks safe, dyno-verified tuning for exhaust, cam, and bore upgrades.',
      specs: [
        { label: 'Enclosure', value: 'CNC-Milled Anodized Billet Aluminum (IP65 Sealed)' },
        { label: 'Mapping Channels', value: '3D Fuel Table, 3D Ignition Advance, Rev Limit' },
        { label: 'Map Memory', value: '4 Selectable Maps (Street, Eco, Race, Wet)' },
        { label: 'Interface', value: 'USB / Calibration Cable Included (Model Harness Spec)' },
        { label: 'System Type', value: 'Fuel-Injected (FI) Motorcycles Only' },
        { label: 'Catalogue Note', value: 'Demo Product Specification (Fictional Sample)' }
      ],
      compatibleModels: [
        {
          model: 'Yamaha Y15ZR',
          note: 'Select exact V1 (single-socket) or V2 ECU pinout variant before ordering.'
        },
        {
          model: 'Yamaha Y16ZR',
          note: 'Requires Y16ZR VVA-enabled ECU part number with VVA activation RPM control.'
        },
        {
          model: 'Honda RS150R',
          note: 'Requires dedicated Honda RS150R V1/V2 connector pinout SKU; not interchangeable with Yamaha.'
        }
      ]
    },
    {
      id: 'PG-IGN-009',
      name: 'Racing CDI Unit',
      price: 89,
      category: 'ignition-system',
      categoryName: 'Ignition System',
      image: 'assets/images/product-cdi.svg',
      featured: false,
      stockStatus: 'In Stock',
      stockCount: 19,
      shortDesc: 'Digital un-restricted racing CDI with optimized timing advance curve for carbureted kapcai builds.',
      description:
        'Built for carbureted kapcai motorcycles seeking sharper upper-RPM pull without factory rev-cut bottlenecks, the Phantom Garage Racing CDI Unit uses a high-stability digital microprocessor to deliver accurate spark advance under rapid throttle transitions. Verify AC vs DC ignition system and plug pin count before ordering.',
      specs: [
        { label: 'Ignition Control', value: 'Microprocessor Digital Advance Curve' },
        { label: 'RPM Ceiling', value: 'Extended Safe Tuning Window (No Early Factory Cut)' },
        { label: 'Housing', value: 'Vibration-Potted Matte Black Composite + Gold Trim' },
        { label: 'Power System', value: 'DC / AC Variant Selected by Motorcycle Model' },
        { label: 'System Type', value: 'Carbureted Motorcycles Only (Not for FI Models)' },
        { label: 'Catalogue Note', value: 'Demo Product Specification (Fictional Sample)' }
      ],
      compatibleModels: [
        {
          model: 'Yamaha LC135',
          note: 'Fits carbureted LC135 V1–V7; verify 4-pin vs V2–V7 socket pinout and stator type.'
        },
        {
          model: 'Honda Wave 125',
          note: 'Fits carbureted Wave 125S/125R; confirm 4-pin/6-pin DC CDI plug layout.'
        },
        {
          model: 'Suzuki Raider R150',
          note: 'Fits carbureted Raider R150 models only; verify Thai/MY harness pin configuration.'
        }
      ]
    },
    {
      id: 'PG-IGN-010',
      name: 'High Output Ignition Coil',
      price: 69,
      category: 'ignition-system',
      categoryName: 'Ignition System',
      image: 'assets/images/product-ignition-coil.jpg',
      featured: false,
      stockStatus: 'In Stock',
      stockCount: 27,
      shortDesc: 'High-voltage racing ignition coil with silicone-insulated HT lead for stronger spark energy under high compression.',
      description:
        'High-compression pistons and enriched air-fuel mixtures demand higher secondary voltage to prevent misfire at peak RPM. This High Output Ignition Coil features low-loss copper windings, high-dielectric epoxy potting, and a heat-resistant red silicone HT lead with waterproof spark cap. Select Carb vs FI primary resistance variant.',
      specs: [
        { label: 'Secondary Output', value: 'Up to 38,000V High-Energy Spark Discharge' },
        { label: 'HT Lead', value: '7 mm Silicone-Insulated High-Temp Cable (Crimson)' },
        { label: 'Core Winding', value: 'Low-Resistance Oxygen-Free Copper Coil' },
        { label: 'Variant Selection', value: 'Separate Primary Ohms Spec for FI vs Carbureted Models' },
        { label: 'Mounting Pitch', value: 'Model-Specific Bracket Verification Required' },
        { label: 'Catalogue Note', value: 'Demo Product Specification (Fictional Sample)' }
      ],
      compatibleModels: [
        {
          model: 'Yamaha LC135',
          note: 'Order Carburetor primary-resistance coil variant for V1–V7 models.'
        },
        {
          model: 'Yamaha Y15ZR',
          note: 'Order FI-specific coil resistance variant to protect ECU ignition driver.'
        },
        {
          model: 'Yamaha Y16ZR',
          note: 'Order FI-specific coil resistance variant and verify mounting bolt spacing.'
        },
        {
          model: 'Honda RS150R',
          note: 'Order Honda FI primary-resistance variant and verify spade terminal polarity.'
        },
        {
          model: 'Honda Wave 125',
          note: 'Order Carburetor CDI coil variant; confirm single-bolt vs dual-bolt mount.'
        },
        {
          model: 'Suzuki Raider R150',
          note: 'Select Carb vs FI resistance variant matching your Raider R150 year.'
        }
      ]
    },
    {
      id: 'PG-TRN-011',
      name: 'Heavy Duty Clutch Plate Set',
      price: 79,
      category: 'transmission',
      categoryName: 'Transmission',
      image: 'assets/images/product-clutch-plate.jpg',
      featured: false,
      stockStatus: 'In Stock',
      stockCount: 16,
      shortDesc: 'Kevlar-carbon composite friction clutch plate set engineered for fade-free launches and modified torque loads.',
      description:
        'Prevent power loss under hard acceleration and high-RPM upshifts. Our Heavy Duty Clutch Plate Set uses a high-friction Kevlar-carbon compound bonded to precision-stamped alloy cores with oil-channel grooving to keep plates cool during intense urban commuting or track sessions. Pre-soak friction plates in fresh 4T motorcycle oil for 2 hours prior to fitment.',
      specs: [
        { label: 'Friction Compound', value: 'Kevlar-Carbon High-Temp Composite' },
        { label: 'Oil Management', value: 'Angled Micro-Groove Cooling Channels' },
        { label: 'Plate Count', value: '4 or 5 Friction Plates (Model-Specific Pack)' },
        { label: 'Engagement Feel', value: 'Positive Bite with Progressive Street Modulation' },
        { label: 'Pre-Fit Requirement', value: 'Soak in 4T Engine Oil Before Assembly' },
        { label: 'Catalogue Note', value: 'Demo Product Specification (Fictional Sample)' }
      ],
      compatibleModels: [
        {
          model: 'Yamaha Y15ZR',
          note: 'Fits Y15ZR 5-speed manual clutch basket; verify 4-plate stock vs 5-plate upgraded hub.'
        },
        {
          model: 'Yamaha Y16ZR',
          note: 'Requires Y16ZR Assist & Slipper (A&S) 3-plate/specific pack SKU — verify year.'
        },
        {
          model: 'Honda RS150R',
          note: 'Requires Honda RS150R 6-speed friction tooth profile variant.'
        },
        {
          model: 'Suzuki Raider R150',
          note: 'Requires Raider R150 5-plate tooth dimension variant.'
        }
      ]
    },
    {
      id: 'PG-TRN-012',
      name: 'Clutch Spring Set',
      price: 39,
      category: 'transmission',
      categoryName: 'Transmission',
      image: 'assets/images/product-clutch-spring.svg',
      featured: false,
      stockStatus: 'In Stock',
      stockCount: 31,
      shortDesc: 'High-tensile chrome-silicon racing clutch spring set (+20% clamping force) to eliminate high-RPM clutch slip.',
      description:
        'Wound from shot-peened chrome-silicon spring steel and heat-set to prevent coil sag, the Phantom Garage Clutch Spring Set delivers firmer clutch pack clamping pressure for big-bore, camshaft, and ECU-tuned kapcai builds without overly harsh lever effort.',
      specs: [
        { label: 'Wire Alloy', value: 'Shot-Peened Chrome-Silicon Spring Steel' },
        { label: 'Rate Increase', value: '+20% Clamping Force vs OEM Spec' },
        { label: 'Surface Finish', value: 'Corrosion-Resistant Black Oxide & Racing Gold Coating' },
        { label: 'Set Quantity', value: '4 Springs or 5 Springs (Verify Clutch Hub Spec)' },
        { label: 'Application', value: 'Street Performance & Modified Engine Torque' },
        { label: 'Catalogue Note', value: 'Demo Product Specification (Fictional Sample)' }
      ],
      compatibleModels: [
        {
          model: 'Yamaha LC135',
          note: 'Verify 4-speed auto-clutch vs 5-speed hand-clutch (4-spring) basket specification.'
        },
        {
          model: 'Yamaha Y15ZR',
          note: 'Verify standard 4-spring vs aftermarket 5-spring racing clutch hub.'
        },
        {
          model: 'Honda Wave 125',
          note: 'Verify Wave 125 clutch spring free length and outer coil diameter.'
        },
        {
          model: 'Honda RS150R',
          note: 'Requires RS150R 4-spring length & rate variant.'
        }
      ]
    }
  ];

  function getProductById(id) {
    return PRODUCTS.find((p) => p.id === id) || null;
  }

  function getCategoryBySlug(slug) {
    return CATEGORIES.find((c) => c.slug === slug) || null;
  }

  function getProductsByCategory(slug) {
    if (!slug || slug === 'all') return PRODUCTS.slice();
    return PRODUCTS.filter((p) => p.category === slug);
  }

  function getProductsByMotorcycle(modelName) {
    if (!modelName || modelName === 'all') return PRODUCTS.slice();
    return PRODUCTS.filter((p) =>
      p.compatibleModels.some((m) => m.model.toLowerCase() === modelName.toLowerCase())
    );
  }

  function getRelatedProducts(product, limit = 4) {
    if (!product) return PRODUCTS.slice(0, limit);
    const sameCategory = PRODUCTS.filter(
      (p) => p.id !== product.id && p.category === product.category
    );
    const sharedModels = PRODUCTS.filter(
      (p) =>
        p.id !== product.id &&
        p.category !== product.category &&
        p.compatibleModels.some((cm) =>
          product.compatibleModels.some((pm) => pm.model === cm.model)
        )
    );
    return [...sameCategory, ...sharedModels].slice(0, limit);
  }

  function formatRM(amount, includeDecimals = false) {
    const num = Number(amount) || 0;
    return includeDecimals ? `RM${num.toFixed(2)}` : `RM${Math.round(num)}`;
  }

  return {
    FITMENT_DISCLAIMER,
    MOTORCYCLES,
    CATEGORIES,
    PRODUCTS,
    getProductById,
    getCategoryBySlug,
    getProductsByCategory,
    getProductsByMotorcycle,
    getRelatedProducts,
    formatRM
  };
})();
