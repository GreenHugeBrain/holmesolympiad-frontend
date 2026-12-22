import { useState, useRef, useEffect } from "react";
import { api, tokens } from "./api.js";

const CONFIG = {
  date: "დაზუსტდება", place: "დაზუსტდება", fee: "— ₾", deadline: "დაზუსტდება",
  email: "info@holmes.ge", phone: "+995 5XX XX XX XX",
};
const GRADES = Array.from({ length: 12 }, (_, i) => i + 1);
const KA = ["საქმე", "მონაწილეები", "წესები და ფორმატი", "ოლიმპიადა ტარდება ადგილზე, ფურცლებზე. აი, რაც მონაწილეს წინასწარ უნდა იცოდეს.", "პირობები და თანხის დაბრუნება", "ეს სამუშაო ვარიანტია. გამოქვეყნებამდე შეავსე შენი რეალური პირობებით და გადაამოწმე იურისტთან.", "ოლიმპიადის ვიდეო", "ნაშრომი და შედეგი", "ვიდეო მთავარ გვერდზე", "ჰოლმსის ოლიმპიადა", "წესები", "კონტაქტი", "რეგისტრაცია", "შესვლა", "ჩემი გვერდი", "გასვლა", "ხედავ, მაგრამ ამჩნევ?", "ჰოლმსის ოლიმპიადა დაკვირვების, ლოგიკისა და დედუქციის შეჯიბრია მოსწავლეებისთვის.", "დარეგისტრირდი", "გადაატარე ლინზა და მოძებნე კვალი", "საქმის მასალა", "ექსპონატი A", "ვიდეო ჯერ არ არის დამატებული. ადმინის გვერდზე ჩასვი YouTube-ის ბმული.", "გზა ოლიმპიადამდე", "შეავსე რეგისტრაციის ფორმა და გადაიხადე საფასური.", "მიიღე პირადი კოდი და მოდი ოლიმპიადაზე.", "დაწერე ნაშრომი ფურცელზე, კოდის მითითებით.", "შედეგის გამოქვეყნების შემდეგ ნახე ნაშრომი შენს გვერდზე.", "ხშირად დასმული კითხვები", "გახსენი შენი საქმე", "რეგისტრაციის შემდეგ მიიღებ პირად კოდს და ანგარიშს, სადაც შედეგს ნახავ.", "სახელი", "გვარი", "ასაკი", "კლასი", "აირჩიე", "ელფოსტა (მშობლის ან მოსწავლის)", "პაროლი", "გადასვლა გადახდაზე", "გადახდა", "კლასი. საფასური:", "დემო რეჟიმი: ღილაკი გადახდას იმიტირებს. რეალურ ვერსიაში აქ ბანკის გადახდის გვერდი გაიხსნება.", "გადაიხადე", "უკან", "საქმე გაიხსნა", "შენი პირადი კოდია:", "ნაშრომზე აუცილებლად მიაწერე. კოდი ელფოსტაზეც გამოგეგზავნება.", "დაბრუნდი შენს საქმესთან", "შედი და ნახე ნაშრომი, ქულა და კომენტარი, როგორც კი შედეგები გამოქვეყნდება.", "ელფოსტა", "დემო: nino@test.ge / 1234 (შედეგით) ან admin@holmes.ge / admin", "კლასი · გადახდა:", "შედეგები ჯერ არ გამოქვეყნებულა. გამოქვეყნებისას ნაშრომი და ქულა აქ გამოჩნდება.", "შეფასებულია", "აქ გამოჩნდება დასკანერებული PDF", "ქულა:", "დაგვიკავშირდი", "ადგილი:", "მივიღეთ", "პასუხს ელფოსტაზე მიიღებ.", "შეტყობინება", "გაგზავნა", "დემო: შეტყობინება რეალურად არსად იგზავნება.", "რეგისტრაცია და კოდი", "გადახდის შემდეგ მონაწილე იღებს პირად კოდს (მაგალითად HO-0147). კოდი ნაშრომზე უნდა მიეწეროს, ნაშრომი კოდით ამოიცნობა.", "ოლიმპიადის დღე", "მონაწილე მოდის დანიშნულ ადგილას და ნაშრომს ფურცლებზე წერს. მისვლის დრო, ხანგრძლივობა და საჭირო ნივთები: დაზუსტდება.", "ასაკობრივი ჯგუფები", "დაზუსტდება.", "შეფასება", "ნაშრომებს ჟიური ამოწმებს და თითოეულს ქულასა და კომენტარს უწერს.", "შედეგები", "ნაშრომი დასკანერდება. გამოქვეყნების შემდეგ მოსწავლე თავის გვერდზე ნახავს სკანს, ქულას და კომენტარს.", "საფასური იხდება რეგისტრაციისას საბანკო ბარათით. რეგისტრაცია მტკიცდება მხოლოდ გადახდის წარმატებით დასრულების შემდეგ.", "თანხის დაბრუნება", "[შეავსე: რა შემთხვევაში და რა ვადაში ბრუნდება თანხა]", "პერსონალური მონაცემები", "სახელი, გვარი, ასაკი, კლასი და კონტაქტი გამოიყენება მხოლოდ ოლიმპიადის ორგანიზებისთვის. ნაშრომს მხოლოდ მისი მფლობელი ხედავს თავისი ანგარიშიდან.", "დაკვირვება ", "დედუქცია ", "ლოგიკა ", "რომელი კლასებისთვისაა?", "1–12 კლასის მოსწავლეებისთვის. ასაკობრივ ჯგუფებს რეგისტრაციის შემდეგ გაგიზიარებთ.", "როგორ ტარდება ოლიმპიადა?", "ფურცლებზე, ადგილზე. გადახდის შემდეგ მიიღებ პირად კოდს, რომელიც ნაშრომზე უნდა მიეწეროს.", "სად ვნახავ შედეგს?", "გამოქვეყნების შემდეგ შედი შენს გვერდზე და იხილავ დასკანერებულ ნაშრომს, ქულასა და კომენტარს.", "თარიღი", "ადგილი", "საფასური", "რეგისტრაცია იხურება", "შეავსე ყველა ველი. პაროლი მინიმუმ 4 სიმბოლოა.", "ამ ელფოსტით რეგისტრაცია უკვე არსებობს. გამოიყენე „შესვლა“.", "მონაცემები", "პირადი კოდი", "ელფოსტა ან პაროლი არასწორია.", "დადასტურებულია", "მოლოდინში", "ბმული სწორია, ვიდეო მთავარ გვერდზე ჩანს.", "ბმული ვერ ამოვიცანი. გამოიყენე YouTube-ის სრული ბმული.", "ბმულის ჩასმის შემდეგ ვიდეო მთავარ გვერდზე გამოჩნდება.", "შედეგების დამალვა", "შედეგების გამოქვეყნება", "კოდი", "მოსწავლე", "სკანი", "ქულა", "გადახდილია", "ატვირთულია", "ატვირთვა (დემო)", "შეავსე ყველა ველი.", "დაზუსტდება", "CSV ექსპორტი", "ამ ფორმატის ფაილი არ მიიღება. ატვირთე PDF ან JPG/PNG სურათები.", "ატვირთვა", "ბმული შენახულია.", "გადახდის გაგრძელება", "გაიარე ავტორიზაცია.", "ვერ მოიძებნა", "იტვირთება...", "კომენტარი", "მიბმულია", "მოხდა შეცდომა. სცადე თავიდან.", "ნაშრომზე აუცილებლად მიაწერე. კოდს შენს გვერდზეც ნახავ.", "ნაშრომის გახსნა", "სერვერთან კავშირი ვერ მოხერხდა.", "უფასო", "ფაილების მასიური ატვირთვა", "შეავსე ყველა ველი. პაროლი მინიმუმ 8 სიმბოლოა.", "შეამოწმე შეყვანილი მონაცემები.", "შედეგები გამოქვეყნებულია", "შედეგები დამალულია", "შემდეგი", "შენახვა", "ჩემი ნაშრომი", "ძებნა (სახელი, კოდი, ელფოსტა)", "წვდომა აკრძალულია.", "წინა"];
const EN = ["Case", "Participants", "Rules and format", "The olympiad is held on site, on paper. Here is what every participant should know in advance.", "Terms and refunds", "This is a working draft. Fill it in with your real terms and have a lawyer review it before publishing.", "Olympiad video", "Paper and result", "Video on the home page", "Holmes Olympiad", "Rules", "Contact", "Register", "Log in", "My page", "Log out", "You see, but do you observe?", "The Holmes Olympiad is a contest of observation, logic and deduction for school students.", "Register", "Move the lens and find the trace", "Case material", "Exhibit A", "No video yet. Paste a YouTube link on the admin page.", "The road to the olympiad", "Fill in the registration form and pay the fee.", "Get your personal code and come to the olympiad.", "Write your paper on paper, marked with your code.", "Once results are published, view your paper on your page.", "Frequently asked questions", "Open your case", "After registering you get a personal code and an account where you can see your result.", "First name", "Last name", "Age", "grade", "Choose", "Email (parent’s or student’s)", "Password", "Continue to payment", "Payment", "grade. Fee:", "Demo mode: the button simulates payment. In the real version a bank payment page will open here.", "Pay", "Back", "Case opened", "Your personal code is:", "Be sure to write it on your paper. The code will also be emailed to you.", "Return to your case", "Log in to see your paper, score and comments as soon as results are published.", "Email", "Demo: nino@test.ge / 1234 (with a result) or admin@holmes.ge / admin", "grade · Payment:", "Results have not been published yet. Your paper and score will appear here once they are.", "Graded", "The scanned PDF will appear here", "Score:", "Get in touch", "Place:", "Received", "You will get a reply by email.", "Message", "Send", "Demo: the message is not actually sent anywhere.", "Registration and code", "After payment, each participant receives a personal code (for example HO-0147). The code must be written on the paper, and the paper is identified by it.", "Olympiad day", "Participants come to the assigned place and write their paper on sheets. Arrival time, duration and what to bring: to be announced.", "Age groups", "To be announced.", "Grading", "The jury checks the papers and gives each one a score and a comment.", "Results", "The paper is scanned. After publication, the student sees the scan, score and comment on their page.", "The fee is paid by bank card at registration. Registration is confirmed only after the payment succeeds.", "Refunds", "[Fill in: when and within what period money is refunded]", "Personal data", "First name, last name, age, grade and contact details are used only to organize the olympiad. A paper is visible only to its owner, from their account.", "Observation ", "Deduction ", "Logic ", "Which grades is it for?", "For students in grades 1–12. Age groups will be shared after registration.", "How is the olympiad held?", "On paper, on site. After payment you receive a personal code that must be written on your paper.", "Where do I see my result?", "After publication, log in to your page to see your scanned paper, score and comment.", "Date", "Place", "Fee", "Registration closes", "Fill in all fields. The password must be at least 4 characters.", "Registration with this email already exists. Use “Log in”.", "Details", "Personal code", "Email or password is incorrect.", "Confirmed", "Pending", "The link is valid; the video is shown on the home page.", "I could not recognize this link. Use the full YouTube link.", "After you paste a link, the video will appear on the home page.", "Hide results", "Publish results", "Code", "Student", "Scan", "Score", "Paid", "Uploaded", "Upload (demo)", "Fill in all fields.", "To be announced", "Export CSV", "This file type is not accepted. Upload a PDF or JPG/PNG images.", "Upload", "Link saved.", "Continue payment", "Please log in.", "Not matched", "Loading...", "Comment", "Matched", "Something went wrong. Please try again.", "Be sure to write it on your paper. You can also see the code on your page.", "Open paper", "Could not reach the server.", "Free", "Bulk upload files", "Fill in all fields. The password must be at least 8 characters.", "Please check the entered data.", "Results are published", "Results are hidden", "Next", "Save", "My paper", "Search (name, code, email)", "Access denied.", "Previous"];
const DICT = Object.fromEntries(KA.map((k, i) => [k, EN[i]]));
let LANG = "ka";
const t = (k) => (LANG === "en" && DICT[k]) || k;

const ERR = {
  email_taken: "ამ ელფოსტით რეგისტრაცია უკვე არსებობს. გამოიყენე „შესვლა“.",
  invalid_credentials: "ელფოსტა ან პაროლი არასწორია.",
  validation_error: "შეამოწმე შეყვანილი მონაცემები.",
  network: "სერვერთან კავშირი ვერ მოხერხდა.",
  unsupported_file: "ამ ფორმატის ფაილი არ მიიღება. ატვირთე PDF ან JPG/PNG სურათები.",
  forbidden: "წვდომა აკრძალულია.",
  unauthorized: "გაიარე ავტორიზაცია.",
  token_expired: "გაიარე ავტორიზაცია.",
};
const errText = (e) => t(ERR[e?.code] || "მოხდა შეცდომა. სცადე თავიდან.");

// Real gateways redirect to checkout_url; the dev "mock" provider is completed through the API.
async function payNow(payment) {
  try { return await api(`/payments/mock/${payment.reference}/complete`, { method: "POST" }); }
  catch (e) {
    if (e.status === 404 && payment.checkout_url) { window.location.href = payment.checkout_url; return null; }
    throw e;
  }
}
const ytId = (u) => ((u || "").match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/) || [])[1] || null;

const CSS = `
.ho{overflow-x:clip;--ink:#0f1115;--chalk:#eceeeb;--ox:#7d1a2a;--br:#b08d3c;--sl:#666c75;--ln:#c9ccc8;font-family:"Noto Sans Georgian",system-ui,sans-serif;background:var(--chalk);color:var(--ink);min-height:100vh;line-height:1.75;font-size:17px;-webkit-font-smoothing:antialiased}
.ho *{box-sizing:border-box}
.ho h1,.ho h2,.ho h3,.ho .sf{font-family:"Noto Serif Georgian",Georgia,serif;font-weight:500;margin:0;line-height:1.1;letter-spacing:-.02em}
.ho h2{font-size:clamp(28px,4vw,40px);margin-bottom:22px}
.w{max-width:1120px;margin:0 auto;padding:0 28px}
.hd{background:var(--chalk);border-bottom:1px solid var(--ln);position:relative;z-index:5}
.hd .w{display:flex;justify-content:space-between;align-items:center;padding-top:18px;padding-bottom:18px;gap:12px;flex-wrap:wrap}
.logo{display:flex;align-items:center;gap:10px;background:none;border:0;color:var(--ink);font:500 19px "Noto Serif Georgian",serif;letter-spacing:-.01em;cursor:pointer}
.nav{display:flex;gap:26px;align-items:center;flex-wrap:wrap}
.nav .ln{border:0;padding:4px 0;position:relative;color:var(--ink);border-radius:0}
.nav .ln::after{content:"";position:absolute;left:0;right:0;bottom:0;height:1px;background:currentColor;transform:scaleX(0);transform-origin:left;transition:transform .3s}
.nav .ln:hover::after{transform:scaleX(1)}.nav .ln:hover{background:none}
.btn{background:var(--ox);color:#fff;border:0;padding:15px 34px;border-radius:99px;font:500 16px "Noto Sans Georgian",sans-serif;cursor:pointer;transition:transform .2s,box-shadow .2s,background .2s}
.btn:hover{background:#951f32;transform:translateY(-2px);box-shadow:0 12px 24px -10px rgba(125,26,42,.6)}
.ln{background:none;border:1px solid currentColor;color:inherit;padding:8px 18px;border-radius:99px;font:inherit;font-size:15px;cursor:pointer;transition:background .2s}
.ln:hover{background:rgba(125,26,42,.08)}
.ho :focus-visible{outline:2px solid var(--ox);outline-offset:3px}
.hero{position:relative;background:var(--chalk);overflow:hidden;cursor:none;touch-action:pan-y;min-height:calc(100vh - 70px);display:flex;flex-direction:column;justify-content:space-between}
.hero>.w{width:100%}
.hero .c1{position:absolute;right:-10vw;top:-12vh;width:min(64vw,760px);aspect-ratio:1;border:1px solid #a3a9a6;border-radius:50%;pointer-events:none;will-change:transform}
.hero .c2{position:absolute;top:30%;right:27vw;width:60px;height:60px;border-radius:50%;background:var(--ox);pointer-events:none;will-change:transform}
.hero-in{position:relative;padding:12vh 0 5vh;max-width:860px}
.hero h1{font-size:clamp(40px,9.5vw,128px);letter-spacing:-.035em;margin-bottom:30px}
.hero p{font-size:20px;font-weight:300;max-width:480px;margin:0 0 34px;color:#2b2f36}
.hero .row{display:flex;gap:22px;align-items:center;flex-wrap:wrap}
.hint{font-size:14px;color:var(--sl)}
.ledger{position:relative;display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));border-top:1px solid var(--ink);margin-bottom:34px}
.ledger div{padding:16px 16px 0 0}
.ledger small{display:block;color:var(--sl);font-size:14px}
.ledger b{font:500 24px "Noto Serif Georgian",serif;letter-spacing:-.01em}
.lw{--ls:244px;position:absolute;left:0;top:0;width:var(--ls);height:var(--ls);pointer-events:none;will-change:transform;transition:opacity .25s ease;z-index:2}
.clip{position:absolute;inset:0;border-radius:50%;overflow:hidden;transform:translateZ(0)}
.reveal{position:absolute;left:0;top:0;width:100vw;height:100vh;pointer-events:none;will-change:transform;background:repeating-radial-gradient(ellipse at 70% 60%,transparent 0 8px,rgba(176,141,60,.55) 8px 9.5px),var(--ink);color:var(--br);font:500 52px/1.05 "Noto Serif Georgian",serif;padding:14px;overflow:hidden;word-break:break-all}
.lens{position:absolute;inset:0;border-radius:50%;border:3px solid var(--br);pointer-events:none;box-shadow:0 24px 60px -10px rgba(0,0,0,.4),inset 0 0 40px rgba(255,255,255,.1)}
.lens::after{content:"";position:absolute;top:50%;left:50%;width:100px;height:10px;background:var(--br);border-radius:5px;transform-origin:0 50%;transform:rotate(45deg) translateX(122px)}
.sec{padding:100px 0;border-top:1px solid var(--ln)}
.sec .w{display:grid;grid-template-columns:minmax(150px,1fr) 3fr;column-gap:48px}
.sec .w>*{grid-column:2}
.sec .w>h2{grid-column:1;grid-row:1;font-size:20px;border-top:2px solid var(--ink);padding-top:12px;margin:0;align-self:start;position:sticky;top:20px}
.dark{background:var(--ink);color:var(--chalk);border:0}.dark .w>h2{border-color:var(--br)}
.frame{display:flex;flex-direction:column;gap:12px}
.tag{order:2;color:var(--sl);font-size:14px}
.vid{position:relative;padding-top:56.25%;background:#0b0c10;border-radius:6px;overflow:hidden;box-shadow:0 40px 80px -40px rgba(15,17,21,.6)}
.vid iframe,.vid div{position:absolute;inset:0;width:100%;height:100%;border:0;display:grid;place-items:center;color:var(--chalk);text-align:center;padding:24px}
.steps{list-style:none;margin:0;padding:0;counter-reset:s}
.steps li{counter-increment:s;display:grid;grid-template-columns:84px 1fr;align-items:baseline;padding:24px 0;border-top:1px solid rgba(236,238,235,.2);font-size:20px;font-weight:300}
.steps li::before{content:counter(s);font:400 52px "Noto Serif Georgian",serif;color:var(--br);line-height:1}
details{border-top:1px solid var(--ln);padding:22px 0}details:last-of-type{border-bottom:1px solid var(--ln)}
summary{cursor:pointer;font:500 22px "Noto Serif Georgian",serif;list-style:none;display:flex;justify-content:space-between;gap:16px;letter-spacing:-.01em}
summary::after{content:"+";color:var(--ox);font-size:30px;line-height:1;font-weight:300;transition:transform .3s}
details[open] summary::after{transform:rotate(45deg)}
details p{margin:12px 0 0;color:#3b4048;font-weight:300;max-width:560px}
.split{display:grid;grid-template-columns:5fr 6fr;min-height:calc(100vh - 140px)}
.side{background:var(--ox);color:var(--chalk);padding:72px 48px;position:relative;overflow:hidden}
.side::after{content:"";position:absolute;right:-120px;bottom:-120px;width:380px;height:380px;border:1px solid rgba(236,238,235,.45);border-radius:50%}
.side h1{font-size:clamp(36px,5vw,60px);margin-bottom:20px}.side p{font-weight:300;max-width:340px}
.prog{list-style:none;padding:0;margin:34px 0 0}.prog li{padding:6px 0;opacity:.5;transition:opacity .4s}.prog li.on{opacity:1}
.prog li::before{content:"●  "}
.formside{padding:72px 56px;max-width:600px}
.in{width:100%;padding:10px 0;border:0;border-bottom:1.5px solid var(--ink);background:transparent;font:inherit;border-radius:0;transition:border-color .2s,box-shadow .2s}
.in:focus{outline:0;border-color:var(--ox);box-shadow:0 1.5px 0 var(--ox)}
.f{display:block;margin-bottom:22px}.f span{display:block;font-size:14px;color:var(--sl)}
.two{display:grid;grid-template-columns:1fr 1fr;gap:22px}
.err{color:var(--ox);font-weight:600}.note{color:var(--sl);font-size:14px}
.folder{background:#f9f9f6;border:1px solid var(--ln);padding:36px;margin:20px 0 0;max-width:700px;box-shadow:0 30px 60px -40px rgba(15,17,21,.35)}
.folder::before{content:attr(data-tab);display:block;color:var(--sl);font-size:14px;margin-bottom:14px}
.stamp{display:inline-block;border:2px solid var(--ox);color:var(--ox);padding:2px 16px;border-radius:4px;font:500 18px "Noto Serif Georgian",serif}
.scan{height:280px;background:#fff;border:1px dashed var(--ln);display:grid;place-items:center;color:var(--sl);margin:16px 0}
.tbl{width:100%;border-collapse:collapse;min-width:680px}
.tbl th{text-align:left;padding:10px 8px;border-bottom:1px solid var(--ink);color:var(--sl);font-weight:400;font-size:14px}
.tbl td{padding:12px 8px;border-bottom:1px solid var(--ln)}
.pill{padding:2px 12px;border-radius:99px;font-size:13px;background:#d4e4d0}.pill.no{background:#ecdcae}
.fl{background:none;border:0;color:inherit;font:inherit;cursor:pointer;text-decoration:underline;margin-right:22px;padding:0}
.ft{background:var(--ink);color:var(--chalk);padding:34px 0;font-size:15px}
@keyframes up{from{opacity:0;transform:translateY(36px)}to{opacity:1;transform:none}}
.hero-in>*{animation:up 1s cubic-bezier(.2,.7,.2,1) both}
.hero-in>:nth-child(2){animation-delay:.18s}.hero-in>:nth-child(3){animation-delay:.36s}
@keyframes pg{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
.pg{animation:pg .5s ease both}
.rv{opacity:0;transform:translateY(26px);transition:opacity .8s ease,transform .8s cubic-bezier(.2,.7,.2,1);transition-delay:var(--d,0s)}
.rv.in{opacity:1;transform:none}
@keyframes slam{0%{opacity:0;transform:scale(2.4) rotate(-14deg)}60%{opacity:1;transform:scale(.94) rotate(-5deg)}100%{opacity:1;transform:scale(1) rotate(-5deg)}}
.stamp{animation:slam .6s .25s cubic-bezier(.3,.7,.3,1) both}
.lang{display:flex;border:1px solid var(--ink);border-radius:99px;overflow:hidden}.lang button{background:none;border:0;padding:4px 13px;font:inherit;font-size:14px;cursor:pointer;color:var(--ink);transition:background .2s,color .2s}.lang button.on{background:var(--ink);color:var(--chalk)}
@media(prefers-reduced-motion:reduce){.ho *{animation:none!important;transition:none!important}.rv{opacity:1;transform:none}}
.ft{overflow-wrap:anywhere}
.fl{display:inline-block;margin-bottom:6px}
@media(min-width:1500px){.w{max-width:1280px}.ho{font-size:18px}}
@media(max-width:1024px){.hero .c2{right:20vw}.sec{padding:80px 0}.sec .w{column-gap:32px}}
@media(max-width:860px){.split{grid-template-columns:1fr;min-height:0}.side,.formside{padding:48px 24px;max-width:none}.side::after{width:240px;height:240px;right:-80px;bottom:-80px}.formside .btn{width:100%}}
@media(max-width:760px){
.ho{font-size:16px}.w{padding:0 20px}
.hd .w{padding-top:12px;padding-bottom:12px}.logo{font-size:17px}
.nav{gap:14px;width:100%;justify-content:space-between}
.hero{min-height:auto;cursor:auto}
.hero .c1{width:90vw;right:-35vw;top:-6vh}
.hero .c2{top:22%;right:10vw;width:36px;height:36px}
.hero-in{padding:56px 0 36px}.hero p{font-size:18px}.hero .row .btn{width:100%}
.ledger{grid-template-columns:1fr 1fr;margin-bottom:24px}.ledger b{font-size:20px}
.reveal{font-size:34px}
.lw{--ls:166px}.lens::after{width:70px;transform:rotate(45deg) translateX(83px)}
.sec{padding:60px 0}.sec .w{display:block}.sec .w>h2{position:static;margin-bottom:24px}
.steps li{grid-template-columns:52px 1fr;font-size:18px}.steps li::before{font-size:40px}
summary{font-size:19px}
.folder{padding:22px}.stamp{font-size:16px}.scan{height:200px}
.lang button{padding:6px 14px}
}
@media(max-width:420px){.two{grid-template-columns:1fr}.nav{gap:10px}.nav .ln{font-size:14px}}
@media(hover:none){.hero{cursor:auto}}
::selection{background:var(--ox);color:#fff}
.ho h1,.ho h2{text-wrap:balance}.ho p{text-wrap:pretty}
.hd{position:sticky;top:0;background:rgba(236,238,235,.82);-webkit-backdrop-filter:saturate(1.4) blur(14px);backdrop-filter:saturate(1.4) blur(14px)}
.sec .w>h2{top:96px}
.bar{position:fixed;top:0;left:0;right:0;height:3px;background:var(--ox);transform-origin:left;transform:scaleX(0);z-index:50;pointer-events:none}
.marq{background:var(--ink);color:var(--chalk);overflow:hidden;white-space:nowrap;padding:24px 0;border-top:1px solid var(--ink)}
.mt{display:inline-flex;animation:mq 70s linear infinite}
.mt span{display:inline-flex;align-items:center;gap:30px;padding-right:30px;font:400 clamp(28px,5vw,58px)/1 "Noto Serif Georgian",serif;letter-spacing:-.02em}
.mt i{width:12px;height:12px;border-radius:50%;background:var(--ox);display:block;flex:none}
@keyframes mq{to{transform:translateX(-50%)}}
.dark{position:relative;overflow:clip}
.dark::after{content:"";position:absolute;right:-8vw;top:-12vw;width:46vw;max-width:560px;aspect-ratio:1;border:1px solid rgba(176,141,60,.35);border-radius:50%;pointer-events:none}
.dark .w{position:relative}
.bigmark{font:500 clamp(32px,8vw,120px)/1 "Noto Serif Georgian",serif;letter-spacing:-.04em;color:rgba(236,238,235,.1);margin-top:44px;white-space:nowrap;overflow:hidden;user-select:none}
.f:focus-within span{color:var(--ox)}
summary{transition:color .2s}summary:hover{color:var(--ox)}
.tbl tbody tr:hover td{background:rgba(125,26,42,.05)}
.btn:active{transform:scale(.98)}
.hero.off .lw{opacity:0}
.hero .row{position:relative;z-index:3}
.hero button,.hero a{cursor:pointer}
.burger{display:none;flex-direction:column;gap:5px;justify-content:center;align-items:center;width:44px;height:44px;margin-right:-8px;background:none;border:0;cursor:pointer}
.burger i{display:block;width:22px;height:2px;background:var(--ink);transition:transform .3s,opacity .2s}
.burger.on i:nth-child(1){transform:translateY(7px) rotate(45deg)}.burger.on i:nth-child(2){opacity:0}.burger.on i:nth-child(3){transform:translateY(-7px) rotate(-45deg)}
@keyframes drop{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:none}}
@media(max-width:820px){
.burger{display:flex}
.nav{display:none;position:absolute;left:0;right:0;top:100%;width:auto;flex-direction:column;align-items:stretch;gap:0;padding:6px 20px 22px;background:var(--chalk);border-bottom:1px solid var(--ln);box-shadow:0 30px 40px -30px rgba(15,17,21,.4)}
.nav.open{display:flex;animation:drop .25s ease both}
.nav .ln{padding:15px 0;border-bottom:1px solid var(--ln);text-align:left;font-size:17px}
.nav .ln::after{display:none}
.nav .lang{align-self:flex-start;margin-top:18px}
}
`;

export default function App() {
  const [page, setPage] = useState("home");
  const [lang, setLang] = useState("ka");
  const [menu, setMenu] = useState(false);
  LANG = lang;
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  const bar = useRef(null);
  useEffect(() => {
    let raf = 0;
    const upd = () => {
      raf = 0;
      const h = document.documentElement, m = h.scrollHeight - h.clientHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${m > 0 ? h.scrollTop / m : 0})`;
    };
    const f = () => { if (!raf) raf = requestAnimationFrame(upd); };
    upd();
    window.addEventListener("scroll", f, { passive: true });
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", f); };
  }, [page]);
  const [session, setSession] = useState(null);
  const [site, setSite] = useState({ video_url: null, results_published: false, registration_fee: null });
  const user = session?.user || null;
  const fee = site.registration_fee;
  if (fee) CONFIG.fee = fee.amount_minor > 0 ? `${(fee.amount_minor / 100).toFixed(2)} ${fee.currency === "GEL" ? "₾" : fee.currency}` : t("უფასო");
  const go = (p) => { setPage(p); setMenu(false); window.scrollTo?.(0, 0); };
  const refreshSite = () => api("/settings/public", { auth: false }).then(setSite).catch(() => {});
  const onAuth = (d) => setSession({ user: d.user, participant: d.participant });
  const logout = () => { tokens.clear(); setSession(null); go("home"); };
  useEffect(() => {
    refreshSite();
    if (tokens.get().access_token) api("/auth/me").then(setSession).catch(() => {});
    const out = () => { setSession(null); go("login"); };
    window.addEventListener("ho-logout", out);
    return () => window.removeEventListener("ho-logout", out);
  }, []);
  useEffect(() => {
    const els = [...document.querySelectorAll(".ho .sec h2,.ho .frame,.ho .ledger>div,.ho .steps li,.ho details,.ho .folder,.ho .doc>*")];
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12 });
    els.forEach((el) => { el.classList.add("rv"); el.style.setProperty("--d", Math.min([...el.parentNode.children].indexOf(el), 5) * 0.1 + "s"); io.observe(el); });
    return () => io.disconnect();
  }, [page]);

  return (
    <div className="ho">
      <style>{CSS}</style>
      <div className="bar" ref={bar} />
      <header className="hd"><div className="w">
        <button className="logo" onClick={() => go("home")}>
          <svg width="30" height="30" viewBox="0 0 30 30" fill="none" stroke="#c49a3a" strokeWidth="3"><circle cx="13" cy="13" r="9" /><path d="M20 20l8 8" strokeLinecap="round" /></svg>
          {t("ჰოლმსის ოლიმპიადა")}
        </button>
        <button className={"burger" + (menu ? " on" : "")} aria-label="Menu" aria-expanded={menu} onClick={() => setMenu(!menu)}><i /><i /><i /></button>
        <nav className={"nav" + (menu ? " open" : "")}>
          <button className="ln" onClick={() => go("rules")}>{t("წესები")}</button>
          <button className="ln" onClick={() => go("contact")}>{t("კონტაქტი")}</button>
          {!user && <button className="ln" onClick={() => go("register")}>{t("რეგისტრაცია")}</button>}
          {!user && <button className="ln" onClick={() => go("login")}>{t("შესვლა")}</button>}
          {user && <button className="ln" onClick={() => go(user.role === "admin" ? "admin" : "student")}>{t("ჩემი გვერდი")}</button>}
          {user && <button className="ln" onClick={logout}>{t("გასვლა")}</button>}
        <div className="lang">{["ka", "en"].map((l) => <button key={l} className={lang === l ? "on" : ""} onClick={() => setLang(l)} aria-label={l === "ka" ? "ქართული" : "English"}>{l.toUpperCase()}</button>)}</div>
        </nav>
      </div></header>

      <div className="pg" key={page}>{page === "home" && <Home video={site.video_url || ""} go={go} />}
      {page === "register" && <Register onAuth={onAuth} go={go} />}
      {page === "login" && <Login onAuth={onAuth} go={go} />}
      {page === "student" && user?.role === "student" && <Student />}
      {page === "admin" && user?.role === "admin" && <Admin site={site} refreshSite={refreshSite} />}
      {page === "rules" && <Doc title={t("წესები და ფორმატი")} intro={t("ოლიმპიადა ტარდება ადგილზე, ფურცლებზე. აი, რაც მონაწილეს წინასწარ უნდა იცოდეს.")} items={[
        [t("რეგისტრაცია და კოდი"), t("გადახდის შემდეგ მონაწილე იღებს პირად კოდს (მაგალითად HO-0147). კოდი ნაშრომზე უნდა მიეწეროს, ნაშრომი კოდით ამოიცნობა.")],
        [t("ოლიმპიადის დღე"), t("მონაწილე მოდის დანიშნულ ადგილას და ნაშრომს ფურცლებზე წერს. მისვლის დრო, ხანგრძლივობა და საჭირო ნივთები: დაზუსტდება.")],
        [t("ასაკობრივი ჯგუფები"), t("დაზუსტდება.")],
        [t("შეფასება"), t("ნაშრომებს ჟიური ამოწმებს და თითოეულს ქულასა და კომენტარს უწერს.")],
        [t("შედეგები"), t("ნაშრომი დასკანერდება. გამოქვეყნების შემდეგ მოსწავლე თავის გვერდზე ნახავს სკანს, ქულას და კომენტარს.")],
      ]} />}
      {page === "terms" && <Doc title={t("პირობები და თანხის დაბრუნება")} intro={t("ეს სამუშაო ვარიანტია. გამოქვეყნებამდე შეავსე შენი რეალური პირობებით და გადაამოწმე იურისტთან.")} items={[
        [t("გადახდა"), t("საფასური იხდება რეგისტრაციისას საბანკო ბარათით. რეგისტრაცია მტკიცდება მხოლოდ გადახდის წარმატებით დასრულების შემდეგ.")],
        [t("თანხის დაბრუნება"), t("[შეავსე: რა შემთხვევაში და რა ვადაში ბრუნდება თანხა]")],
        [t("პერსონალური მონაცემები"), t("სახელი, გვარი, ასაკი, კლასი და კონტაქტი გამოიყენება მხოლოდ ოლიმპიადის ორგანიზებისთვის. ნაშრომს მხოლოდ მისი მფლობელი ხედავს თავისი ანგარიშიდან.")],
        [t("კონტაქტი"), `${CONFIG.email} · ${CONFIG.phone}`],
      ]} />}
      {page === "contact" && <Contact />}
      </div>

      <footer className="ft"><div className="w">
        <button className="fl" onClick={() => go("rules")}>{t("წესები")}</button>
        <button className="fl" onClick={() => go("terms")}>{t("პირობები და თანხის დაბრუნება")}</button>
        <button className="fl" onClick={() => go("contact")}>{t("კონტაქტი")}</button>
        <div style={{ marginTop: 10, opacity: 0.7 }}>{CONFIG.email} · {CONFIG.phone}</div>
      <div className="bigmark" aria-hidden="true">{t("ჰოლმსის ოლიმპიადა")}</div></div></footer>
    </div>
  );
}

// Magnifier: follows the pointer (and stays under it while the page scrolls), drifts when idle.
// Moves only GPU transforms, never React state, so the page is not re-rendered on every mouse move.
function useLens(heroRef, lwRef, innerRef, c1Ref, c2Ref) {
  useEffect(() => {
    const hero = heroRef.current, lw = lwRef.current, inner = innerRef.current, c1 = c1Ref.current, c2 = c2Ref.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, idle = true, off = false, visible = true, pt = null, x = 0, y = 0, w = 0, h = 0, half = 122;
    const t0 = performance.now();
    const paint = () => {
      const ox = x - half, oy = y - half;
      lw.style.transform = `translate3d(${ox}px,${oy}px,0)`;
      inner.style.transform = `translate3d(${-ox}px,${-oy}px,0)`;
      c1.style.transform = `translate3d(${x * -0.025}px,${y * -0.025}px,0)`;
      c2.style.transform = `translate3d(${x * 0.04}px,${y * 0.04}px,0)`;
    };
    const rest = () => { x = w * 0.62; y = h * 0.5; paint(); };
    const drift = (now) => {
      const s = (now - t0) / 1000;
      x = w * (0.5 + 0.3 * Math.sin(s * 0.45)); y = h * (0.5 + 0.22 * Math.sin(s * 0.7 + 1));
      paint();
      raf = idle && visible ? requestAnimationFrame(drift) : 0;
    };
    const startDrift = () => { if (idle && visible && !reduce && !raf) raf = requestAnimationFrame(drift); };
    const follow = () => {
      raf = 0;
      if (!pt) return;
      const r = hero.getBoundingClientRect();
      x = pt.x - r.left; y = pt.y - r.top;
      const el = document.elementFromPoint(pt.x, pt.y);
      const o = !!(el && hero.contains(el) && el.closest("button, a, input, select"));
      if (o !== off) { off = o; hero.classList.toggle("off", o); }
      paint();
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(follow); };
    const onMove = (e) => {
      if (idle) { idle = false; cancelAnimationFrame(raf); raf = 0; }
      pt = { x: e.clientX, y: e.clientY };
      schedule();
    };
    const onScroll = () => { if (!idle && visible) schedule(); };
    const size = () => {
      w = hero.offsetWidth; h = hero.offsetHeight; half = lw.offsetWidth / 2;
      inner.style.width = w + "px"; inner.style.height = h + "px";
      if (idle && (reduce || !raf)) rest(); else if (!idle) schedule();
    };
    const ro = new ResizeObserver(size);
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; startDrift(); });
    ro.observe(hero); io.observe(hero);
    size(); startDrift();
    hero.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
      hero.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
}

function Home({ video, go }) {
  const ref = useRef(null), lw = useRef(null), inner = useRef(null), c1 = useRef(null), c2 = useRef(null);
  useLens(ref, lw, inner, c1, c2);
  const id = ytId(video);
  const words = Array.from({ length: 30 }, (_, i) => [t("დაკვირვება "), t("დედუქცია "), t("ლოგიკა ")][i % 3]).join("");
  const faqs = [
    [t("რომელი კლასებისთვისაა?"), t("1–12 კლასის მოსწავლეებისთვის. ასაკობრივ ჯგუფებს რეგისტრაციის შემდეგ გაგიზიარებთ.")],
    [t("როგორ ტარდება ოლიმპიადა?"), t("ფურცლებზე, ადგილზე. გადახდის შემდეგ მიიღებ პირად კოდს, რომელიც ნაშრომზე უნდა მიეწეროს.")],
    [t("სად ვნახავ შედეგს?"), t("გამოქვეყნების შემდეგ შედი შენს გვერდზე და იხილავ დასკანერებულ ნაშრომს, ქულასა და კომენტარს.")],
  ];
  return (
    <>
      <section className="hero" ref={ref}>
        <div className="c1" ref={c1} aria-hidden="true" />
        <div className="w"><div className="hero-in">
          <h1>{t("ხედავ, მაგრამ ამჩნევ?")}</h1>
          <p>{t("ჰოლმსის ოლიმპიადა დაკვირვების, ლოგიკისა და დედუქციის შეჯიბრია მოსწავლეებისთვის.")}</p>
          <div className="row">
            <button className="btn br" style={{ cursor: "pointer" }} onClick={() => go("register")}>{t("დარეგისტრირდი")}</button>
            <span className="hint">{t("გადაატარე ლინზა და მოძებნე კვალი")}</span>
          </div>
        </div></div>
        <div className="w" style={{ position: "relative" }}><div className="ledger">
          {[[t("თარიღი"), CONFIG.date], [t("ადგილი"), CONFIG.place], [t("საფასური"), CONFIG.fee], [t("რეგისტრაცია იხურება"), CONFIG.deadline]].map(([k, v]) => (
            <div key={k}><small>{k}</small><b>{t(v)}</b></div>
          ))}
        </div></div>
        <div className="c2" ref={c2} aria-hidden="true" />
        <div className="lw" ref={lw} aria-hidden="true"><div className="clip"><div className="reveal" ref={inner}>{words}</div></div><div className="lens" /></div>
      </section>
      <div className="marq" aria-hidden="true"><div className="mt">{[0, 1, 2, 3, 4, 5, 6, 7].flatMap((k) => [t("დაკვირვება "), t("დედუქცია "), t("ლოგიკა ")].map((w, i) => <span key={k + "-" + i}>{w}<i /></span>))}</div></div>

      <section className="sec"><div className="w">
        <h2>{t("საქმის მასალა")}</h2>
        <div className="frame"><span className="tag">{t("ექსპონატი A")}</span>
          <div className="vid">
            {id ? <iframe src={`https://www.youtube-nocookie.com/embed/${id}`} title={t("ოლიმპიადის ვიდეო")} allowFullScreen />
              : <div>{t("ვიდეო ჯერ არ არის დამატებული. ადმინის გვერდზე ჩასვი YouTube-ის ბმული.")}</div>}
          </div>
        </div>
      </div></section>


      <section className="sec dark"><div className="w">
        <h2>{t("გზა ოლიმპიადამდე")}</h2>
        <ol className="steps">
          <li>{t("შეავსე რეგისტრაციის ფორმა და გადაიხადე საფასური.")}</li>
          <li>{t("მიიღე პირადი კოდი და მოდი ოლიმპიადაზე.")}</li>
          <li>{t("დაწერე ნაშრომი ფურცელზე, კოდის მითითებით.")}</li>
          <li>{t("შედეგის გამოქვეყნების შემდეგ ნახე ნაშრომი შენს გვერდზე.")}</li>
        </ol>
      </div></section>

      <section className="sec"><div className="w">
        <h2>{t("ხშირად დასმული კითხვები")}</h2>
        {faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
      </div></section>
    </>
  );
}

function Register({ onAuth, go }) {
  const [f, setF] = useState({ first_name: "", last_name: "", age: "", grade: "", email: "", password: "" });
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [step, setStep] = useState("form");
  const [d, setD] = useState(null);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const order = ["form", "pay", "done"];
  const marks = [t("მონაცემები"), t("გადახდა"), t("პირადი კოდი")];
  const guard = async (fn) => { setBusy(true); setErr(""); try { await fn(); } catch (e) { setErr(errText(e)); } finally { setBusy(false); } };

  const next = () => {
    if (Object.values(f).some((v) => !v) || f.password.length < 8) return setErr(t("შეავსე ყველა ველი. პაროლი მინიმუმ 8 სიმბოლოა."));
    guard(async () => {
      const r = await api("/auth/register", { method: "POST", auth: false, body: { ...f, age: +f.age, grade: +f.grade } });
      tokens.set({ access_token: r.access_token, refresh_token: r.refresh_token });
      onAuth(r); setD(r); setStep(r.participant.code ? "done" : "pay");
    });
  };
  const pay = () => guard(async () => {
    const r = await payNow(d.payment);
    if (r) { setD({ ...d, participant: r.participant }); onAuth({ user: d.user, participant: r.participant }); setStep("done"); }
  });

  return (
    <div className="split">
      <div className="side">
        <h1>{t("გახსენი შენი საქმე")}</h1>
        <p>{t("რეგისტრაციის შემდეგ მიიღებ პირად კოდს და ანგარიშს, სადაც შედეგს ნახავ.")}</p>
        <ul className="prog">{marks.map((m, i) => <li key={m} className={order.indexOf(step) >= i ? "on" : ""}>{m}</li>)}</ul>
      </div>
      <div className="formside">
        {step === "form" && <>
          <h2>{t("რეგისტრაცია")}</h2>
          <label className="f"><span>{t("სახელი")}</span><input className="in" value={f.first_name} onChange={set("first_name")} /></label>
          <label className="f"><span>{t("გვარი")}</span><input className="in" value={f.last_name} onChange={set("last_name")} /></label>
          <div className="two">
            <label className="f"><span>{t("ასაკი")}</span><input className="in" type="number" min="5" max="19" value={f.age} onChange={set("age")} /></label>
            <label className="f"><span>{t("კლასი")}</span>
              <select className="in" value={f.grade} onChange={set("grade")}><option value="">{t("აირჩიე")}</option>{GRADES.map((g) => <option key={g} value={g}>{g} {t("კლასი")}</option>)}</select>
            </label>
          </div>
          <label className="f"><span>{t("ელფოსტა (მშობლის ან მოსწავლის)")}</span><input className="in" type="email" value={f.email} onChange={set("email")} /></label>
          <label className="f"><span>{t("პაროლი")}</span><input className="in" type="password" value={f.password} onChange={set("password")} /></label>
          {err && <p className="err">{err}</p>}
          <button className="btn" disabled={busy} onClick={next}>{t("გადასვლა გადახდაზე")}</button>
        </>}
        {step === "pay" && <>
          <h2>{t("გადახდა")}</h2>
          <p>{f.first_name} {f.last_name}, {f.grade} {t("კლასი. საფასური:")} <b>{CONFIG.fee}</b></p>
          {err && <p className="err">{err}</p>}
          <button className="btn" disabled={busy} onClick={pay}>{t("გადაიხადე")}</button>
        </>}
        {step === "done" && <>
          <h2>{t("საქმე გაიხსნა")}</h2>
          <p>{t("შენი პირადი კოდია:")}</p>
          <p className="sf" style={{ fontSize: 48, color: "var(--ox)" }}>{d.participant.code}</p>
          <p>{t("ნაშრომზე აუცილებლად მიაწერე. კოდს შენს გვერდზეც ნახავ.")}</p>
          <button className="btn" onClick={() => go("student")}>{t("ჩემი გვერდი")}</button>
        </>}
      </div>
    </div>
  );
}

function Login({ onAuth, go }) {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const submit = async () => {
    setBusy(true); setErr("");
    try {
      const r = await api("/auth/login", { method: "POST", auth: false, body: { email, password: pass } });
      tokens.set({ access_token: r.access_token, refresh_token: r.refresh_token });
      onAuth(r); go(r.user.role === "admin" ? "admin" : "student");
    } catch (e) { setErr(errText(e)); } finally { setBusy(false); }
  };
  return (
    <div className="split">
      <div className="side"><h1>{t("დაბრუნდი შენს საქმესთან")}</h1><p>{t("შედი და ნახე ნაშრომი, ქულა და კომენტარი, როგორც კი შედეგები გამოქვეყნდება.")}</p></div>
      <div className="formside">
        <h2>{t("შესვლა")}</h2>
        <label className="f"><span>{t("ელფოსტა")}</span><input className="in" type="email" value={email} onChange={(e) => setEmail(e.target.value)} /></label>
        <label className="f"><span>{t("პაროლი")}</span><input className="in" type="password" value={pass} onChange={(e) => setPass(e.target.value)} onKeyDown={(e) => e.key === "Enter" && submit()} /></label>
        {err && <p className="err">{err}</p>}
        <button className="btn" disabled={busy} onClick={submit}>{t("შესვლა")}</button>
      </div>
    </div>
  );
}

function Student() {
  const [me, setMe] = useState(null);
  const [res, setRes] = useState(null);
  const [pdf, setPdf] = useState(null);
  const [err, setErr] = useState("");
  const load = async () => {
    try {
      setMe(await api("/auth/me"));
      const r = await api("/me/result");
      setRes(r);
      if (r.available && r.has_file) setPdf(URL.createObjectURL(await api("/me/result/file", { blob: true })));
    } catch (e) { setErr(errText(e)); }
  };
  useEffect(() => { load(); }, []);
  useEffect(() => () => pdf && URL.revokeObjectURL(pdf), [pdf]);
  const resume = async () => {
    try { const c = await api("/payments/checkout", { method: "POST" }); await payNow(c.payment); await load(); }
    catch (e) { setErr(errText(e)); }
  };
  const p = me?.participant;
  if (!p) return <div className="w" style={{ padding: "60px 22px" }}>{err ? <p className="err">{err}</p> : t("იტვირთება...")}</div>;
  return (
    <div className="w" style={{ padding: "30px 22px 72px" }}>
      <div className="folder" data-tab={`${t("საქმე")} ${p.code || "—"}`}>
        <h2 style={{ marginBottom: 6 }}>{p.first_name} {p.last_name}</h2>
        <p style={{ margin: 0 }}>{p.grade} {t("კლასი · გადახდა:")} <span className={p.is_paid ? "pill" : "pill no"}>{p.is_paid ? t("დადასტურებულია") : t("მოლოდინში")}</span></p>
        {!p.is_paid && <p><button className="btn" onClick={resume}>{t("გადახდის გაგრძელება")}</button></p>}
        {err && <p className="err">{err}</p>}
      </div>
      <div className="folder" data-tab={t("ნაშრომი და შედეგი")}>
        {!res?.available ? <p style={{ margin: 0 }}>{t("შედეგები ჯერ არ გამოქვეყნებულა. გამოქვეყნებისას ნაშრომი და ქულა აქ გამოჩნდება.")}</p> : <>
          <span className="stamp">{t("შეფასებულია")}</span>
          {pdf && <iframe title={t("ჩემი ნაშრომი")} src={pdf} style={{ width: "100%", height: 480, border: "1px solid var(--ln)", margin: "16px 0 6px" }} />}
          {pdf && <p style={{ margin: "0 0 12px" }}><a href={pdf} target="_blank" rel="noreferrer">{t("ნაშრომის გახსნა")}</a></p>}
          {res.score != null && <p className="sf" style={{ fontSize: 30 }}>{t("ქულა:")} {res.score}</p>}
          <p style={{ margin: 0 }}>{res.comment}</p>
        </>}
      </div>
    </div>
  );
}

function Admin({ site, refreshSite }) {
  const [rows, setRows] = useState([]);
  const [meta, setMeta] = useState({ pages: 1, total: 0 });
  const [q, setQ] = useState("");
  const [pg, setPg] = useState(1);
  const [video, setVideo] = useState(site.video_url || "");
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const load = async () => {
    try { const d = await api(`/admin/participants?per_page=25&page=${pg}&q=${encodeURIComponent(q)}`); setRows(d.items); setMeta(d); }
    catch (e) { setErr(errText(e)); }
  };
  useEffect(() => { const h = setTimeout(load, 250); return () => clearTimeout(h); }, [q, pg]);
  const run = async (fn, ok) => {
    setErr(""); setMsg("");
    try { await fn(); if (ok) setMsg(ok); await load(); } catch (e) { setErr(errText(e)); }
  };
  const form = (files) => { const fd = new FormData(); [...files].forEach((f) => fd.append("files", f)); return fd; };
  const grade = (p, patch) => run(() => api(`/admin/participants/${p.id}/grade`, { method: "PUT", body: patch }));
  const upload = (p, files) => run(() => api(`/admin/participants/${p.id}/submission`, { method: "POST", form: form(files) }));
  const bulk = (files) => run(async () => {
    const r = await api("/admin/submissions/bulk", { method: "POST", form: form(files) });
    setMsg(`${t("მიბმულია")}: ${r.matched.length} · ${t("ვერ მოიძებნა")}: ${r.unmatched.length}`);
  });
  const publish = () => run(async () => { await api("/admin/settings", { method: "PUT", body: { results_published: !site.results_published } }); await refreshSite(); });
  const saveVideo = () => run(async () => { await api("/admin/settings", { method: "PUT", body: { video_url: video.trim() || null } }); await refreshSite(); }, t("ბმული შენახულია."));
  const exportCsv = () => run(async () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(await api("/admin/participants/export", { blob: true }));
    a.download = "participants.csv"; a.click(); URL.revokeObjectURL(a.href);
  });
  const file = { display: "none" };
  return (
    <div className="w" style={{ padding: "30px 22px 72px" }}>
      {err && <p className="err">{err}</p>}
      {msg && <p className="note">{msg}</p>}
      <div className="folder" data-tab={t("ვიდეო მთავარ გვერდზე")} style={{ maxWidth: "none" }}>
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap", alignItems: "flex-end" }}>
          <input className="in" style={{ flex: "1 1 280px" }} placeholder="https://www.youtube.com/watch?v=..." value={video} onChange={(e) => setVideo(e.target.value)} />
          <button className="btn" onClick={saveVideo}>{t("შენახვა")}</button>
        </div>
      </div>
      <div className="folder" data-tab={`${t("მონაწილეები")} (${meta.total})`} style={{ maxWidth: "none", overflowX: "auto" }}>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center", marginBottom: 18 }}>
          <input className="in" style={{ flex: "1 1 240px" }} placeholder={t("ძებნა (სახელი, კოდი, ელფოსტა)")} value={q} onChange={(e) => { setQ(e.target.value); setPg(1); }} />
          <button className="btn" onClick={publish}>{site.results_published ? t("შედეგების დამალვა") : t("შედეგების გამოქვეყნება")}</button>
          <label className="ln" style={{ cursor: "pointer" }}>{t("ფაილების მასიური ატვირთვა")}<input style={file} type="file" multiple accept="application/pdf,image/*" onChange={(e) => bulk(e.target.files)} /></label>
          <button className="ln" onClick={exportCsv}>{t("CSV ექსპორტი")}</button>
        </div>
        <p className="note" style={{ marginTop: 0 }}>{site.results_published ? t("შედეგები გამოქვეყნებულია") : t("შედეგები დამალულია")}</p>
        <table className="tbl" style={{ minWidth: 860 }}>
          <thead><tr>{["კოდი", "მოსწავლე", "კლასი", "გადახდა", "სკანი", "ქულა", "კომენტარი"].map((h) => <th key={h}>{t(h)}</th>)}</tr></thead>
          <tbody>{rows.map((p) => (
            <tr key={p.id}>
              <td>{p.code || "—"}</td>
              <td>{p.first_name} {p.last_name}<br /><small className="note">{p.email}</small></td>
              <td>{p.grade}</td>
              <td><span className={p.is_paid ? "pill" : "pill no"}>{p.is_paid ? t("გადახდილია") : t("მოლოდინში")}</span></td>
              <td><label className="ln" style={{ cursor: "pointer", padding: "4px 12px" }}>{p.has_scan ? t("ატვირთულია") : t("ატვირთვა")}<input style={file} type="file" multiple accept="application/pdf,image/*" onChange={(e) => upload(p, e.target.files)} /></label></td>
              <td><input className="in" style={{ width: 80 }} type="number" key={`s${p.id}-${p.score}`} defaultValue={p.score ?? ""}
                onBlur={(e) => { const v = e.target.value === "" ? null : +e.target.value; if (v !== (p.score ?? null)) grade(p, { score: v }); }} /></td>
              <td><input className="in" key={`c${p.id}-${p.comment}`} defaultValue={p.comment ?? ""}
                onBlur={(e) => e.target.value !== (p.comment ?? "") && grade(p, { comment: e.target.value || null })} /></td>
            </tr>))}</tbody>
        </table>
        <div style={{ display: "flex", gap: 12, alignItems: "center", marginTop: 18 }}>
          <button className="ln" disabled={pg <= 1} onClick={() => setPg(pg - 1)}>{t("წინა")}</button>
          <span>{pg} / {meta.pages || 1}</span>
          <button className="ln" disabled={pg >= (meta.pages || 1)} onClick={() => setPg(pg + 1)}>{t("შემდეგი")}</button>
        </div>
      </div>
    </div>
  );
}

function Doc({ title, intro, items }) {
  return (
    <div className="doc" style={{ maxWidth: 760, margin: "0 auto", padding: "60px 22px 80px" }}>
      <h1 style={{ fontSize: "clamp(36px,6vw,60px)", fontWeight: 500, marginBottom: 18 }}>{title}</h1>
      <p style={{ fontSize: 19, marginBottom: 36 }}>{intro}</p>
      {items.map(([h, t]) => (
        <div key={h} style={{ borderTop: "3px solid var(--ink)", padding: "16px 0 28px" }}>
          <h3 style={{ fontSize: 24, marginBottom: 8 }}>{h}</h3>
          <p style={{ margin: 0 }}>{t}</p>
        </div>
      ))}
    </div>
  );
}

function Contact() {
  const [f, setF] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState("");
  const set = (k) => (ev) => setF({ ...f, [k]: ev.target.value });
  const send = async () => {
    if (!f.name || !f.email || !f.message) return setErr(t("შეავსე ყველა ველი."));
    try { await api("/contact", { method: "POST", auth: false, body: f }); setSent(true); } catch (e) { setErr(errText(e)); }
  };
  return (
    <div className="split">
      <div className="side">
        <h1>{t("დაგვიკავშირდი")}</h1>
        <p>{CONFIG.email}<br />{CONFIG.phone}</p>
        <p>{t("ადგილი:")} {t(CONFIG.place)}</p>
      </div>
      <div className="formside">
        {sent ? <><h2>{t("მივიღეთ")}</h2><p>{t("პასუხს ელფოსტაზე მიიღებ.")}</p></> : <>
          <h2>{t("შეტყობინება")}</h2>
          <label className="f"><span>{t("სახელი")}</span><input className="in" value={f.name} onChange={set("name")} /></label>
          <label className="f"><span>{t("ელფოსტა")}</span><input className="in" type="email" value={f.email} onChange={set("email")} /></label>
          <label className="f"><span>{t("შეტყობინება")}</span><textarea className="in" rows={5} value={f.message} onChange={set("message")} /></label>
          {err && <p className="err">{err}</p>}
          <button className="btn" onClick={send}>{t("გაგზავნა")}</button>
        </>}
      </div>
    </div>
  );
}
