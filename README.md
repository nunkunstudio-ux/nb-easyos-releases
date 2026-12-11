# NB EasyOS — Official Public Releases & Launch Site

**@2026 Designed & Developed by NB Studio (Assoc. Prof. Dr. Nunta Bootnoi)**  
🌐 **Landing Page:** https://nunkunstudio-ux.github.io/nb-easyos-releases/  
📦 **OTA Releases:** https://github.com/nunkunstudio-ux/nb-easyos-releases/releases

---

## เกี่ยวกับคลังดาวน์โหลดนี้ / About This Public Repository

คลังนี้เป็น **ช่องทางเผยแพร่ไฟล์ติดตั้งสาธารณะอย่างเป็นทางการ (Public Release Hub)** ของ **NB EasyOS** สำหรับ:
1. **Free Community Editions (ISO):** รุ่น `Lite (32-bit i386 / 64-bit amd64)` และ `Modern (64-bit amd64)` *(สำหรับรุ่น Classroom Turnkey & OEM Factory ติดต่อสอบถามผ่าน NB Studio)*
2. **Public OTA Package (`easyos-desktop_*_all.deb`):** แพ็กเกจอัปเดตระบบ 1 คลิกสำหรับเครื่องที่ติดตั้ง EasyOS / NB EasyOS อยู่แล้วทั้ง 32-bit และ 64-bit

---

## วิธีอัปเดต OTA บนเครื่อง NB EasyOS / EasyOS
- **ผ่าน GUI:** เปิด **NB EasyOS OTA Updater** → กดตรวจเช็กและอัปเดตอัตโนมัติ
- **ผ่าน Terminal (จากเครื่องที่มี v1.0.4 ขึ้นไป):**
  ```bash
  sudo easyos-update
  ```
- **สำหรับเครื่องเดิมที่ยังเป็น v1.0.3 หรือเก่ากว่า (อัปเกรดมาใช้ Public OTA Hub ครั้งแรก):**
  ดาวน์โหลดไฟล์ `easyos-desktop_1.0.4_all.deb` จากหน้า [Releases](https://github.com/nunkunstudio-ux/nb-easyos-releases/releases/latest) แล้วรัน:
  ```bash
  sudo easyos-update --file ~/Downloads/easyos-desktop_1.0.4_all.deb
  ```

---

## Open-Source & Linux Attribution
NB EasyOS builds upon **Debian GNU/Linux 12 (Bookworm)**, the **Linux Kernel (GPLv2)**, **XFCE Desktop**, **GRUB2**, **Plymouth**, **LightDM**, **Calamares**, **GParted**, **PipeWire**, **Chromium / Firefox ESR**, **Flatpak / Bottles / Wine**, **Node.js**, and **Python 3 / GTK3**.  
ดูรายละเอียดเครดิตและลิงก์ซอร์สโค้ดต้นทางครบถ้วนได้ที่ [OPEN_SOURCE_CREDITS.md](./OPEN_SOURCE_CREDITS.md) และ https://www.debian.org/source/
