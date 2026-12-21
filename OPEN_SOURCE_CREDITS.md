# Open-Source Software Credits & Licensing Notice — NB EasyOS

**@2026 NB Studio (Assoc. Prof. Dr. Nunta Bootnoi)**  
Public Release Hub: https://github.com/nunkunstudio-ux/nb-easyos-releases  
Official Contact: `nunkun.studio@gmail.com` • `nunta2015@icloud.com` • https://ko-fi.com/nbeasyos

NB EasyOS is an AI-native desktop operating system distribution built atop the **Debian GNU/Linux** ecosystem and free/open-source software (FOSS). We gratefully acknowledge the upstream projects and maintainers whose work makes this distribution possible.

---

## 1. Upstream Base System & Open-Source Components

| Component / Project | Role in NB EasyOS | License / Attribution |
| :--- | :--- | :--- |
| **Debian GNU/Linux 12 (Bookworm)** | Base OS distribution & APT package infrastructure | DFSG-compliant Open Source (GPL, MIT, BSD, Apache-2.0) — https://www.debian.org/ |
| **Linux Kernel** | Hardware, CPU, GPU, USB & network kernel | GNU GPLv2 — https://www.kernel.org/ |
| **XFCE Desktop Environment** | Desktop shell (`xfwm4`, `xfce4-panel`, `xfdesktop`, `thunar`, `xfce4-whiskermenu-plugin`) | GNU GPLv2 / LGPL — https://www.xfce.org/ |
| **GRUB2 & Plymouth** | Bootloader & graphical boot/shutdown splash | GNU GPLv3 / GPLv2 |
| **LightDM & GTK Greeter** | Login display manager | GNU GPLv3 |
| **Calamares Installer** | Offline graphical system installer | GNU GPLv3+ — https://calamares.io/ |
| **GParted & e2fsprogs / dosfstools / exfatprogs / ntfs-3g** | Disk partitioning & filesystem utilities | GNU GPLv2+ |
| **PipeWire & WirePlumber & Blueman** | Audio routing & Bluetooth management | MIT / LGPL / GPL |
| **Chromium / Mozilla Firefox ESR** | Web browser & PWA runtime (`amd64` / `i386`) | BSD-3-Clause / MPL-2.0 |
| **Flatpak & Bottles & Wine** | Sandboxed desktop runtime & Windows compatibility layer | LGPLv2.1+ / GPLv3 / LGPLv2.1 |
| **Ollama** *(optional user-installed in App Store)* | Local offline LLM runtime | MIT License |
| **Node.js, Python 3, GTK3, PyCairo, PangoCairo** | System services & GUI toolkit | MIT / PSF / LGPLv2.1 |
| **Sarabun (Cadson Demak / Google Fonts), Noto, Liberation2, Crosextra, Thai TLWG (incl. Laksaman), Sipa Arundina Fonts** | Thai official & multilingual document typography | SIL OFL 1.1 / Apache-2.0 / GPL |
| **CUPS, Epson ESC/P-R (`printer-driver-escpr`), Gutenprint, Brother `brlaser`, HPLIP** | Printing & Thai printer drivers | Apache-2.0 / GPLv2+ / MIT |
| **PC/SC Lite (`pcscd`, `libccid`, `pcsc-tools`)** | USB Smart Card reader middleware (Thai ID Card compatible) | BSD-3-Clause / LGPLv2.1+ |

---

## 2. Source Code Availability (GNU GPL / LGPL Compliance)

All unmodified and modified Debian GNU/Linux, Linux Kernel, XFCE, Calamares, GParted, and GPL/LGPL upstream packages included in NB EasyOS binaries/ISO images remain licensed under their respective open-source licenses.

- Upstream Debian source packages corresponding to Debian 12 (Bookworm) binaries are publicly available at:  
  - https://www.debian.org/source/  
  - https://deb.debian.org/debian/pool/  
  - https://snapshot.debian.org/
- Any source archive request for GPL/LGPL system components distributed on physical media or OEM hardware with NB EasyOS may be submitted to **NB Studio** in accordance with the GNU GPL written offer provisions.

---

## 3. NB Studio Original Works & Trademarks

The following original creative works, custom applications, visual identities, and service platforms are **Copyright © 2026 NB Studio (Assoc. Prof. Dr. Nunta Bootnoi)** unless explicitly licensed otherwise:

- **NB EasyOS** name, vector monogram logo, and custom abstract watercolor artwork
- **NB EasyOS Desktop Shell, Welcome Hub, App Store, OTA Updater, Driver Manager, Senior Mode, Classroom Control Center & OEM/PXE Utilities**
- **EasyMail**, **EasyFiles**, **EasyNotes Offline**, **EasyAI Hybrid**, **EasyLecture Studio**, **EasyDocs AI Co-Author**, and **EasyDrop (EasyLink)**
- **Easy PWA Cloud Suite**: `EasyDocs`, `EasySlides`, `EasyClips`, `EasyClass`, `EasyArt`, `EasyDiagram`, `EasyExam`
