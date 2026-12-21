# NB EasyOS — Official Public Releases & Launch Site (Community Edition)

**@2026 Designed & Developed by NB Studio (รศ.ดร.นันทะ บุตรน้อย / Assoc. Prof. Dr. Nunta Bootnoi)**  
🌐 **Landing Page:** https://nunkunstudio-ux.github.io/nb-easyos-releases/  
📦 **OTA Releases:** https://github.com/nunkunstudio-ux/nb-easyos-releases/releases  
✉️ **Official Contact:** `nunkun.studio@gmail.com` • `nunta2015@icloud.com`
☕ **Support Development:** https://ko-fi.com/nbeasyos

---

## เกี่ยวกับคลังดาวน์โหลดนี้ / About This Public Repository

คลังนี้เผยแพร่ **NB EasyOS Community Edition (Free 100%)** สำหรับผู้ใช้งานทั่วไป:
1. **Free Community ISOs:** รุ่น `Lite (32-bit i386 / 64-bit amd64)` และ `Modern (64-bit amd64)`
2. **Public Community OTA (`easyos-desktop_*_all.deb`):** แพ็กเกจอัปเดตสำหรับเครื่องที่ติดตั้งรุ่น Community อยู่แล้ว *(สำหรับโรงเรียน สถานศึกษา และหน่วยงานที่สนใจใช้งาน Classroom / EasyFreeze สามารถติดต่อขอคำปรึกษาการติดตั้งระบบได้โดยตรงจากผู้พัฒนา)*

---

## วิธีอัปเดต OTA บนเครื่อง NB EasyOS / EasyOS
- **ผ่าน GUI:** เปิด **NB EasyOS OTA Updater** → กดตรวจเช็กและอัปเดตอัตโนมัติ
- **ผ่าน Terminal (v1.0.4 ขึ้นไป):**
  ```bash
  sudo easyos-update
  ```
- **สำหรับเครื่องเดิมที่ยังเป็น v1.0.3 หรือเก่ากว่า:**
  ดาวน์โหลดไฟล์ `easyos-desktop_1.0.5_all.deb` จากหน้า [Releases](https://github.com/nunkunstudio-ux/nb-easyos-releases/releases/latest) แล้วรัน:
  ```bash
  sudo easyos-update --file ~/Downloads/easyos-desktop_1.0.5_all.deb
  ```

---

## Open-Source & Linux Attribution
NB EasyOS builds upon **Debian GNU/Linux 12 (Bookworm)**, the **Linux Kernel (GPLv2)**, **XFCE Desktop**, **GRUB2**, **Plymouth**, **LightDM**, **Calamares**, **GParted**, **PipeWire**, **Chromium / Firefox ESR**, **Flatpak / Bottles / Wine**, **Node.js**, and **Python 3 / GTK3**.  
ดูรายละเอียดเครดิตและลิงก์ซอร์สโค้ดต้นทางครบถ้วนได้ที่ [OPEN_SOURCE_CREDITS.md](./OPEN_SOURCE_CREDITS.md) และ https://www.debian.org/source/
