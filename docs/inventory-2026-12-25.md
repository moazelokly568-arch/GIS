# ME Surveying platform - inventory of every video before the wipe

Taken 25 December 2026, 19:2x Cairo, from repo moazelokly568-arch/GIS at commit 195066b (working tree clean, local HEAD = origin HEAD). Read-only: nothing was removed to produce this file. Durations are ffprobe on the actual files, sizes are bytes on disk.

## 1. Hosted lesson videos (his own productions, 13 files)

Page: الكورسات tab (#videos), inside the section groups. The entry lives in the GM_LESSONS array hardcoded in index.html (line 8807). File: videos/.

| # | section | title | label | seconds | bytes | file |
|---|---|---|---|---|---|---|
| 1 | الأساس | إيه هي المساحة؟ | 1:27 | 87.3 | 4,159,793 | videos/lesson-01.mp4 |
| 2 | الأساس | المستوية والجيوديسية | 1:40 | 99.6 | 4,419,990 | videos/lesson-02.mp4 |
| 3 | الأساس | شبكات الإحداثيات والمراجع | 1:42 | 102.0 | 4,214,833 | videos/lesson-03.mp4 |
| 4 | أنواع المساحة | أنواع المساحة: الخريطة الكاملة | 1:39 | 99.3 | 4,245,935 | videos/lesson-04.mp4 |
| 5 | أنواع المساحة | الطبوغرافية ١ - المناسيب والكنتور | 1:40 | 100.3 | 4,228,998 | videos/lesson-05.mp4 |
| 6 | أنواع المساحة | الطبوغرافية ٢ - من الرفع للخريطة | 1:37 | 96.8 | 4,184,765 | videos/lesson-06.mp4 |
| 7 | أنواع المساحة | الكادسترالية | 1:46 | 106.0 | 4,269,601 | videos/lesson-07.mp4 |
| 8 | أنواع المساحة | الهندسية والإنشاءات - من التصميم للأرض | 1:38 | 98.2 | 4,006,439 | videos/lesson-08.mp4 |
| 9 | أنواع المساحة | مساحة الطرق - محور وقطاعات وكميات | 1:40 | 99.5 | 3,947,238 | videos/lesson-09.mp4 |
| 10 | أنواع المساحة | الهيدروغرافية - قيعان المياه والعمق | 1:46 | 105.9 | 4,229,681 | videos/lesson-10.mp4 |
| 11 | أنواع المساحة | مساحة المناجم - الأنفاق والحفر وحجوم الاستخراج | 1:38 | 97.6 | 3,858,456 | videos/lesson-11.mp4 |
| 12 | أنواع المساحة | الجوية - من الصورة للخريطة | 1:42 | 101.9 | 3,985,475 | videos/lesson-12.mp4 |
| 13 | أنواع المساحة | الفلكية - الشمال من النجوم | 1:41 | 101.4 | 3,882,449 | videos/lesson-13.mp4 |

Subtotal: 53,633,653 bytes across 13 files.

## 2. Series episodes (1 file)

Entry lives in videos/series.json (data, not code). It was hidden at inventory time and set to publish itself at 2026-12-26T09:00:00+02:00 (commit 195066b).

| series | n | title | label | seconds | bytes | file | poster |
|---|---|---|---|---|---|---|---|
| الأجهزة المساحية | 1 | الميزان - إيه اللي بيقيسه وإيه اللي ما بيقيسهوش | 18:09 | 1088.9 | 47,500,804 | videos/devices/ep-01.mp4 | videos/devices/ep-01.png (164,949 B) |

أوتوكاد من الصفر للاحتراف: zero episodes, rendered as «0 كورس».

## 3. External course entries (37 records, no bytes of ours)

Page: مكتبة يوتيوب tab, plus the homepage CTA and the 37 badge. Data: COURSES_DATA in index.html (line 522731). 30 YouTube entries (27 playlists, 3 single videos) and 7 course pages. Third-party instructors; the bytes live on YouTube and on those sites.

| id | title | url |
|---|---|---|
| yt-arcgispro-1 | دورة احتراف برنامج ArcGIS Pro الشاملة | https://www.youtube.com/playlist?list=PLAmynD-FQS9sQJ_UwbyFrR3cT_Ful8C-S |
| yt-arcgispro-2 | ArcGIS Pro Tutorials 2025 | دورة تعلم الآرك برو من البداية للاحتراف | https://www.youtube.com/playlist?list=PLl3mv7ez3cXJAIsko1k_rBobRXFkKEAla |
| yt-arcgispro-3 | ArcGIS Pro Mastery — من الصفر إلى الاحتراف | https://www.youtube.com/playlist?list=PLxKGvgVeo5DpgCyAho1htjl4T9KxfylOE |
| yt-arcgispro-4 | دورة برنامج ArcGIS Pro من البداية للاحتراف | https://www.youtube.com/playlist?list=PLi5-9SH2ORG1kDx2UU1oKaFZRaLJn9xqv |
| yt-arcmap-1 | ArcGIS Desktop Basic — سلسلة تعلم المهارات الأساسية لسوق العمل | https://www.youtube.com/playlist?list=PL1V_XeFUHTAjMx03AwQAmsxpklpuyimNF |
| yt-arcmap-2 | دروس تعلم ArcGIS Desktop من البداية إلى الاحتراف | https://www.youtube.com/playlist?list=PL5mUs39LM9Xpp9x1--0axlUlEGPjxGugF |
| yt-qgis-1 | كورس برنامج QGIS الاحترافي الكامل بالعربي | https://www.youtube.com/playlist?list=PLi5-9SH2ORG1hZxtnlMO9Sm65uZr8Z09k |
| yt-qgis-2 | دليلك الشامل لاحتراف برنامج QGIS | https://www.youtube.com/playlist?list=PLfzYIeY-sGKYjAfldLKgdm9vGXz84FDOJ |
| yt-civil3d-1 | Civil 3D Tutorial 2025 | دورة تعلم سيفيل ثري دي من البداية للاحتراف | https://www.youtube.com/playlist?list=PLl3mv7ez3cXLj91H00HPW36Aoui8_Yfyo |
| yt-civil3d-2 | كورس Civil 3D لمهندسي المساحة والمكتب الفني | https://www.youtube.com/playlist?list=PLsxJVJOfXRYqHnKrngOvMu_bNbq4kCRPZ |
| yt-civil3d-3 | كورس Civil 3D 2025 من الصفر إلى الاحتراف | https://www.youtube.com/playlist?list=PLfzYIeY-sGKaUYbsc-rw-XdMcyoQItLgD |
| yt-civil3d-4 | دورة تصميم الطرق وحساب الكميات ببرنامج Civil 3D | https://www.youtube.com/playlist?list=PLIXvNY3UIXsQCngNt6murDk71bhysk_2b |
| yt-autocad-1 | دورة برنامج الأوتوكاد الخاص بمهندسي المساحة | https://www.youtube.com/playlist?list=PLa64k2BLAHUEMwc-cruNT8W-TPszooLP2 |
| yt-autocad-2 | سلسلة شرح حساب الكميات وحصر الأعمال المساحية (Quantity Surveying) | https://www.youtube.com/playlist?list=PLVgrGgkWLpZbMZh9jB7Rb6-tFrclBVJ1U |
| yt-sokkialink-1 | شرح برنامج سوكيا لينك Sokkia Link وتحويل ملفات الرصد المساحي | https://www.youtube.com/playlist?list=PLwF8zEVKZdTYi9KOxe-QqH2jZR6gfvJZj |
| yt-total-1 | كورس جهاز التوتال ستيشن الشامل (Total Station Course) | https://www.youtube.com/playlist?list=PL7SrxjQSm3bhBjJhKdh2XJYOGj5VDM1r0 |
| yt-total-2 | شرح التوتال ستيشن السوكيا IM52 والعمل الميداني | https://www.youtube.com/watch?v=RGW0LGOPjC0 |
| yt-gps-1 | شرح جهاز الـ GNSS / GPS المساحي ومكوناته وطرق الرصد | https://www.youtube.com/playlist?list=PL7SrxjQSm3bjYJuiR0JXrdWw9oaw1aXt2 |
| yt-gps-2 | شرح عملي لجهاز SinoGNSS GPS في الرفع والتوقيع المساحي | https://www.youtube.com/playlist?list=PLh-CNzYDkjnedNa_CcNz7o5_v0BLVBjHP |
| yt-level-1 | الميزانية الشبكية بميزان القامة وحساب الكميات والتكعيب عملياً | https://www.youtube.com/watch?v=3rAtsbuUVCQ |
| yt-level-2 | كل شيء عن الميزانية الطولية والعرضية (Profiles & Cross Sections) | https://www.youtube.com/watch?v=alFgb0JehW8 |
| yt-envi-1 | دورة برنامج ENVI الكاملة لتحليل المرئيات الفضائية والاستشعار عن بعد | https://www.youtube.com/playlist?list=PLxBkPnpQC7VkvkbOB2z1Woq9XdEUZpS6I |
| yt-erdas-1 | سلسلة شرح برنامج ERDAS Imagine للاستشعار عن بعد بالعربي | https://www.youtube.com/playlist?list=PLiEQEIGQdhXUv1a0YErOXZN5ILX1uKHtI |
| yt-drone-1 | معالجة صور طائرات الدرون ونقاط التحكم الأرضية GCP في Agisoft Metashape | https://www.youtube.com/playlist?list=PLRdojOOE9vAaktY6muAxZat3M1GRgmLSd |
| yt-pix4d-1 | شرح برنامج Pix4D Mapper بالعربي: rayCloud وحساب الحجوم وتقرير الجودة | https://www.youtube.com/playlist?list=PLVJZLz894PCE5bUCGyG8xUw1mhimRE4cZ |
| yt-globalmapper-1 | دورة برنامج Global Mapper & Google Earth Pro للمساحة و GIS | https://www.youtube.com/playlist?list=PLi5-9SH2ORG33oQuhhG_5A2MRGPBUoXzx |
| yt-gee-1 | دورة منصة Google Earth Engine (GEE) الكاملة بالعربي | https://www.youtube.com/playlist?list=PLUbJnXfqWLdwVdz8-KdIJaASgfAP2UBJh |
| yt-gee-2 | كورس تطبيقات Google Earth Engine في الدراسات البيئية والجغرافية | https://www.youtube.com/playlist?list=PL3VABW3wEhbl3wnpGVUHqpNPoktAtV6wb |
| yt-agol-1 | كورس كامل لتعلم ArcGIS Online وتطبيقات الويب والموبايل الميدانية | https://www.youtube.com/playlist?list=PLjRhte5MegYkB2-U7dtNkbB9OsbRSSkCg |
| yt-python-1 | البرمجة بلغة بايثون في نظم المعلومات الجغرافية (ArcPy & GeoPandas) | https://www.youtube.com/playlist?list=PLpmHtKox86gsg38cc298hG_TJXoB0MLoR |
| web-esri-1 | Esri Academy Training Catalog — الكتالوج الرسمي لكورسات شركة Esri | https://www.esri.com/en-us/training/catalog/all-training |
| web-coursera-1 | Geographic Information Systems (GIS) Specialization — تخصص نظم المعلومات الجغرافية | https://www.coursera.org/specializations/gis |
| web-nasa-1 | NASA ARSET — برنامج وكالة ناسا التدريبي للاستشعار عن بعد التطبيقي | https://www.earthdata.nasa.gov/data/projects/arset |
| web-autodesk-1 | Autodesk Civil 3D Official Learning Pathways — المسار الرسمي من أوتوديسك | https://www.autodesk.com/learn/ondemand/curated/civil-3d-quick-start-guide |
| web-qgis-1 | QGIS Official Training Manual — الدليل التدريبي الرسمي الشامل لبرنامج QGIS | https://docs.qgis.org/latest/en/docs/training_manual/index.html |
| web-edx-1 | Fundamentals of Geospatial Science & Remote Sensing — جامعة ألاسكا على edX | https://www.edx.org/certificates/professional-certificate/alaskax-fundamentals-of-geospatial-science |
| web-ocwgis-1 | GIS OpenCourseWare & GEO University — منصة المقررات المفتوحة للجيوماتكس | https://courses.gisopencourseware.org/ |

## 4. Posters and other media

- 14 poster images, 348,136 bytes total (videos/*.jpg, videos/devices/ep-01.png).
- ME-Surveying-1.0.apk: 871,418 bytes (Android build of the same platform, not video).
- ME-Surveying-1.8.apk: 858,771 bytes (Android build of the same platform, not video).
- ME-Surveying-1.9.apk: 858,747 bytes (Android build of the same platform, not video).

Uploaded but not linked: none. All 14 mp4 files are referenced exactly once (13 in GM_LESSONS, ep-01 in series.json).

## 5. Where the bytes live

- GitHub Pages, serving the repo working tree at https://moazelokly568-arch.github.io/GIS/. No CDN, no Drive, no Firebase Storage, no Vimeo, no HLS.
- videos/ total: 101,483,590 bytes (mp4 101,135,454 + posters 348,136).
- Published site (working tree, excluding .git): 109,207,872 bytes.
- .git: 132,633,403 bytes; it keeps every replaced cut forever (lesson-01 had 3 cuts, ep-01 had 2). History is never rewritten, so deletion removes files from the served tree, not from the repo's history.

## 6. What was attached where

- الكورسات tab: the 13 lessons in two groups (الأساس 3, أنواع المساحة 10) plus the two series lists (الأجهزة المساحية with ep 1 hidden, أوتوكاد empty).
- مكتبة يوتيوب tab + homepage CTA + nav badge: the 37 external course records.
- Homepage dashboard: resume-lesson card, progress percentage, per-section counters.
- Firestore: per-video progress records (gm-video-progress) keyed by lesson, and device history referencing lesson ids.
