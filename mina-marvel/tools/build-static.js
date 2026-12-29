/* نسخة نشر ثابتة: بتنسخ ملفات الموقع بس (من غير السيرفر والنسخ الاحتياطية) في dist/ */
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, ".."), out = path.join(root, "dist");
fs.rmSync(out, { recursive: true, force: true });
for (const p of ["index.html", "css", "js", "assets"]) fs.cpSync(path.join(root, p), path.join(out, p), { recursive: true });
fs.rmSync(path.join(out, "assets/photos/future/file_00000000cbe072308192ce5d21bb422f.png"), { force: true });
if (!fs.existsSync(path.join(out, "assets/audio/Mina_Marvel_New_Year_2027.mp3"))) console.warn("تنبيه: ملف الأغنية الجديدة مش موجود في assets/audio");
console.log("dist/ جاهز للرفع");
