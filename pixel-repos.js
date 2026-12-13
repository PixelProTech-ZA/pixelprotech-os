/* PIXEL REPOS — every PixelProTech-ZA, AudioHospital and frequencyoasis web repo, running inside PixelProTech OS.
   Each repo was compiled into ONE offline file (app-<name>.html); the OS opens it in a window.
   Repos that cannot run in a browser (native desktop / Android) are listed honestly, never faked. */
(function(){
"use strict";
const OS=window.PixelOS;
if(!OS||!OS.api) return;
const {registerApp,openWindow,escapeHtml:esc}=OS.api;
const ORG="https://github.com/PixelProTech-ZA/";
const repoUrl=a=>"https://github.com/"+(a.org||"PixelProTech-ZA")+"/"+a.repo;
const REPOS=[
{
"id": "app-pixel-contacts",
"repo": "Pixel-Contacts",
"name": "Pixel Contacts",
"cat": "Office",
"w": 460,
"h": 720,
"file": "app-pixel-contacts.html",
"desc": "Contact book with a dial pad, QR card, import and backup. Everything stays on your device.",
"note": "",
"mode": "capsule",
"org": "PixelProTech-ZA"
},
{
"id": "app-pixel-files",
"repo": "Pixel-Files",
"name": "Pixel Files",
"cat": "Tools",
"w": 920,
"h": 640,
"file": "app-pixel-files.html",
"desc": "A private file vault on your device: add files and folders, find duplicate twins, keep notes, restore from trash.",
"note": "",
"mode": "capsule",
"org": "PixelProTech-ZA"
},
{
"id": "app-pixel-gallery",
"repo": "PIXEL-GALLERY",
"name": "Pixel Gallery",
"cat": "Media",
"w": 980,
"h": 680,
"file": "app-pixel-gallery.html",
"desc": "Sorts your photos by what can be measured in them: time, place, camera, colour, light, sharpness, duplicates. Everything stays on your device.",
"note": "",
"mode": "capsule",
"org": "PixelProTech-ZA"
},
{
"id": "app-pixelprotech-dictionary",
"repo": "PixelProTech-Dictionary",
"name": "PixelProTech Dictionary",
"cat": "Learn",
"w": 880,
"h": 680,
"file": "app-pixelprotech-dictionary.html",
"desc": "An IT dictionary by territory and level, from Foundation to Advanced, with a tracker for the terms you have traced.",
"note": "",
"mode": "capsule",
"org": "PixelProTech-ZA"
},
{
"id": "app-ugubhela-simon",
"repo": "Ugubhela-Simon",
"name": "Ugubhela Simon",
"cat": "Field Tech",
"w": 480,
"h": 780,
"file": "app-ugubhela-simon.html",
"desc": "Your IT fast bro: 34 guided fixes for PC, Wi-Fi and phone, a real device scan, PDF to text and tasks. Works offline.",
"note": "",
"mode": "capsule",
"org": "PixelProTech-ZA"
},
{
"id": "app-bulk-email",
"repo": "Bulk-Email-Sender",
"name": "Bulk Email Sender",
"cat": "Office",
"w": 560,
"h": 700,
"file": "app-bulk-email.html",
"desc": "Batch recipient lists into mailto links.",
"note": "",
"mode": "capsule",
"org": "PixelProTech-ZA"
},
{
"id": "app-on-site-bios",
"repo": "ON-SITE-BIOS",
"name": "On-Site BIOS",
"cat": "Field Tech",
"w": 900,
"h": 640,
"file": "app-on-site-bios.html",
"desc": "Field diagnostic and decision system for on-site computer technicians.",
"note": "",
"mode": "capsule",
"org": "PixelProTech-ZA"
},
{
"id": "app-onyx",
"repo": "Onyx",
"name": "Onyx",
"cat": "Internet",
"w": 1000,
"h": 660,
"file": "app-onyx.html",
"desc": "Onyx — an operating workspace for browsing, projects, knowledge and development, by PixelProTech Solutions.",
"note": "Desktop (Electron) features need the native build; the web view runs here.",
"mode": "capsule",
"org": "PixelProTech-ZA"
},
{
"id": "app-pixel-calendar",
"repo": "PIXEL-CALENDAR",
"name": "Pixel Calendar",
"cat": "Tools",
"w": 960,
"h": 660,
"file": "app-pixel-calendar.html",
"desc": "Pixel Calendar — a local-first temporal instrument by PixelProTech Solutions.",
"note": "",
"mode": "capsule",
"org": "PixelProTech-ZA"
},
{
"id": "app-office-hr",
"repo": "PIXEL-OFFICE-HR-by-PixelProTech",
"name": "Pixel Office HR",
"cat": "Office",
"w": 960,
"h": 660,
"file": "app-office-hr.html",
"desc": "HR admin for small offices.",
"note": "",
"mode": "capsule",
"org": "PixelProTech-ZA"
},
{
"id": "app-warehouse-pro",
"repo": "PIXEL-WAREHOUSE-PRO",
"name": "Warehouse Pro",
"cat": "Office",
"w": 960,
"h": 660,
"file": "app-warehouse-pro.html",
"desc": "Browser-based warehouse receiving, inventory and barcode scanning platform by PixelProTech Solutions.",
"note": "",
"mode": "capsule",
"org": "PixelProTech-ZA"
},
{
"id": "app-pixel-weather",
"repo": "PIXEL-WEATHER",
"name": "Pixel Weather",
"cat": "Tools",
"w": 900,
"h": 660,
"file": "app-pixel-weather.html",
"desc": "Pixel Weather — a living weather instrument by PixelProTech Solutions.",
"note": "",
"mode": "capsule",
"org": "PixelProTech-ZA"
},
{
"id": "app-mobile-academy",
"repo": "PIXELPROTECH-MOBILE-ACADEMY-PRO",
"name": "Mobile Academy Pro",
"cat": "Learn",
"w": 900,
"h": 660,
"file": "app-mobile-academy.html",
"desc": "PixelProTech Mobile Academy Pro — Learn, Diagnose, Repair, Upgrade smartphones professionally.",
"note": "",
"mode": "capsule",
"org": "PixelProTech-ZA"
},
{
"id": "app-community-radar",
"repo": "Pixel-Community-Radar",
"name": "Community Radar",
"cat": "Network",
"w": 960,
"h": 660,
"file": "app-community-radar.html",
"desc": "Live community intelligence platform. See what",
"note": "",
"mode": "capsule",
"org": "PixelProTech-ZA"
},
{
"id": "app-invoice-pro",
"repo": "Pixel-Invoice-Pro",
"name": "Invoice Pro",
"cat": "Office",
"w": 900,
"h": 660,
"file": "app-invoice-pro.html",
"desc": "Business & invoicing academy.",
"note": "",
"mode": "capsule",
"org": "PixelProTech-ZA"
},
{
"id": "app-pixel-link",
"repo": "Pixel-Link",
"name": "Pixel Link",
"cat": "Network",
"w": 900,
"h": 660,
"file": "app-pixel-link.html",
"desc": "Securely connect and sync your desktop and phone — files, clipboard, notes, camera, and more, peer-to-peer.",
"note": "",
"mode": "capsule",
"org": "PixelProTech-ZA"
},
{
"id": "app-wake-os",
"repo": "Pixel-Wake-OS",
"name": "Wake OS",
"cat": "Tools",
"w": 640,
"h": 660,
"file": "app-wake-os.html",
"desc": "The morning operating system. Built by PixelProTech Solutions.",
"note": "",
"mode": "capsule",
"org": "PixelProTech-ZA"
},
{
"id": "app-smart-storage",
"repo": "PixelProTech-Solutions-Smart-Storage-Management-Mobile-Maintenance",
"name": "Smart Storage",
"cat": "Field Tech",
"w": 900,
"h": 660,
"file": "app-smart-storage.html",
"desc": "PixelProTech Solutions - Smart Mobile Storage Assistant for technicians and everyday users",
"note": "Android build (Capacitor) is the native form; the web app runs here.",
"mode": "capsule",
"org": "PixelProTech-ZA"
},
{
"id": "app-pixelview-pro",
"repo": "PixelViewPro",
"name": "PixelView Pro",
"cat": "Media",
"w": 1000,
"h": 660,
"file": "app-pixelview-pro.html",
"desc": "View, organise, explore.",
"note": "",
"mode": "capsule",
"org": "PixelProTech-ZA"
},
{
"id": "app-technician-command",
"repo": "Technician-Sign-In",
"name": "Technician Command Centre",
"cat": "Field Tech",
"w": 1000,
"h": 680,
"file": "app-technician-command.html",
"desc": "Repair intake, diagnostics and dispute-shield evidence.",
"note": "",
"mode": "capsule",
"org": "PixelProTech-ZA"
},
{
"id": "app-pixel-vault",
"repo": "pixel-vault",
"name": "Pixel Vault",
"cat": "Tools",
"w": 900,
"h": 660,
"file": "app-pixel-vault.html",
"desc": "Local-first idea, code, and knowledge vault. Built by PixelProTech Solutions.",
"note": "",
"mode": "capsule",
"org": "PixelProTech-ZA"
},
{
"id": "app-free-tv",
"repo": "pixelpro-free-tv",
"name": "Free TV",
"cat": "Media",
"w": 1000,
"h": 660,
"file": "app-free-tv.html",
"desc": "South Africa",
"note": "Streams need a network connection.",
"mode": "capsule",
"org": "PixelProTech-ZA"
},
{
"id": "app-academy",
"repo": "pixelprotech-academy",
"name": "Academy",
"cat": "Learn",
"w": 900,
"h": 660,
"file": "app-academy.html",
"desc": "Digital skills courses.",
"note": "",
"mode": "capsule",
"org": "PixelProTech-ZA"
},
{
"id": "app-cert-forge",
"repo": "pixelprotech-cert-forge",
"name": "Certificate Forge",
"cat": "Office",
"w": 960,
"h": 660,
"file": "app-cert-forge.html",
"desc": "Forge certificates.",
"note": "",
"mode": "capsule",
"org": "PixelProTech-ZA"
},
{
"id": "app-cv-builder",
"repo": "pixelprotech-cv-builder",
"name": "CV Builder",
"cat": "Office",
"w": 960,
"h": 680,
"file": "app-cv-builder.html",
"desc": "Free CV Builder by Pixel Pro Tech Solutions – Build a professional CV in 60 seconds. South Africa",
"note": "",
"mode": "capsule",
"org": "PixelProTech-ZA"
},
{
"id": "app-diagnostic",
"repo": "pixelprotech-diagnostic",
"name": "Diagnostic",
"cat": "Field Tech",
"w": 860,
"h": 640,
"file": "app-diagnostic.html",
"desc": "System diagnostic scan.",
"note": "Hardware scan needs the desktop (Electron) build; this window says so honestly when it is missing.",
"mode": "capsule",
"org": "PixelProTech-ZA"
},
{
"id": "app-remote-assistant",
"repo": "pixelprotech-remote-assistant",
"name": "Remote Assistant",
"cat": "Field Tech",
"w": 900,
"h": 660,
"file": "app-remote-assistant.html",
"desc": "Professional remote device diagnostics — camera, microphone, speaker, screen, network, GPS, motion and AI-assisted reporting, installable on any device.",
"note": "",
"mode": "capsule",
"org": "PixelProTech-ZA"
},
{
"id": "app-technician-os",
"repo": "pixelprotech-technician-os",
"name": "Technician OS",
"cat": "Field Tech",
"w": 1000,
"h": 680,
"file": "app-technician-os.html",
"desc": "Technician workstation toolkit.",
"note": "",
"mode": "capsule",
"org": "PixelProTech-ZA"
},
{
"id": "app-html-workspace",
"repo": "x-Note-HTML-",
"name": "HTML Workspace",
"cat": "Dev",
"w": 1000,
"h": 660,
"file": "app-html-workspace.html",
"desc": "Write, run, and understand HTML. Learn at your own pace, or just get the job done.",
"note": "",
"mode": "capsule",
"org": "PixelProTech-ZA"
},
{
"id": "app-pixel-code",
"repo": "x-Pixel-Code",
"name": "Pixel Code",
"cat": "Dev",
"w": 960,
"h": 660,
"file": "app-pixel-code.html",
"desc": "Learn real JavaScript on a signal bench — every lesson",
"note": "",
"mode": "capsule",
"org": "PixelProTech-ZA"
},
{
"id": "app-pixel-diagnose",
"repo": "x-Pixel-Diagnose",
"name": "Pixel Diagnose",
"cat": "Field Tech",
"w": 900,
"h": 660,
"file": "app-pixel-diagnose.html",
"desc": "Real repair case files. Investigate a broken machine, find the fault, learn what every part actually does.",
"note": "",
"mode": "capsule",
"org": "PixelProTech-ZA"
},
{
"id": "app-html-learning",
"repo": "x-Pixel-HTML-Learning",
"name": "HTML Learning",
"cat": "Learn",
"w": 900,
"h": 660,
"file": "app-html-learning.html",
"desc": "Pixel HTML Learning — build it, see it, understand it.",
"note": "",
"mode": "capsule",
"org": "PixelProTech-ZA"
},
{
"id": "app-pixel-rescue",
"repo": "Pixel-Rescue",
"name": "Pixel Rescue",
"cat": "Field Tech",
"w": 760,
"h": 680,
"file": "app-pixel-rescue.html",
"desc": "First aid for dead devices: what to stop, what is safe to try, when to hand over.",
"note": "",
"mode": "capsule",
"org": "PixelProTech-ZA"
},
{
"id": "app-pixel-wifi",
"repo": "PIXEL-WiFi",
"name": "Pixel WiFi",
"cat": "Network",
"w": 960,
"h": 680,
"file": "app-pixel-wifi.html",
"desc": "A real Wi-Fi and network diagnostic laboratory. See your connection, understand your network, know what to do next.",
"note": "Deep readings need the optional local bridge; without it the app reports NOT TESTABLE.",
"mode": "capsule",
"org": "PixelProTech-ZA"
},
{
"id": "app-pixel-office",
"repo": "Pixel-Office",
"name": "Pixel Office",
"cat": "Office",
"w": 1000,
"h": 680,
"file": "app-pixel-office.html",
"desc": "Office suite for schools and labs.",
"note": "",
"mode": "capsule",
"org": "PixelProTech-ZA"
},
{
"id": "app-globe-cameras",
"repo": "globe-cameras",
"name": "Globe Cameras",
"cat": "Internet",
"w": 1000,
"h": 680,
"file": "app-globe-cameras.html",
"desc": "Explore legitimate public cameras from around the world on one geographic interface. Real feeds, honest status, no fake data.",
"note": "Camera streams need a network connection.",
"mode": "capsule",
"org": "PixelProTech-ZA"
},
{
"id": "app-drive-manager",
"repo": "PixelProTech-DriveManager",
"name": "Drive Manager",
"cat": "Field Tech",
"w": 640,
"h": 520,
"file": "",
"desc": "Python desktop tool for USB and drive work (Windows).",
"note": "NATIVE BRIDGE REQUIRED",
"mode": "native",
"org": "PixelProTech-ZA"
},
{
"id": "app-freetv-android",
"repo": "pixelpro-freetv-android",
"name": "Free TV for Android",
"cat": "Media",
"w": 640,
"h": 520,
"file": "",
"desc": "Android APK wrapper of Free TV. The same content already runs in the OS as Free TV.",
"note": "ANDROID PACKAGE",
"mode": "native",
"org": "PixelProTech-ZA"
},
{
"id": "app-retail-key",
"repo": "retail-key",
"org": "PixelProTech-ZA",
"name": "Retail Key",
"cat": "Life",
"w": 440,
"h": 720,
"file": "app-retail-key.html",
"desc": "Loyalty card wallet: track points, cashback and stamps, and show the right barcode at the till.",
"note": "",
"mode": "capsule"
},
{
"id": "app-pixel-packet",
"repo": "-PIXEL-PACKET",
"org": "PixelProTech-ZA",
"name": "Pixel Packet",
"cat": "Learn",
"w": 1000,
"h": 700,
"file": "app-pixel-packet.html",
"desc": "Interactive networking course that follows one packet from the wire to the web.",
"note": "",
"mode": "capsule"
},
{
"id": "app-let-it-breathe",
"repo": "LET-IT-BREATHE.",
"org": "PixelProTech-ZA",
"name": "Let It Breathe",
"cat": "Audio",
"w": 520,
"h": 700,
"file": "app-let-it-breathe.html",
"desc": "A sharper approach to speaker recovery: diagnose muffled, quiet or distorted speakers and get a next step.",
"note": "Concept tool. Not a certified diagnostic or cleaning tool; effectiveness is untested.",
"mode": "capsule"
},
{
"id": "app-pixel-core",
"repo": "pixel-core",
"org": "PixelProTech-ZA",
"name": "Pixel Core",
"cat": "Tools",
"w": 640,
"h": 700,
"file": "app-pixel-core.html",
"desc": "Technology, without the noise. A concise technology answer engine. Text only.",
"note": "The interface runs offline. Answers need the Pixel Core backend online, which is not yet verified live.",
"mode": "capsule"
},
{
"id": "app-know-your-freedom",
"repo": "Know-Your-Freedom-South-Africa",
"org": "PixelProTech-ZA",
"name": "Know Your Freedom",
"cat": "Life",
"w": 900,
"h": 680,
"file": "app-know-your-freedom.html",
"desc": "South African law in plain language. Read the law. See the doubt. Find the door.",
"note": "Independent, not government, not legal advice.",
"mode": "capsule"
},
{
"id": "app-open-library",
"repo": "-PixelProTech-Solutions-Open-Library",
"org": "PixelProTech-ZA",
"name": "Open Library",
"cat": "Learn",
"w": 960,
"h": 680,
"file": "app-open-library.html",
"desc": "Good books. Fewer dead ends. Free books and textbooks, each linked to its official source.",
"note": "",
"mode": "capsule"
},
{
"id": "app-oops-academy",
"repo": "OOPS-ACADEMY",
"org": "PixelProTech-ZA",
"name": "Oops Academy",
"cat": "Learn",
"w": 900,
"h": 680,
"file": "app-oops-academy.html",
"desc": "Funny disasters, clever kids, real learning for Grade R to Grade 2.",
"note": "",
"mode": "capsule"
},
{
"id": "app-pixel-app",
"repo": "PIXEL-APP-PixelProTech-Solutions-",
"org": "PixelProTech-ZA",
"name": "Pixel App",
"cat": "Dev",
"w": 1100,
"h": 720,
"file": "app-pixel-app.html",
"desc": "Offline-capable website construction engine with project, page, layer and inspector panels.",
"note": "",
"mode": "capsule"
},
{
"id": "app-openway",
"repo": "Openway",
"org": "PixelProTech-ZA",
"name": "Openway",
"cat": "Life",
"w": 440,
"h": 720,
"file": "app-openway.html",
"desc": "No matric. Still a future. Find work you can apply for, prepare for the interview, keep the job.",
"note": "Prototype: all vacancies are test data.",
"mode": "capsule"
},
{
"id": "app-status-studio",
"repo": "STATUS-STUDIO",
"org": "PixelProTech-ZA",
"name": "Status Studio",
"cat": "Office",
"w": 900,
"h": 680,
"file": "app-status-studio.html",
"desc": "Create, queue and export themed status posts, track results and set up WhatsApp quick replies.",
"note": "",
"mode": "capsule"
},
{
"id": "app-gatekeeper",
"repo": "PixelProTech-Gatekeeper",
"org": "PixelProTech-ZA",
"name": "Gatekeeper",
"cat": "Security",
"w": 1000,
"h": 700,
"file": "app-gatekeeper.html",
"desc": "Staff attendance, visitor appointments, security alerts and emergency roll-call.",
"note": "Demo prototype. Face and voice verification, door controllers and notifications are not connected.",
"mode": "capsule"
},
{
"id": "app-pixel-scan",
"repo": "PIXEL-SCAN",
"org": "PixelProTech-ZA",
"name": "Pixel Scan",
"cat": "Security",
"w": 520,
"h": 720,
"file": "app-pixel-scan.html",
"desc": "Scan your digital life. Know what needs attention. Inspect, understand, protect.",
"note": "Not antivirus and does not detect malware.",
"mode": "capsule"
},
{
"id": "app-pixel-protect",
"repo": "PIXEL-PROTECT-v1",
"org": "PixelProTech-ZA",
"name": "Pixel Protect",
"cat": "Security",
"w": 900,
"h": 680,
"file": "app-pixel-protect.html",
"desc": "Visual cybersecurity education and personal protection.",
"note": "",
"mode": "capsule"
},
{
"id": "app-save-it",
"repo": "Save-it.-Keep-it.-Find-it.",
"org": "PixelProTech-ZA",
"name": "Save It. Keep It. Find It.",
"cat": "Tools",
"w": 560,
"h": 700,
"file": "app-save-it.html",
"desc": "A permanent home for the links worth keeping. Local-first.",
"note": "",
"mode": "capsule"
},
{
"id": "app-world-pixel",
"repo": "-WORLD-PIXEL",
"org": "PixelProTech-ZA",
"name": "World Pixel",
"cat": "Internet",
"w": 960,
"h": 680,
"file": "app-world-pixel.html",
"desc": "Where Gauteng learns computers. Find real computer-training places near you, ordered by distance.",
"note": "",
"mode": "capsule"
},
{
"id": "app-typing-machine",
"repo": "pixelprotech-typing-machine",
"org": "PixelProTech-ZA",
"name": "Typing Machine",
"cat": "Learn",
"w": 1000,
"h": 700,
"file": "app-typing-machine.html",
"desc": "Typing trainer for South Africa: 7 modes, XP system, keyboard heatmap and daily missions.",
"note": "",
"mode": "capsule"
},
{
"id": "app-pixel-fix-pro",
"repo": "pixel-fix-proZA",
"org": "PixelProTech-ZA",
"name": "Pixel Fix Pro ZA",
"cat": "Field Tech",
"w": 1000,
"h": 700,
"file": "app-pixel-fix-pro.html",
"desc": "On-site IT repair and tech support site for Johannesburg and Pretoria, with diagnostic intake.",
"note": "",
"mode": "capsule"
},
{
"id": "app-archive-swallow",
"repo": "ARCHIVE-SWALLOW-PixelProTech-Solutions",
"org": "PixelProTech-ZA",
"name": "Pixel Archive Swallow",
"cat": "Office",
"w": 1000,
"h": 700,
"file": "app-archive-swallow.html",
"desc": "Scan, OCR and classify physical document archives.",
"note": "",
"mode": "capsule"
},
{
"id": "app-pixel-imprint",
"repo": "-PIXEL-IMPRINT",
"org": "PixelProTech-ZA",
"name": "Pixel Imprint",
"cat": "Tools",
"w": 560,
"h": 700,
"file": "app-pixel-imprint.html",
"desc": "Local-first personal text memory. Capture it. Leave the imprint. Recall it.",
"note": "",
"mode": "capsule"
},
{
"id": "app-world-os",
"repo": "-PIXEL-WORLD-OS-by-PixelProTech-Solutions",
"org": "PixelProTech-ZA",
"name": "Pixel World OS",
"cat": "Learn",
"w": 1000,
"h": 700,
"file": "app-world-os.html",
"desc": "A discovery lab for PC operating systems beyond the default.",
"note": "",
"mode": "capsule"
},
{
"id": "app-pixel-signal",
"repo": "-PIXEL-SIGNAL-POINT-IT-LOCK-IT-UNDERSTAND-IT",
"org": "PixelProTech-ZA",
"name": "Pixel Signal",
"cat": "Network",
"w": 1000,
"h": 700,
"file": "app-pixel-signal.html",
"desc": "Satellite dish alignment lab: point it, lock it, understand it.",
"note": "",
"mode": "capsule"
},
{
"id": "app-pixelfix-pro",
"repo": "Launch-PixelFix-Pro-ZA-v3.1-ULTRA",
"org": "PixelProTech-ZA",
"name": "PixelFix Pro v3.1",
"cat": "Media",
"w": 1000,
"h": 700,
"file": "app-pixelfix-pro.html",
"desc": "Photo resize and ID photo toolkit.",
"note": "",
"mode": "capsule"
},
{
"id": "app-file-converter",
"repo": "PixelProTech-File-Converter-v3.",
"org": "PixelProTech-ZA",
"name": "File Converter v3",
"cat": "Office",
"w": 960,
"h": 680,
"file": "app-file-converter.html",
"desc": "Browser-based file converter: PDF, DOCX, XLSX, JPG and more. No uploads, no servers.",
"note": "",
"mode": "capsule"
},
{
"id": "app-mastering-engine",
"repo": "AUDIO-HOSPITAL-MASTERING-ENGINE-LET-THE-TRACK-BREATHE-LET-THE-TRACK-HIT",
"org": "AudioHospital",
"name": "Mastering Engine",
"cat": "Audio",
"w": 1100,
"h": 720,
"file": "app-mastering-engine.html",
"desc": "Analyze, classify, decide, process, measure, verify.",
"note": "",
"mode": "capsule"
},
{
"id": "app-organic-sound",
"repo": "Audio-Hospital-Organic-Sound-Treatment-Facility",
"org": "AudioHospital",
"name": "Organic Sound Treatment Facility",
"cat": "Audio",
"w": 1100,
"h": 720,
"file": "app-organic-sound.html",
"desc": "A real audio engineering workspace for EQ, dynamics, space and harmonic treatment.",
"note": "",
"mode": "capsule"
},
{
"id": "app-doppler-lab",
"repo": "DOPPLER-LAB",
"org": "AudioHospital",
"name": "Doppler Lab",
"cat": "Audio",
"w": 1000,
"h": 700,
"file": "app-doppler-lab.html",
"desc": "Interactive acoustic physics instrument: hear, see and calculate the Doppler effect.",
"note": "",
"mode": "capsule"
},
{
"id": "app-mix-trauma-scanner",
"repo": "MIX-TRAUMA-SCANNER",
"org": "AudioHospital",
"name": "Mix Trauma Scanner",
"cat": "Audio",
"w": 1000,
"h": 700,
"file": "app-mix-trauma-scanner.html",
"desc": "Detects problem frequencies in a mix.",
"note": "",
"mode": "capsule"
},
{
"id": "app-sonic-triage",
"repo": "SONIC-TRIAGE",
"org": "AudioHospital",
"name": "Sonic Triage",
"cat": "Audio",
"w": 1000,
"h": 700,
"file": "app-sonic-triage.html",
"desc": "Listen, inspect, isolate, diagnose and treat audio problems with real FFT analysis.",
"note": "",
"mode": "capsule"
},
{
"id": "app-the-room",
"repo": "THE-ROOM",
"org": "AudioHospital",
"name": "The Room",
"cat": "Audio",
"w": 1000,
"h": 700,
"file": "app-the-room.html",
"desc": "Forensic mix reconstruction and producer education.",
"note": "",
"mode": "capsule"
},
{
"id": "app-sound-design-lab",
"repo": "The-Sound-Design-Lab",
"org": "AudioHospital",
"name": "The Sound Design Lab",
"cat": "Audio",
"w": 1000,
"h": 700,
"file": "app-sound-design-lab.html",
"desc": "Learn, hear, build. A sound design academy where every lesson has a playable audio lab.",
"note": "",
"mode": "capsule"
},
{
"id": "app-audio-hospital",
"repo": "audio-hospital",
"org": "AudioHospital",
"name": "Audio Hospital",
"cat": "Audio",
"w": 1100,
"h": 720,
"file": "app-audio-hospital.html",
"desc": "Loudness Trauma Unit: surgical loudness mastering in your browser.",
"note": "",
"mode": "capsule"
},
{
"id": "app-aux-surgery-lab",
"repo": "aux-surgery-lab",
"org": "AudioHospital",
"name": "Aux Surgery Lab",
"cat": "Audio",
"w": 1000,
"h": 700,
"file": "app-aux-surgery-lab.html",
"desc": "Cinematic reverb and delay education.",
"note": "",
"mode": "capsule"
},
{
"id": "app-frequency-dna",
"repo": "frequency-dna-scanner",
"org": "AudioHospital",
"name": "Frequency DNA Scanner",
"cat": "Audio",
"w": 1000,
"h": 700,
"file": "app-frequency-dna.html",
"desc": "Spectral fingerprint analysis for your mix.",
"note": "",
"mode": "capsule"
},
{
"id": "app-hospital-mix-checker",
"repo": "hospital-mix-checker",
"org": "AudioHospital",
"name": "Hospital Mix Checker",
"cat": "Audio",
"w": 1000,
"h": 700,
"file": "app-hospital-mix-checker.html",
"desc": "Professional audio mix checker with a full diagnostic report.",
"note": "",
"mode": "capsule"
},
{
"id": "app-sonic-operating-room",
"repo": "sonic-operating-room",
"org": "AudioHospital",
"name": "Sonic Operating Room",
"cat": "Audio",
"w": 1100,
"h": 720,
"file": "app-sonic-operating-room.html",
"desc": "3D real-time mix diagnostics operating room.",
"note": "",
"mode": "capsule"
},
{
"id": "app-certified-engine",
"repo": "Certified-Engine",
"org": "frequencyoasis",
"name": "Certified Engine",
"cat": "Audio",
"w": 1000,
"h": 700,
"file": "app-certified-engine.html",
"desc": "A certified sound engine that generates a world of music for you.",
"note": "",
"mode": "capsule"
},
{
"id": "app-every-city",
"repo": "Every-city-has-a-heartbeat.",
"org": "frequencyoasis",
"name": "Every City Has a Heartbeat",
"cat": "Audio",
"w": 1000,
"h": 700,
"file": "app-every-city.html",
"desc": "World Signal: a living atmosphere of Earth, live radio from around the globe.",
"note": "Live radio streams need internet.",
"mode": "capsule"
},
{
"id": "app-field-school",
"repo": "Frequency-Oasis-Field-School-001",
"org": "frequencyoasis",
"name": "Field School 001",
"cat": "Audio",
"w": 1100,
"h": 720,
"file": "app-field-school.html",
"desc": "Spatial sound engineering: move equipment through a room, read the geometry and hear it.",
"note": "",
"mode": "capsule"
},
{
"id": "app-oasis-player",
"repo": "Frequency-Oasis-Player",
"org": "frequencyoasis",
"name": "Frequency Oasis Player",
"cat": "Audio",
"w": 720,
"h": 680,
"file": "app-oasis-player.html",
"desc": "Personal music vault player.",
"note": "",
"mode": "capsule"
},
{
"id": "app-frequency-rooms",
"repo": "Frequency-Rooms",
"org": "frequencyoasis",
"name": "Frequency Rooms",
"cat": "Audio",
"w": 1000,
"h": 700,
"file": "app-frequency-rooms.html",
"desc": "Creative rooms built around sound and ideas, not timelines.",
"note": "",
"mode": "capsule"
},
{
"id": "app-oasis-theory",
"repo": "OASIS-THEORY",
"org": "frequencyoasis",
"name": "Oasis Theory",
"cat": "Audio",
"w": 1000,
"h": 700,
"file": "app-oasis-theory.html",
"desc": "Idea to sound: a playable instrument and music theory lab.",
"note": "",
"mode": "capsule"
},
{
"id": "app-more-out-there",
"repo": "There-Is-More-Out-There",
"org": "frequencyoasis",
"name": "There Is More Out There",
"cat": "Audio",
"w": 960,
"h": 680,
"file": "app-more-out-there.html",
"desc": "An underground map of legitimate, overlooked music resources.",
"note": "Resource links open external sites and need internet.",
"mode": "capsule"
},
{
"id": "app-world-signal",
"repo": "World-Signal-A-Living-Atlas-of-Radio",
"org": "frequencyoasis",
"name": "World Signal",
"cat": "Audio",
"w": 1100,
"h": 720,
"file": "app-world-signal.html",
"desc": "A living atlas of the world's radio on a dot-projected globe.",
"note": "Live radio streams need internet.",
"mode": "capsule"
},
{
"id": "app-fo-player",
"repo": "fo-player",
"org": "frequencyoasis",
"name": "FO Player",
"cat": "Audio",
"w": 960,
"h": 680,
"file": "app-fo-player.html",
"desc": "Local media inspection, comparison and review instrument.",
"note": "",
"mode": "capsule"
},
{
"id": "app-sonic-sanctuary",
"repo": "sonicsanctuarylab",
"org": "frequencyoasis",
"name": "Sonic Sanctuary Lab",
"cat": "Audio",
"w": 1000,
"h": 700,
"file": "app-sonic-sanctuary.html",
"desc": "Where sound becomes architecture: an experimental mixing lab.",
"note": "",
"mode": "capsule"
},
{
"id": "app-soul-generator",
"repo": "soul-generator",
"org": "frequencyoasis",
"name": "Soul Generator",
"cat": "Audio",
"w": 900,
"h": 680,
"file": "app-soul-generator.html",
"desc": "Generative sound textures.",
"note": "",
"mode": "capsule"
},
{
"id": "app-pixel-pair",
"repo": "PIXEL-PAIR",
"org": "PixelProTech-ZA",
"name": "Pixel Pair",
"cat": "Network",
"w": 900,
"h": 640,
"file": "",
"desc": "Turn your phone into a wireless trackpad and keyboard for a Windows PC over your local network.",
"note": "Windows companion app: it needs a local PC agent, so it cannot run in a browser window. The GitHub repo is currently empty.",
"mode": "native"
},
{
"id": "app-callguard",
"repo": "CALLGUARD",
"name": "CallGuard",
"cat": "Security",
"w": 900,
"h": 660,
"file": "app-callguard.html",
"desc": "Know who is calling, with the evidence on the table.",
"note": "",
"mode": "capsule",
"org": "PixelProTech-ZA"
},
{
"id": "app-jimmy",
"repo": "-JIMMY",
"name": "Jimmy",
"cat": "Office",
"w": 960,
"h": 660,
"file": "app-jimmy.html",
"desc": "Jimmy is a clockwork clerk who does your office paperwork in front of you: extract text, pull tables, merge, split, sort files and write invoices. Everything runs on your device.",
"note": "",
"mode": "capsule",
"org": "PixelProTech-ZA"
},
{
"id": "app-recovery-navigator",
"repo": "Document-Recovery-Navigator",
"name": "Document Recovery Navigator",
"cat": "Life",
"w": 900,
"h": 660,
"file": "app-recovery-navigator.html",
"desc": "Find the right way to recover lost, stolen or damaged documents in South Africa.",
"note": "",
"mode": "capsule",
"org": "PixelProTech-ZA"
},
{
"id": "app-signalforge",
"repo": "Pixel-SignalForge",
"name": "Pixel SignalForge",
"cat": "Network",
"w": 1000,
"h": 680,
"file": "app-signalforge.html",
"desc": "Pixel SignalForge — real network diagnostics in your browser. Measured latency, jitter, loss, download, upload and bufferbloat. Nothing simulated.",
"note": "Network tests need an internet connection.",
"mode": "capsule",
"org": "PixelProTech-ZA"
},
{
"id": "app-pixelith",
"repo": "PIXELITH",
"name": "PIXELITH",
"cat": "Media",
"w": 960,
"h": 680,
"file": "app-pixelith.html",
"desc": "Visual synthesis engine: turn a written prompt into an image.",
"note": "Image generation needs an internet connection.",
"mode": "capsule",
"org": "PixelProTech-ZA"
},
{
"id": "app-chalk-giggles",
"repo": "CHALK-GIGGLES-ACADEMY",
"name": "Chalk & Giggles Academy",
"cat": "Learn",
"w": 1000,
"h": 680,
"file": "app-chalk-giggles.html",
"desc": "Learning without the classroom pressure, with a friendly robot teacher.",
"note": "AI lessons, fonts and maths rendering need an internet connection.",
"mode": "capsule",
"org": "PixelProTech-ZA"
},
{
"id": "app-doctor-orison",
"repo": "Doctor-Orison",
"name": "Doctor Orison",
"cat": "Learn",
"w": 1000,
"h": 700,
"file": "app-doctor-orison.html",
"desc": "Archive of spiritual knowledge: Bible reading, prayer and botanical study.",
"note": "",
"mode": "capsule",
"org": "PixelProTech-ZA"
},
{
"id": "app-bro-what",
"repo": "BRO-WHAT-",
"name": "BRO, WHAT?!",
"cat": "Life",
"w": 720,
"h": 680,
"file": "app-bro-what.html",
"desc": "No shame, just answers. Ask the awkward questions.",
"note": "Chat replies need an internet connection.",
"mode": "capsule",
"org": "PixelProTech-ZA"
},
{
"id": "app-mom-sindy",
"repo": "Good-food.-Good-teaching.-No-kitchen-fear.",
"name": "Mom Sindy",
"cat": "Life",
"w": 900,
"h": 700,
"file": "app-mom-sindy.html",
"desc": "Friendly cooking companion that guides you one safe step at a time, with voice.",
"note": "AI replies need an internet connection; built-in answers still work.",
"mode": "capsule",
"org": "PixelProTech-ZA"
},
{
"id": "app-midi-dna",
"repo": "FREQUENCY-OASISMIDI-DNA",
"name": "MIDI DNA",
"cat": "Audio",
"w": 1100,
"h": 700,
"file": "app-midi-dna.html",
"desc": "Import a MIDI file, see its key, chords, rhythm and structure, and hear it. Every note leaves evidence.",
"note": "",
"mode": "capsule",
"org": "frequencyoasis"
},
{
"id": "app-fo-home",
"repo": "Frequency-Oasis",
"name": "Frequency Oasis",
"cat": "Audio",
"w": 1100,
"h": 720,
"file": "app-fo-home.html",
"desc": "The Frequency Oasis catalogue: audio tools and sample packs by Smokey Eye Beats.",
"note": "",
"mode": "capsule",
"org": "frequencyoasis"
},
{
"id": "app-delay-masterclass",
"repo": "Delay-Master-Class",
"name": "Delay Masterclass",
"cat": "Audio",
"w": 1000,
"h": 700,
"file": "app-delay-masterclass.html",
"desc": "Every delay type and parameter, with a live echo playground.",
"note": "",
"mode": "capsule",
"org": "frequencyoasis"
},
{
"id": "app-eq-masterclass",
"repo": "Eq-World",
"name": "EQ Masterclass",
"cat": "Audio",
"w": 1000,
"h": 700,
"file": "app-eq-masterclass.html",
"desc": "Every kind of EQ and parameter, with a live equaliser playground.",
"note": "",
"mode": "capsule",
"org": "frequencyoasis"
},
{
"id": "app-reverb-masterclass",
"repo": "Frequency-Oasis-Reverb-Masterclass",
"name": "Reverb Masterclass",
"cat": "Audio",
"w": 1000,
"h": 700,
"file": "app-reverb-masterclass.html",
"desc": "Every reverb type and parameter, with a live audio playground.",
"note": "",
"mode": "capsule",
"org": "frequencyoasis"
},
{
"id": "app-stereo-imaging",
"repo": "Frequency-OasisStereo-Imaging-Metering",
"name": "Stereo Imaging & Metering",
"cat": "Audio",
"w": 960,
"h": 700,
"file": "app-stereo-imaging.html",
"desc": "Stereo imaging, vectorscope and metering.",
"note": "",
"mode": "capsule",
"org": "frequencyoasis"
},
{
"id": "app-peakguard",
"repo": "PeakGuard-FREQUENCY-OASIS",
"name": "PeakGuard",
"cat": "Audio",
"w": 960,
"h": 700,
"file": "app-peakguard.html",
"desc": "Look-ahead limiting and peak control. Your audio stays on your device.",
"note": "",
"mode": "capsule",
"org": "frequencyoasis"
},
{
"id": "app-oasis-compressor",
"repo": "The-Oasis-Compressor",
"name": "The Oasis Compressor",
"cat": "Learn",
"w": 1040,
"h": 720,
"file": "app-oasis-compressor.html",
"desc": "A ten-chapter compression course built around a working DSP engine.",
"note": "",
"mode": "capsule",
"org": "frequencyoasis"
},
{
"id": "app-admission-card",
"repo": "Admission-Card",
"name": "Admission Card",
"cat": "Audio",
"w": 520,
"h": 760,
"file": "app-admission-card.html",
"desc": "Drop in a track and get a moving X-ray card of it, measured on your device.",
"note": "",
"mode": "capsule",
"org": "AudioHospital"
},
{
"id": "app-live-lyrics",
"repo": "Hear-it.-Write-it.-In-time.",
"name": "Live Lyrics",
"cat": "Audio",
"w": 520,
"h": 760,
"file": "app-live-lyrics.html",
"desc": "Upload a song and get the lyrics, synced to playback.",
"note": "First run of the on-device engine downloads its model, so it needs internet once.",
"mode": "capsule",
"org": "AudioHospital"
},
{
"id": "app-lyricforge",
"repo": "LYRICFORGE-by-Audio-Hospital",
"name": "LYRICFORGE",
"cat": "Audio",
"w": 980,
"h": 720,
"file": "app-lyricforge.html",
"desc": "AI-assisted songwriting instrument.",
"note": "AI writing and sign-in need internet and the LyricForge server.",
"mode": "capsule",
"org": "AudioHospital"
},
{
"id": "app-institution",
"repo": "-PixelProTech-Institution",
"name": "PixelProTech Institution",
"cat": "Learn",
"w": 980,
"h": 720,
"file": "app-institution.html",
"desc": "Computer literacy, tests, an AI educator and verifiable certificates.",
"note": "Needs internet for its server features.",
"mode": "capsule",
"org": "PixelProTech-ZA"
},
{
"id": "app-pixora",
"repo": "PIXORA-STUDIO",
"name": "PIXORA",
"cat": "Media",
"w": 980,
"h": 720,
"file": "app-pixora.html",
"desc": "Upload a photo, describe the change, and AI transforms it.",
"note": "Needs internet and the PIXORA server.",
"mode": "capsule",
"org": "PixelProTech-ZA"
},
{
"id": "app-yap-book",
"repo": "Yap-Book",
"name": "YapBook",
"cat": "Learn",
"w": 900,
"h": 720,
"file": "app-yap-book.html",
"desc": "Turns PDFs, documents and text into listening.",
"note": "Device voices work offline; cloud voices need internet and your own key.",
"mode": "capsule",
"org": "PixelProTech-ZA"
},
{
"id": "app-vybora",
"repo": "-VYBORA",
"name": "VYBORA",
"cat": "Life",
"w": 520,
"h": 760,
"file": "",
"desc": "Adults-only AI social and confidence wingman.",
"note": "NEEDS ITS OWN SERVER",
"mode": "server",
"org": "PixelProTech-ZA"
},
{
"id": "app-daywire",
"repo": "247-daywire",
"name": "247 DAYWIRE",
"cat": "Internet",
"w": 1000,
"h": 700,
"file": "",
"desc": "News network where every story links to its original publisher.",
"note": "NEEDS ITS OWN SERVER",
"mode": "server",
"org": "PixelProTech-ZA"
},
{
"id": "app-workflow-studio",
"repo": "PixelProTech-Solutions-Workflow-Studio",
"name": "Workflow Studio",
"cat": "Office",
"w": 1000,
"h": 700,
"file": "",
"desc": "Workflow builder and runner with approval steps.",
"note": "NEEDS ITS OWN SERVER",
"mode": "server",
"org": "PixelProTech-ZA"
},
{
"id": "app-problem-solver",
"repo": "PX-PixelProTech-Technical-Problem-Solver",
"name": "Technical Problem Solver",
"cat": "Field Tech",
"w": 900,
"h": 700,
"file": "",
"desc": "Structured field diagnostics with recorded evidence.",
"note": "NEEDS ITS OWN SERVER",
"mode": "server",
"org": "PixelProTech-ZA"
},
{
"id": "app-sonic-forge",
"repo": "Audio-Hospital-Sonic-Forge",
"name": "Sonic Forge",
"cat": "Audio",
"w": 1100,
"h": 720,
"file": "",
"desc": "Stem surgery workstation for AI-generated instrumentals.",
"note": "NEEDS ITS OWN SERVER",
"mode": "server",
"org": "AudioHospital"
}
];

/* ---- one hand-drawn pictogram per app (same stroke language as the OS icons); seeded generative mark only as fallback for future repos ---- */
function seed(str){let h=2166136261>>>0;for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619)>>>0;}return()=>{h^=h<<13;h>>>=0;h^=h>>>17;h^=h<<5;h>>>=0;return h/4294967296;};}
const PICTO={"app-fo-home": "<path d=\"M3.5 17c3-2 5-2 8.5 0s5.5 2 8.5 0M3.5 20.5c3-2 5-2 8.5 0s5.500 2 8.5 0\"/><path d=\"M12 14V3.500M8.500 14v-5M15.500 14V7M5 14v-2M19 14v-3\"/>", "app-delay-masterclass": "<circle cx=\"6\" cy=\"12\" r=\"3\"/><path d=\"M11 7a7 7 0 0 1 0 10M14.500 5a11 11 0 0 1 0 14\" /><path d=\"M18.500 9.500v5\" stroke-dasharray=\"1 2\"/>", "app-eq-masterclass": "<path d=\"M3.500 14c3 0 3.500-8 6-8s2.500 11 5.500 11 2.500-6 5.500-6\"/><circle cx=\"9.500\" cy=\"6\" r=\"1.500\"/><circle cx=\"15\" cy=\"17\" r=\"1.500\"/>", "app-reverb-masterclass": "<path d=\"M4 20V9l8-5.500L20 9v11\"/><path d=\"M8 20a4 4 0 0 1 8 0M6 20a6 6 0 0 1 12 0\"/><circle cx=\"12\" cy=\"20\" r=\"1\"/>", "app-stereo-imaging": "<path d=\"M12 3.500L20.500 12 12 20.500 3.500 12z\"/><path d=\"M9 14c1-6 3 2 6-4\" />", "app-peakguard": "<path d=\"M3.500 7h17\"/><path d=\"M3.500 19l3-6 2 3 3.500-9 3.500 9 2-3 3 6\"/><path d=\"M10.500 4.500h3\"/>", "app-oasis-compressor": "<path d=\"M4 4l5 5M9 5.500V9H5.500M20 20l-5-5M15 18.500V15h3.500\"/><path d=\"M4 20l8-8 8-3\"/>", "app-admission-card": "<rect x=\"5\" y=\"3.500\" width=\"14\" height=\"17\" rx=\"2\"/><path d=\"M12 7v10M12 9c-4 0-4 2-4 3M12 9c4 0 4 2 4 3M12 12c-3 0-3 2-3 3M12 12c3 0 3 2 3 3\"/>", "app-live-lyrics": "<path d=\"M5 6h9M5 10h6M5 14h4\"/><circle cx=\"15\" cy=\"18\" r=\"2.500\"/><path d=\"M17.500 18V7l3 2\"/>", "app-lyricforge": "<path d=\"M5 20l9-9M11.500 6.500l6 6 3-3-6-6z\"/><path d=\"M6 5v3M4.500 6.500h3M18 17v3M16.500 18.500h3\"/>", "app-institution": "<path d=\"M3.500 9L12 4.500 20.500 9 12 13.500z\"/><path d=\"M7 11v5c3 2.500 7 2.500 10 0v-5M20.500 9v6\"/>", "app-pixora": "<circle cx=\"12\" cy=\"12\" r=\"8.500\"/><path d=\"M12 3.500l3 8.500M20.500 12l-8.500 3M12 20.500L9 12M3.500 12L12 9\"/>", "app-yap-book": "<path d=\"M3.500 5.500c3-1.500 6-1 8.500 1v13c-2.500-2-5.500-2.500-8.500-1zM12 6.500c2.500-2 5.500-2.500 8.500-1v5\"/><path d=\"M15 14v4M17.500 12.500v7M20 14.500v3\"/>", "app-vybora": "<path d=\"M4 5.500h16v11h-8l-5 4v-4H4z\"/><path d=\"M8 11l2.500 2.500L16 8.500\"/>", "app-daywire": "<circle cx=\"12\" cy=\"12\" r=\"8.500\"/><path d=\"M12 7v5l3.500 2\"/><path d=\"M3.500 12h3M17.500 12h3\"/>", "app-workflow-studio": "<rect x=\"3.500\" y=\"4\" width=\"6\" height=\"5\" rx=\"1\"/><rect x=\"14.500\" y=\"15\" width=\"6\" height=\"5\" rx=\"1\"/><path d=\"M9.500 6.500H14a3 3 0 0 1 3 3V15M14.500 12.500L17 15l2.500-2.500\"/>", "app-problem-solver": "<circle cx=\"10\" cy=\"10\" r=\"6\"/><path d=\"M14.500 14.500l6 6M7.500 10l2 2 3.500-4\"/>", "app-sonic-forge": "<path d=\"M5 14h14l-2 4H7zM9 18v2.500h6V18\"/><path d=\"M8 10l4-6.500 1.500 4L16 6l-1 5\"/>", "app-pixel-contacts": "<circle cx=\"12\" cy=\"9\" r=\"3.2\"/><path d=\"M5.500 19.500c.8-3.600 3.400-5.200 6.500-5.200s5.700 1.600 6.500 5.200\"/><path d=\"M3.500 8v3M3.500 13v3\"/>", "app-pixel-files": "<path d=\"M3.500 7.500a2 2 0 0 1 2-2h4l2 2.500h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z\"/><path d=\"M8 13.500h8\"/>", "app-pixel-gallery": "<rect x=\"6.500\" y=\"3.500\" width=\"14\" height=\"12\" rx=\"2\"/><path d=\"M3.500 8v10a2 2 0 0 0 2 2h10M9.500 12l2.200-2.500 2.300 2.300 1.500-1.500 2 2\"/>", "app-pixelprotech-dictionary": "<path d=\"M5 4.500h11a2.500 2.500 0 0 1 2.500 2.500v13H7.500A2.500 2.500 0 0 1 5 17.500z\"/><path d=\"M5 17.500A2.500 2.500 0 0 1 7.500 15h11M9.500 8.500l1.800 4.500 1.800-4.500M10 11.300h2.600\"/>", "app-ugubhela-simon": "<circle cx=\"12\" cy=\"12\" r=\"8.500\"/><path d=\"M13 6.500l-4 6h3.500l-1 5 4-6H12z\"/>", "app-midi-dna": "<path d=\"M7 3.500c0 5 10 6 10 8.500s-10 3.500-10 8.500M17 3.500c0 5-10 6-10 8.500s10 3.500 10 8.500M9 6.500h6M9 17.500h6\"/>", "app-callguard": "<path d=\"M12 3.5l7.5 3v5c0 4.5-3 7.5-7.5 9-4.500-1.500-7.500-4.500-7.500-9v-5z\"/><path d=\"M9 11.500l2.200 2.200 4-4.200\"/>", "app-jimmy": "<path d=\"M7 3.500h7.500L19 8v12.500H7z\"/><path d=\"M14.500 3.500V8H19M10 12h6M10 15.500h4\"/>", "app-recovery-navigator": "<circle cx=\"12\" cy=\"12\" r=\"8.500\"/><path d=\"M15.500 8.500l-2 5-5 2 2-5z\"/>", "app-signalforge": "<path d=\"M3 17h3l3-10 4 12 3-8 2 6h3\"/>", "app-pixelith": "<rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"2\"/><path d=\"M4 16l4.500-4.500 4 4 3-3 4.500 4.500\"/><path d=\"M15.500 6.500v4M13.500 8.500h4\"/>", "app-chalk-giggles": "<rect x=\"3.500\" y=\"4.500\" width=\"17\" height=\"12\" rx=\"1.500\"/><path d=\"M7 9h6M7 12.500h9M9 20.500l3-4 3 4\"/>", "app-doctor-orison": "<path d=\"M5 4.500h12a2 2 0 0 1 2 2v13H7a2 2 0 0 1-2-2z\"/><path d=\"M12 8v7M9.500 10.500h5\"/>", "app-bro-what": "<path d=\"M4 5.500h16v11H11l-5 4v-4H4z\"/><path d=\"M10 9.500a2 2 0 1 1 2.800 1.800c-.6.300-.8.700-.8 1.200M12 14.500h.01\"/>", "app-mom-sindy": "<path d=\"M7 14a4 4 0 1 1 1.500-7.700 4 4 0 0 1 7 0A4 4 0 1 1 17 14v6H7z\"/><path d=\"M7 17h10\"/>", "app-bulk-email": "<rect x=\"3.5\" y=\"7\" width=\"17\" height=\"12\" rx=\"2\"/><path d=\"M4 8.5l8 6 8-6M7 4h10\"/>", "app-on-site-bios": "<rect x=\"7\" y=\"7\" width=\"10\" height=\"10\" rx=\"1.5\"/><path d=\"M10 3.5v3.5M14 3.5v3.5M10 17v3.5M14 17v3.5M3.5 10H7M3.5 14H7M17 10h3.5M17 14h3.5\"/>", "app-onyx": "<rect x=\"3.5\" y=\"5\" width=\"17\" height=\"14\" rx=\"2\"/><path d=\"M3.5 9h17M7 7h.01M10 7h.01\"/><path d=\"M9 15.5l2-3 2 2 2-3\"/>", "app-pixel-calendar": "<rect x=\"4\" y=\"5.5\" width=\"16\" height=\"14.5\" rx=\"2\"/><path d=\"M4 10h16M8.5 3.5v4M15.5 3.5v4M8 14h2M12 14h2M16 14h.01\"/>", "app-office-hr": "<circle cx=\"9\" cy=\"9\" r=\"3\"/><path d=\"M3.5 19c.5-3.5 3-5 5.5-5s5 1.5 5.5 5\"/><circle cx=\"17\" cy=\"8\" r=\"2.2\"/><path d=\"M16 13.2c2.6-.2 4.2 1.4 4.5 4.3\"/>", "app-warehouse-pro": "<path d=\"M12 3.5l8 4v9l-8 4-8-4v-9z\"/><path d=\"M4 7.5l8 4 8-4M12 11.5v9\"/>", "app-pixel-weather": "<path d=\"M7 18.5h9.5a3.7 3.7 0 0 0 .4-7.4A5 5 0 0 0 7.3 10 4.2 4.2 0 0 0 7 18.5z\"/><path d=\"M17.5 4.5l-.7 1.2M21 8.5l-1.3.4M13.5 3.6l.2 1.3\"/>", "app-mobile-academy": "<rect x=\"7\" y=\"3\" width=\"10\" height=\"18\" rx=\"2\"/><path d=\"M10 7.5l2-1 2 1-2 1zM10.6 9.2v1.3c.4.4 2.4.4 2.8 0V9.2M11 18h2\"/>", "app-community-radar": "<circle cx=\"12\" cy=\"12\" r=\"8.5\"/><circle cx=\"12\" cy=\"12\" r=\"4.5\"/><path d=\"M12 12l5.5-5.5\"/><circle cx=\"12\" cy=\"12\" r=\"1\" fill=\"currentColor\"/>", "app-invoice-pro": "<path d=\"M6 3.5h12v17l-2.5-1.7-1.8 1.7-1.7-1.7-1.8 1.7-1.7-1.7L6 20.5z\"/><path d=\"M9 8h6M9 11.5h6M9 15h3\"/>", "app-pixel-link": "<path d=\"M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1\"/><path d=\"M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1\"/>", "app-wake-os": "<path d=\"M12 3.5v8\"/><path d=\"M7 6.5a8 8 0 1 0 10 0\"/>", "app-smart-storage": "<ellipse cx=\"12\" cy=\"6\" rx=\"7.5\" ry=\"2.8\"/><path d=\"M4.5 6v6c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8V6M4.5 12v6c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8v-6\"/>", "app-pixelview-pro": "<rect x=\"3.5\" y=\"5\" width=\"17\" height=\"14\" rx=\"2\"/><circle cx=\"9\" cy=\"10\" r=\"1.6\"/><path d=\"M4 17l5-4.5 4 3.5 3-2.5 4 3.5\"/>", "app-technician-command": "<path d=\"M20 7.5a4.5 4.5 0 0 1-6 4.2L7 18.7A2 2 0 0 1 4.2 16l7-7A4.5 4.5 0 0 1 16.5 3l-2.8 2.8 1.5 1.5z\"/>", "app-pixel-vault": "<rect x=\"3.5\" y=\"4.5\" width=\"17\" height=\"15\" rx=\"2\"/><circle cx=\"12\" cy=\"12\" r=\"3.5\"/><path d=\"M12 8.5v1.2M12 14.3v1.2M8.5 12h1.2M14.3 12h1.2M7 19.5v1.5M17 19.5v1.5\"/>", "app-free-tv": "<rect x=\"3.5\" y=\"6.5\" width=\"17\" height=\"12\" rx=\"2\"/><path d=\"M8.5 3.5l3.5 3 3.5-3M9.5 21h5\"/>", "app-academy": "<path d=\"M2.5 9.5L12 5l9.5 4.5L12 14z\"/><path d=\"M6.5 11.8v4.2c0 1.2 2.5 2.5 5.5 2.5s5.5-1.3 5.5-2.5v-4.2M21.5 9.5v5\"/>", "app-cert-forge": "<rect x=\"3.5\" y=\"4.5\" width=\"17\" height=\"12\" rx=\"1.8\"/><path d=\"M7.5 9h9M7.5 12h5\"/><circle cx=\"16\" cy=\"17.5\" r=\"2.3\"/><path d=\"M14.8 19.5l-.8 2 2-1 2 1-.8-2\"/>", "app-cv-builder": "<path d=\"M7 3.5h7.5L19 8v12.5H7z\"/><path d=\"M14.5 3.5V8H19\"/><circle cx=\"12\" cy=\"12.2\" r=\"1.7\"/><path d=\"M9 17.5c.3-1.8 1.5-2.7 3-2.7s2.7.9 3 2.7\"/>", "app-diagnostic": "<path d=\"M3 12h4l2-5 4 10 2-5h6\"/>", "app-remote-assistant": "<path d=\"M4.5 14v-2a7.5 7.5 0 0 1 15 0v2\"/><rect x=\"3.5\" y=\"13.5\" width=\"3.5\" height=\"5.5\" rx=\"1.2\"/><rect x=\"17\" y=\"13.5\" width=\"3.5\" height=\"5.5\" rx=\"1.2\"/><path d=\"M18.5 19c0 1.5-2 2-5 2\"/>", "app-technician-os": "<rect x=\"3.5\" y=\"8\" width=\"17\" height=\"11\" rx=\"2\"/><path d=\"M9 8V6a1.5 1.5 0 0 1 1.500-1.5h3A1.500 1.500 0 0 1 15 6v2M3.500 13h17M11 13v2h2v-2\"/>", "app-html-workspace": "<path d=\"M8.5 7.5L4 12l4.5 4.5M15.5 7.5L20 12l-4.5 4.5M13.5 5l-3 14\"/>", "app-pixel-code": "<rect x=\"3.5\" y=\"5\" width=\"17\" height=\"14\" rx=\"2\"/><path d=\"M7.5 10l3 2.5-3 2.5M12.5 15h4\"/>", "app-pixel-diagnose": "<circle cx=\"10.5\" cy=\"10.5\" r=\"6\"/><path d=\"M15 15l5 5M7.5 10.5h1.8l1-2 1.4 4 .9-2h1\"/>", "app-html-learning": "<path d=\"M4 5.5C6.5 4.5 9.5 4.5 12 6c2.5-1.5 5.5-1.5 8-.5v13c-2.5-1-5.5-1-8 .5-2.5-1.5-5.5-1.5-8-.5z\"/><path d=\"M12 6v13.5\"/>", "app-pixel-rescue": "<circle cx=\"12\" cy=\"12\" r=\"8.5\"/><circle cx=\"12\" cy=\"12\" r=\"3.6\"/><path d=\"M6 6l3.5 3.5M18 6l-3.5 3.5M6 18l3.5-3.5M18 18l-3.5-3.5\"/>", "app-pixel-wifi": "<path d=\"M3.5 9.5a12 12 0 0 1 17 0M6.5 12.8a7.7 7.7 0 0 1 11 0M9.4 16a3.5 3.5 0 0 1 5.2 0\"/><circle cx=\"12\" cy=\"19\" r=\"1\" fill=\"currentColor\"/>", "app-pixel-office": "<rect x=\"3.5\" y=\"4.5\" width=\"17\" height=\"11\" rx=\"2\"/><path d=\"M9 20h6M12 15.5V20M7 9h6M7 12h10\"/>", "app-globe-cameras": "<circle cx=\"11\" cy=\"11\" r=\"7.5\"/><path d=\"M3.5 11h15M11 3.5c2.600 2.700 2.600 12.300 0 15M11 3.5c-2.600 2.700-2.600 12.300 0 15\"/><circle cx=\"17.500\" cy=\"17.500\" r=\"2.700\"/>", "app-drive-manager": "<rect x=\"9\" y=\"3.5\" width=\"6\" height=\"7\" rx=\"1\"/><path d=\"M10.800 6.500h.01M13.200 6.500h.01\"/><rect x=\"7\" y=\"10.500\" width=\"10\" height=\"10\" rx=\"2\"/>", "app-freetv-android": "<rect x=\"7\" y=\"3\" width=\"10\" height=\"18\" rx=\"2\"/><path d=\"M10 8.500l5 3.500-5 3.500z\"/>"};
function emblem(id){
  if(PICTO[id]) return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${PICTO[id]}</svg>`;
  return genEmblem(id);
}
function genEmblem(id){
  const r=seed(id),f=n=>n.toFixed(2);
  const sides=3+Math.floor(r()*5), rot=r()*Math.PI*2, rad=3.6+r()*1.9;
  let poly="";for(let i=0;i<sides;i++){const a=rot+i*2*Math.PI/sides;poly+=(i?"L":"M")+f(12+Math.cos(a)*rad)+" "+f(12+Math.sin(a)*rad);}poly+="Z";
  const ticks=2+Math.floor(r()*3);let t="";
  for(let i=0;i<ticks;i++){const a=r()*Math.PI*2,r1=6.1,r2=6.1+1.1+r()*1.1;t+=`M${f(12+Math.cos(a)*r1)} ${f(12+Math.sin(a)*r1)}L${f(12+Math.cos(a)*r2)} ${f(12+Math.sin(a)*r2)}`;}
  const va=rot+Math.floor(r()*sides)*2*Math.PI/sides, dx=12+Math.cos(va)*rad, dy=12+Math.sin(va)*rad;
  const hexOpen=Math.floor(r()*6); // one hex edge left open: the "aperture" gap, different on every app
  const pts=[];for(let i=0;i<6;i++){const a=-Math.PI/2+i*Math.PI/3;pts.push([12+Math.cos(a)*9.4,12+Math.sin(a)*9.4]);}
  let hex="";for(let i=0;i<6;i++){if(i===hexOpen)continue;const p=pts[i],q=pts[(i+1)%6];hex+=`M${f(p[0])} ${f(p[1])}L${f(q[0])} ${f(q[1])}`;}
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="${hex}"/><path d="${poly}"/><path d="${t}" opacity=".7"/><circle cx="${f(dx)}" cy="${f(dy)}" r="1.15" fill="currentColor" stroke="none"/></svg>`;
}

/* ---- register every repo as an OS app ---- */
const ALLOW="fullscreen; autoplay; gamepad; wake-lock; camera; microphone; geolocation; clipboard-read; clipboard-write; display-capture; web-share";
REPOS.forEach(a=>{
  a.icon=emblem(a.id);
  registerApp({
    id:a.id,name:a.name,category:a.cat,icon:a.icon,desc:a.desc,width:a.w,height:a.h,
    launch(body){
      if(a.mode==="capsule"){
        body.classList.add("game");
        body.innerHTML=`<iframe src="${a.file}" title="${esc(a.name)}" allow="${ALLOW}" allowfullscreen></iframe>`;
        const frame=body.querySelector("iframe"), win=body.closest(".pwin");
        win.addEventListener("mousedown",()=>setTimeout(()=>{try{frame.focus();frame.contentWindow.focus();}catch(e){}},0));
        frame.addEventListener("load",()=>{try{frame.contentWindow.focus();}catch(e){}});
      }else{
        body.innerHTML=`<div class="rp-native"><div class="rp-badge">${a.icon}</div><h3>${esc(a.name)}</h3>
          <div class="rp-tag warn">${esc(a.note)}</div><p>${esc(a.desc)}</p>
          <p class="rp-dim">${a.mode==="server"?"This app talks to its own backend, so it cannot run as an offline window inside the OS.":"This repo is not a browser app, so it cannot run inside a browser window."} The OS does not pretend otherwise.</p>
          <a class="rp-btn" href="${repoUrl(a)}" target="_blank" rel="noopener">OPEN SOURCE REPO ↗</a></div>`;
      }
    }
  });
});

/* ---- App Directory ---- */
const css=document.createElement("style");
css.textContent=`
.rp{display:flex;flex-direction:column;height:100%;background:var(--bg2);color:var(--tx);font-family:var(--body)}
.rp-top{padding:14px 16px 10px;border-bottom:1px solid var(--br);display:flex;flex-direction:column;gap:10px}
.rp-head{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap}
.rp-head b{font-family:var(--disp);font-size:13px;letter-spacing:.14em}
.rp-head span{font-family:var(--mono);font-size:10px;color:var(--tx3);letter-spacing:.08em}
.rp-q{width:100%;background:var(--glass);border:1px solid var(--br2);border-radius:9px;color:var(--tx);padding:9px 12px;font:13px var(--body);outline:none}
.rp-q:focus{border-color:var(--tl);box-shadow:0 0 0 3px var(--tl-a)}
.rp-chips{display:flex;gap:6px;flex-wrap:wrap}
.rp-chip{background:transparent;border:1px solid var(--br2);color:var(--tx2);border-radius:99px;padding:4px 10px;font:10px var(--mono);letter-spacing:.08em}
.rp-chip.on,.rp-chip:hover{border-color:var(--tl);color:var(--tl);background:var(--tl-a)}
.rp-grid{flex:1;overflow:auto;padding:14px 16px 18px;display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:10px;align-content:start}
.rp-card{background:var(--glass);border:1px solid var(--br);border-radius:12px;padding:12px;display:flex;flex-direction:column;gap:8px;transition:border-color .15s,background .15s}
.rp-card:hover{border-color:var(--br3);background:var(--glass2)}
.rp-row{display:flex;gap:10px;align-items:center}
.rp-badge{width:40px;height:40px;flex:none;border-radius:10px;background:var(--glass2);border:1px solid var(--br2);display:flex;align-items:center;justify-content:center;color:var(--tl)}
.rp-badge svg{width:22px;height:22px}
.rp-card h4{font-size:13.5px;font-weight:600}
.rp-card .rp-cat{font:9px var(--mono);letter-spacing:.14em;color:var(--tx3)}
.rp-card p{font-size:11.5px;line-height:1.45;color:var(--tx2);display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;min-height:50px}
.rp-tag{align-self:flex-start;font:9px var(--mono);letter-spacing:.1em;padding:3px 7px;border-radius:5px;border:1px solid var(--tl);color:var(--tl);background:var(--tl-a)}
.rp-tag.warn{border-color:var(--gd);color:var(--gd);background:var(--gd-a)}
.rp-note{font-size:10.5px;color:var(--gd);line-height:1.4}
.rp-act{display:flex;gap:6px;margin-top:auto}
.rp-btn{flex:1;text-align:center;text-decoration:none;background:var(--pp);border:0;color:#fff;border-radius:8px;padding:8px 10px;font:600 10.5px var(--mono);letter-spacing:.1em;display:inline-block}
.rp-btn:hover{filter:brightness(1.15)}
.rp-btn.ghost{background:transparent;border:1px solid var(--br2);color:var(--tx2);flex:none}
.rp-btn.ghost:hover{border-color:var(--tl);color:var(--tl)}
.rp-empty{grid-column:1/-1;text-align:center;color:var(--tx3);font:11px var(--mono);padding:40px 0}
.rp-native{height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:24px;text-align:center;background:var(--bg2);color:var(--tx)}
.rp-native h3{font-family:var(--disp);letter-spacing:.12em;font-size:15px}
.rp-native p{font-size:12.5px;color:var(--tx2);max-width:360px;line-height:1.5}
.rp-native .rp-dim{color:var(--tx3);font-size:11px}
.rp-native .rp-badge{width:64px;height:64px}.rp-native .rp-badge svg{width:36px;height:36px}
.rp-native .rp-btn{flex:none;padding:10px 18px}
`;
document.head.appendChild(css);

registerApp({
  id:"pixel-apps",name:"Pixel Apps",category:"System",
  icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6"/><path d="M16.75 13.5l3.25 3.25-3.25 3.25-3.25-3.25z"/></svg>',
  desc:"Directory of every PixelProTech, Audio Hospital and Frequency Oasis app that runs in this OS.",width:940,height:640,
  launch(body){
    body.classList.add("bleed");
    const cats=["ALL",...[...new Set(REPOS.map(a=>a.cat))].sort()];
    let cat="ALL",q="";
    body.innerHTML=`<div class="rp"><div class="rp-top"><div class="rp-head"><b>PIXEL APPS</b><span id="rp-count"></span></div>
      <input class="rp-q" placeholder="Search apps, repos, categories…" autocomplete="off"><div class="rp-chips"></div></div><div class="rp-grid"></div></div>`;
    const grid=body.querySelector(".rp-grid"),chips=body.querySelector(".rp-chips"),count=body.querySelector("#rp-count");
    function draw(){
      chips.innerHTML=cats.map(c=>`<button class="rp-chip${c===cat?" on":""}" data-c="${esc(c)}">${esc(c.toUpperCase())}</button>`).join("");
      const f=REPOS.filter(a=>(cat==="ALL"||a.cat===cat)&&(!q||(a.name+" "+a.cat+" "+a.desc+" "+a.repo).toLowerCase().includes(q)));
      const live=REPOS.filter(a=>a.mode==="capsule").length;
      count.textContent=`${live} RUN OFFLINE IN THE OS · ${REPOS.length-live} OUTSIDE THE OS · ${REPOS.length} REPOS`;
      grid.innerHTML=f.length?f.map(a=>`<div class="rp-card"><div class="rp-row"><div class="rp-badge">${a.icon}</div><div><h4>${esc(a.name)}</h4><div class="rp-cat">${esc(a.cat.toUpperCase())}</div></div></div>
        <p>${esc(a.desc)}</p>
        <span class="rp-tag${a.mode==="capsule"?"":" warn"}">${a.mode==="capsule"?"RUNS OFFLINE IN OS":esc(a.note)}</span>
        ${a.mode==="capsule"&&a.note?`<div class="rp-note">${esc(a.note)}</div>`:""}
        <div class="rp-act"><button class="rp-btn" data-o="${a.id}">${a.mode==="capsule"?"OPEN":"DETAILS"}</button><a class="rp-btn ghost" href="${repoUrl(a)}" target="_blank" rel="noopener">REPO ↗</a></div></div>`).join(""):`<div class="rp-empty">NO APPS MATCH</div>`;
    }
    chips.addEventListener("click",e=>{const b=e.target.closest(".rp-chip");if(b){cat=b.dataset.c;draw();}});
    grid.addEventListener("click",e=>{const b=e.target.closest("[data-o]");if(b)openWindow(b.dataset.o);});
    body.querySelector(".rp-q").addEventListener("input",e=>{q=e.target.value.trim().toLowerCase();draw();});
    draw();
  }
});
OS.desktopIcons.push("pixel-apps");
OS.repos=REPOS;
})();
