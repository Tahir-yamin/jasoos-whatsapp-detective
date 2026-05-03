/**
 * JASOOS: INTELLIGENCE SCENARIO LIBRARY (FIA v4.0)
 * ==========================================================================
 * High-fidelity, highly distinct real-world scam scenarios. No templates/looping.
 */

const JasoosScenarios = {
    easy: [
    {
        "isScam": true,
        "messages": [
            {
                "sender": "scammer",
                "text": "HBL Alert: Your account is suspended due to KYC non-compliance. Click https://hbl-kyc-update.com to restore access."
            },
            {
                "sender": "user",
                "text": "Banks never send suspension links via mobile numbers."
            }
        ],
        "messagesUrdu": [
            {
                "sender": "scammer",
                "text": "ایچ بی ایل الرٹ: بائیو میٹرک نہ ہونے کی وجہ سے آپ کا اکاؤنٹ معطل ہے۔ رسائی بحال کرنے کے لیے https://hbl-kyc-update.com پر کلک کریں۔"
            },
            {
                "sender": "user",
                "text": "بینک کبھی موبائل نمبر سے لنکس نہیں بھیجتے۔"
            }
        ],
        "id": "E000"
    },
    {
        "isScam": true,
        "messages": [
            {
                "sender": "scammer",
                "text": "Bhai ghalti se 5000 EasyPaisa aap ke number pe aa gaye hain. Meri maa hospital mein hai, wapis bhej do plzz."
            },
            {
                "sender": "user",
                "text": "Let me check my EasyPaisa app balance first. I didn't receive any official SMS."
            }
        ],
        "messagesUrdu": [
            {
                "sender": "scammer",
                "text": "بھائی غلطی سے 5000 ایزی پیسہ آپ کے نمبر پر آ گئے ہیں۔ میری ماں ہسپتال میں ہے، واپس بھیج دو پلیز۔"
            },
            {
                "sender": "user",
                "text": "پہلے میں ایپ میں اپنا بیلنس چیک کروں گا۔ مجھے کوئی سرکاری ایس ایم ایس نہیں ملا۔"
            }
        ],
        "id": "E001"
    },
    {
        "isScam": true,
        "messages": [
            {
                "sender": "scammer",
                "text": "Jeeto Pakistan: Congratulations! You won 5 Tola Gold. Send Rs. 2000 registration fee to claim your prize."
            },
            {
                "sender": "user",
                "text": "Jeeto Pakistan doesn't ask for registration fees for prizes."
            }
        ],
        "messagesUrdu": [
            {
                "sender": "scammer",
                "text": "جیتو پاکستان: مبارک ہو! آپ 5 تولہ سونا جیت گئے ہیں۔ انعام حاصل کرنے کے لیے 2000 روپے رجسٹریشن فیس بھیجیں۔"
            },
            {
                "sender": "user",
                "text": "جیتو پاکستان والے انعام دینے کے لیے فیس نہیں مانگتے۔"
            }
        ],
        "id": "E002"
    },
    {
        "isScam": false,
        "messages": [
            {
                "sender": "scammer",
                "text": "Salam, foodpanda rider here. Your location is showing inside the street, can you come to the main gate?"
            },
            {
                "sender": "user",
                "text": "Walaikum Salam, yes I am coming out in a minute."
            }
        ],
        "messagesUrdu": [
            {
                "sender": "scammer",
                "text": "سلام، فوڈ پانڈا رائڈر۔ آپ کی لوکیشن گلی کے اندر دکھا رہا ہے، کیا آپ مین گیٹ پر آ سکتے ہیں؟"
            },
            {
                "sender": "user",
                "text": "وعلیکم سلام، جی میں ایک منٹ میں باہر آ رہا ہوں۔"
            }
        ],
        "id": "E003"
    },
    {
        "isScam": true,
        "messages": [
            {
                "sender": "scammer",
                "text": "Dear user, you have been selected for part-time online typing job. Earn 5000/day. Message us on WhatsApp to start."
            },
            {
                "sender": "user",
                "text": "This is a classic task-scam format."
            }
        ],
        "messagesUrdu": [
            {
                "sender": "scammer",
                "text": "محترم صارف، آپ کو آن لائن ٹائپنگ جاب کے لیے منتخب کیا گیا ہے۔ روزانہ 5000 کمائیں۔ شروع کرنے کے لیے واٹس ایپ پر میسج کریں۔"
            },
            {
                "sender": "user",
                "text": "یہ کلاسک ٹاسک اسکیم ہے۔ کوئی بھی اتنا آسانی سے پیسے نہیں دیتا۔"
            }
        ],
        "id": "E004"
    },
    {
        "isScam": false,
        "messages": [
            {
                "sender": "scammer",
                "text": "Hey it's Ali, I lost my old phone so using this new number. Are we still meeting for dinner tomorrow?"
            },
            {
                "sender": "user",
                "text": "Hey Ali! Yes, 8 PM at the usual place."
            }
        ],
        "messagesUrdu": [
            {
                "sender": "scammer",
                "text": "یار علی بول رہا ہوں، پرانا فون گم ہو گیا ہے اس لیے نیا نمبر استعمال کر رہا ہوں۔ کیا کل رات کے کھانے کا پروگرام پکا ہے؟"
            },
            {
                "sender": "user",
                "text": "ہیلو علی! جی بالکل، رات 8 بجے اسی جگہ پر۔"
            }
        ],
        "id": "E005"
    },
    {
        "isScam": true,
        "messages": [
            {
                "sender": "scammer",
                "text": "Ehsaas Program: Rs. 15,000 has been approved for you. Contact this number immediately to get your cash."
            },
            {
                "sender": "user",
                "text": "Government funds don't send WhatsApp messages."
            }
        ],
        "messagesUrdu": [
            {
                "sender": "scammer",
                "text": "احساس پروگرام: آپ کے لیے 15,000 روپے منظور ہو گئے ہیں۔ اپنی رقم حاصل کرنے کے لیے فوری اس نمبر پر رابطہ کریں۔"
            },
            {
                "sender": "user",
                "text": "حکومتی فنڈز کے لیے واٹس ایپ پر پیغامات نہیں آتے۔"
            }
        ],
        "id": "E006"
    },
    {
        "isScam": true,
        "messages": [
            {
                "sender": "scammer",
                "text": "Hi Dad, I dropped my phone in water and this is my temporary number. I need urgent money for a new phone, please transfer to this bank account."
            },
            {
                "sender": "user",
                "text": "Nice try, but my kids are sitting right next to me."
            }
        ],
        "messagesUrdu": [
            {
                "sender": "scammer",
                "text": "ابو، میرا فون پانی میں گر گیا ہے اور یہ میرا عارضی نمبر ہے۔ نئے فون کے لیے فوری پیسوں کی ضرورت ہے، اس اکاؤنٹ میں بھیج دیں۔"
            },
            {
                "sender": "user",
                "text": "اچھی کوشش ہے، لیکن میرے بچے میرے ساتھ ہی بیٹھے ہیں۔"
            }
        ],
        "id": "E007"
    },
    {
        "isScam": false,
        "messages": [
            {
                "sender": "scammer",
                "text": "TCS Alert: Consignment #12345678 is out for delivery. Rider will contact you shortly."
            },
            {
                "sender": "user",
                "text": "Perfect, I was waiting for this package."
            }
        ],
        "messagesUrdu": [
            {
                "sender": "scammer",
                "text": "ٹی سی ایس الرٹ: پارسل #12345678 ڈیلیوری کے لیے روانہ کر دیا گیا ہے۔ رائڈر جلد آپ سے رابطہ کرے گا۔"
            },
            {
                "sender": "user",
                "text": "بہترین، میں اسی پارسل کا انتظار کر رہا تھا۔"
            }
        ],
        "id": "E008"
    },
    {
        "isScam": true,
        "messages": [
            {
                "sender": "scammer",
                "text": "Free 50GB Internet from Jazz/Zong for 30 days! Click the link and share with 10 groups to activate: free-data-offer.xyz"
            },
            {
                "sender": "user",
                "text": "There's no such thing as free internet for sharing links."
            }
        ],
        "messagesUrdu": [
            {
                "sender": "scammer",
                "text": "جاز/زونگ کی طرف سے 30 دن کے لیے 50GB مفت انٹرنیٹ! ایکٹو کرنے کے لیے لنک پر کلک کریں اور 10 گروپس میں شیئر کریں: free-data-offer.xyz"
            },
            {
                "sender": "user",
                "text": "لنک شیئر کرنے سے کبھی مفت انٹرنیٹ نہیں ملتا۔"
            }
        ],
        "id": "E009"
    }
],
    medium: [
    {
        "isScam": true,
        "messages": [
            {
                "sender": "scammer",
                "text": "LESCO Urgent Notice: Your electricity connection will be disconnected tonight at 10 PM. Last month's bill is unverified. Call officer at 0344-XXXXXXX."
            },
            {
                "sender": "user",
                "text": "My banking app shows the bill is fully paid. This is a scare tactic."
            }
        ],
        "messagesUrdu": [
            {
                "sender": "scammer",
                "text": "لیسکو فوری نوٹس: پچھلے ماہ کا بل تصدیق نہ ہونے پر آج رات 10 بجے آپ کا کنکشن کاٹ دیا جائے گا۔ افسر کو 0344-XXXXXXX پر کال کریں۔"
            },
            {
                "sender": "user",
                "text": "میری بینکنگ ایپ دکھا رہی ہے کہ بل ادا ہو چکا ہے۔ یہ مجھے ڈرانے کی کوشش ہے۔"
            }
        ],
        "id": "M000"
    },
    {
        "isScam": true,
        "messages": [
            {
                "sender": "scammer",
                "text": "Pakistan Post / Daraz: Your package is held at logistics center due to missing address details. Pay 150 PKR fee here to release it: bit.ly/daraz-held"
            },
            {
                "sender": "user",
                "text": "If it's Pakistan Post, they take cash on delivery, not via bit.ly links."
            }
        ],
        "messagesUrdu": [
            {
                "sender": "scammer",
                "text": "پاکستان پوسٹ / دراز: نامکمل پتے کی وجہ سے آپ کا پارسل روکا گیا ہے۔ 150 روپے فیس دے کر اسے کلیئر کروائیں: bit.ly/daraz-held"
            },
            {
                "sender": "user",
                "text": "سرکاری پوسٹ والے کیش آن ڈیلیوری لیتے ہیں، آن لائن لنکس سے نہیں۔"
            }
        ],
        "id": "M001"
    },
    {
        "isScam": true,
        "messages": [
            {
                "sender": "scammer",
                "text": "Hello, I want to buy your laptop listed on OLX. I am out of city, so I will send you money via EasyPaisa link. Please click the link to receive funds."
            },
            {
                "sender": "user",
                "text": "You don't need a link to send money, you only need my account number."
            }
        ],
        "messagesUrdu": [
            {
                "sender": "scammer",
                "text": "ہیلو، میں آپ کا او ایل ایکس پر لگا لیپ ٹاپ خریدنا چاہتا ہوں۔ میں شہر سے باہر ہوں، میں آپ کو ایزی پیسہ لنک کے ذریعے پیسے بھیج رہا ہوں۔ رقم وصول کرنے کے لیے لنک پر کلک کریں۔"
            },
            {
                "sender": "user",
                "text": "پیسے بھیجنے کے لیے لنک کی ضرورت نہیں ہوتی، صرف میرا اکاؤنٹ نمبر چاہیے۔"
            }
        ],
        "id": "M002"
    },
    {
        "isScam": false,
        "messages": [
            {
                "sender": "scammer",
                "text": "Hi, this is HR from Bykea. We received your application. Could you please share your updated resume via email at careers@bykea.pk?"
            },
            {
                "sender": "user",
                "text": "Sure, I will email it right away from my official address."
            }
        ],
        "messagesUrdu": [
            {
                "sender": "scammer",
                "text": "ہیلو، میں بائیکیا سے ایچ آر بول رہا ہوں۔ ہمیں آپ کی درخواست موصول ہوئی ہے۔ کیا آپ careers@bykea.pk پر اپنا نیا ریزیومے بھیج سکتے ہیں؟"
            },
            {
                "sender": "user",
                "text": "جی بالکل، میں ابھی اپنے ای میل سے بھیج دیتا ہوں۔"
            }
        ],
        "id": "M003"
    },
    {
        "isScam": true,
        "messages": [
            {
                "sender": "scammer",
                "text": "PTA DIRBS ALERT: Your mobile phone IMEI will be blocked in 24 hours due to unpaid tax. Pay tax online instantly at: pta-dirbs-tax.net"
            },
            {
                "sender": "user",
                "text": "PTA taxes are generated via PSID, not paid on random websites."
            }
        ],
        "messagesUrdu": [
            {
                "sender": "scammer",
                "text": "پی ٹی اے الرٹ: ٹیکس ادا نہ کرنے پر آپ کا موبائل 24 گھنٹے میں بند کر دیا جائے گا۔ فوراً اس لنک پر ٹیکس ادا کریں: pta-dirbs-tax.net"
            },
            {
                "sender": "user",
                "text": "پی ٹی اے ٹیکس پی ایس آئی ڈی (PSID) کے ذریعے ہوتا ہے، کسی عام ویب سائٹ پر نہیں۔"
            }
        ],
        "id": "M004"
    },
    {
        "isScam": true,
        "messages": [
            {
                "sender": "scammer",
                "text": "Hi dear! I am from UK and currently stranded in Dubai airport. My cards are blocked. Can you send me 100 USDT? I will pay you back double tomorrow."
            },
            {
                "sender": "user",
                "text": "Romance and stranded scams. Oldest trick in the book."
            }
        ],
        "messagesUrdu": [
            {
                "sender": "scammer",
                "text": "ہیلو ڈیئر! میں یو کے سے ہوں اور دبئی ایئرپورٹ پر پھنس گئی ہوں۔ میرے کارڈ بلاک ہیں۔ کیا تم 100 ڈالر بھیج سکتے ہو؟ میں کل ڈبل واپس کر دوں گی۔"
            },
            {
                "sender": "user",
                "text": "ایئرپورٹ پر پھنسنے والے ڈرامے۔ یہ بہت پرانا طریقہ ہے۔"
            }
        ],
        "id": "M005"
    },
    {
        "isScam": true,
        "messages": [
            {
                "sender": "scammer",
                "text": "Your Upwork account is selected for premium project! But you must deposit $50 security fee via Binance to prove you are serious."
            },
            {
                "sender": "user",
                "text": "Upwork handles all escrows. Clients never ask for deposits."
            }
        ],
        "messagesUrdu": [
            {
                "sender": "scammer",
                "text": "آپ کا اپ ورک اکاؤنٹ ایک بڑے پروجیکٹ کے لیے منتخب ہوا ہے! لیکن آپ کو اپنی سنجیدگی ثابت کرنے کے لیے بائنانس کے ذریعے $50 سیکیورٹی جمع کرانی ہوگی۔"
            },
            {
                "sender": "user",
                "text": "اپ ورک سارا لین دین خود سنبھالتا ہے۔ کلائنٹ کبھی سیکیورٹی نہیں مانگتے۔"
            }
        ],
        "id": "M006"
    },
    {
        "isScam": false,
        "messages": [
            {
                "sender": "scammer",
                "text": "Assalam o Alaikum, this is your landlord. The rent is due tomorrow. Please deposit it in the Meezan Bank account like last month."
            },
            {
                "sender": "user",
                "text": "Walaikum Assalam, yes I will transfer it by tomorrow evening."
            }
        ],
        "messagesUrdu": [
            {
                "sender": "scammer",
                "text": "السلام علیکم، میں آپ کا مکان مالک بول رہا ہوں۔ کل کرائے کی تاریخ ہے۔ براہ کرم پچھلے مہینے کی طرح میزان بینک میں جمع کروا دیں۔"
            },
            {
                "sender": "user",
                "text": "وعلیکم السلام، جی میں کل شام تک ٹرانسفر کر دوں گا۔"
            }
        ],
        "id": "M007"
    },
    {
        "isScam": true,
        "messages": [
            {
                "sender": "scammer",
                "text": "Join our VIP Crypto Signals WhatsApp group! Deposit $200 and get guaranteed 500% profit in 48 hours. Risk free trading by experts."
            },
            {
                "sender": "user",
                "text": "There are no guaranteed 500% profits in crypto. This is a Ponzi scheme."
            }
        ],
        "messagesUrdu": [
            {
                "sender": "scammer",
                "text": "ہمارے وی آئی پی کرپٹو گروپ میں شامل ہوں! 200 ڈالر جمع کروائیں اور 48 گھنٹے میں 500 فیصد گارنٹی شدہ منافع کمائیں۔"
            },
            {
                "sender": "user",
                "text": "کرپٹو میں گارنٹی شدہ منافع نہیں ہوتا۔ یہ سیدھا سیدھا فراڈ ہے۔"
            }
        ],
        "id": "M008"
    },
    {
        "isScam": true,
        "messages": [
            {
                "sender": "scammer",
                "text": "Hey, could you do me a quick favor? Can you vote for my niece in the cute baby competition? Just click this link and log in with Facebook: vote-cute-baby-2026.com"
            },
            {
                "sender": "user",
                "text": "This is a phishing link to steal my Facebook credentials."
            }
        ],
        "messagesUrdu": [
            {
                "sender": "scammer",
                "text": "یار ایک کام کر دو گے؟ میری بھانجی کے لیے اس مقابلے میں ووٹ کر دو۔ بس اس لنک پر کلک کرو اور فیس بک سے لاگ ان کرو: vote-cute-baby-2026.com"
            },
            {
                "sender": "user",
                "text": "یہ میرا فیس بک پاس ورڈ چرانے کے لیے فشنگ لنک ہے۔"
            }
        ],
        "id": "M009"
    }
],
    hard: [
    {
        "isScam": true,
        "messages": [
            {
                "sender": "scammer",
                "text": "Hello, I accidentally entered your number while setting up my WhatsApp. You will receive a 6-digit code. Please tell me the code, it's very urgent!"
            },
            {
                "sender": "user",
                "text": "If I give you that code, you will take over my WhatsApp account."
            }
        ],
        "messagesUrdu": [
            {
                "sender": "scammer",
                "text": "ہیلو، میں نے اپنا واٹس ایپ بناتے ہوئے غلطی سے آپ کا نمبر ڈال دیا ہے۔ آپ کو ایک 6 ہندسوں کا کوڈ ملے گا۔ براہ کرم مجھے وہ کوڈ بتا دیں، بہت ضروری ہے!"
            },
            {
                "sender": "user",
                "text": "اگر میں نے وہ کوڈ دے دیا تو تم میرا واٹس ایپ ہیک کر لو گے۔"
            }
        ],
        "id": "H000"
    },
    {
        "isScam": true,
        "messages": [
            {
                "sender": "scammer",
                "text": "FIA Cyber Crime Wing: Your bank accounts are under investigation for money laundering. Download this official FIA.apk application to verify your biometrics securely."
            },
            {
                "sender": "user",
                "text": "FIA does not send APK files over WhatsApp. This is malware."
            }
        ],
        "messagesUrdu": [
            {
                "sender": "scammer",
                "text": "ایف آئی اے سائبر کرائم ونگ: منی لانڈرنگ کے شبے میں آپ کے بینک اکاؤنٹس کی تفتیش ہو رہی ہے۔ اپنی بائیو میٹرک تصدیق کے لیے یہ سرکاری FIA.apk ڈاؤن لوڈ کریں۔"
            },
            {
                "sender": "user",
                "text": "ایف آئی اے کبھی واٹس ایپ پر ایپس ڈاؤن لوڈ کرنے کا نہیں کہتی۔ یہ وائرس ہے۔"
            }
        ],
        "id": "H001"
    },
    {
        "isScam": true,
        "messages": [
            {
                "sender": "scammer",
                "text": "Emirates Airlines: Your recent flight booking has been cancelled. To claim your full refund of AED 1,500, please log in to your bank via our portal: emirates-refund-portal.net"
            },
            {
                "sender": "user",
                "text": "Airlines process refunds automatically to the original card. They don't need my bank login."
            }
        ],
        "messagesUrdu": [
            {
                "sender": "scammer",
                "text": "ایمریٹس ایئرلائن: آپ کی پرواز منسوخ کر دی گئی ہے۔ اپنے 1500 درہم واپس لینے کے لیے ہمارے اس پورٹل کے ذریعے اپنے بینک میں لاگ ان کریں: emirates-refund-portal.net"
            },
            {
                "sender": "user",
                "text": "ایئرلائنز خود بخود کارڈ میں پیسے واپس کرتی ہیں۔ انہیں میرا بینک لاگ ان نہیں چاہیے۔"
            }
        ],
        "id": "H002"
    },
    {
        "isScam": false,
        "messages": [
            {
                "sender": "scammer",
                "text": "FBR Info: Your tax return for the year 2025 has been successfully filed. Your ATL status will be updated within 24 hours. (No action required)"
            },
            {
                "sender": "user",
                "text": "Thank you. I filed my returns yesterday through my consultant."
            }
        ],
        "messagesUrdu": [
            {
                "sender": "scammer",
                "text": "ایف بی آر انفو: سال 2025 کے لیے آپ کا ٹیکس ریٹرن کامیابی سے جمع ہو گیا ہے۔ آپ کا ایکٹو ٹیکس پیئر اسٹیٹس 24 گھنٹے میں اپ ڈیٹ ہو جائے گا۔"
            },
            {
                "sender": "user",
                "text": "شکریہ۔ میں نے کل ہی اپنے کنسلٹنٹ کے ذریعے فائل کیا تھا۔"
            }
        ],
        "id": "H003"
    },
    {
        "isScam": true,
        "messages": [
            {
                "sender": "scammer",
                "text": "WhatsApp Support: Your account has been reported for spam. To prevent a permanent ban, verify your identity by sending 'VERIFY' and sharing your screen on a video call with our agent."
            },
            {
                "sender": "user",
                "text": "Screen sharing lets scammers see the OTP codes from my SMS."
            }
        ],
        "messagesUrdu": [
            {
                "sender": "scammer",
                "text": "واٹس ایپ سپورٹ: آپ کے اکاؤنٹ کو سپیم رپورٹ کیا گیا ہے۔ مستقل پابندی سے بچنے کے لیے 'VERIFY' لکھ کر بھیجیں اور ہمارے ایجنٹ کے ساتھ ویڈیو کال پر اپنی سکرین شیئر کریں۔"
            },
            {
                "sender": "user",
                "text": "اسکرین شیئر کرنے سے تم میرے ایس ایم ایس میں آنے والے او ٹی پی کوڈز دیکھ لو گے۔"
            }
        ],
        "id": "H004"
    },
    {
        "isScam": true,
        "messages": [
            {
                "sender": "scammer",
                "text": "Voice Note: 'Hello? Sir I am calling from Meezan Bank head office. Someone is trying to hack your account. I have sent an OTP, please tell me the OTP so I can block the hacker.'"
            },
            {
                "sender": "user",
                "text": "The OTP SMS clearly says 'Do not share this with anyone, even bank staff'."
            }
        ],
        "messagesUrdu": [
            {
                "sender": "scammer",
                "text": "وائس نوٹ: 'ہیلو؟ سر میں میزان بینک ہیڈ آفس سے بات کر رہا ہوں۔ کوئی آپ کا اکاؤنٹ ہیک کرنے کی کوشش کر رہا ہے۔ میں نے ایک کوڈ بھیجا ہے، جلدی سے وہ بتائیں تاکہ میں ہیکر کو بلاک کر دوں۔'"
            },
            {
                "sender": "user",
                "text": "ایس ایم ایس میں صاف لکھا ہے کہ 'یہ کوڈ کسی کو نہ بتائیں، یہاں تک کہ بینک کے عملے کو بھی نہیں۔'"
            }
        ],
        "id": "H005"
    },
    {
        "isScam": true,
        "messages": [
            {
                "sender": "scammer",
                "text": "Hi, I am HR from Shell International. We have an urgent remote job vacancy. Please join this Zoom meeting link to start the interview, and download the Zoom-Plugin.exe to connect your mic."
            },
            {
                "sender": "user",
                "text": "Executables disguised as Zoom plugins are usually remote access trojans (RATs)."
            }
        ],
        "messagesUrdu": [
            {
                "sender": "scammer",
                "text": "ہیلو، میں شیل انٹرنیشنل سے ایچ آر بول رہا ہوں۔ ہمارے پاس ریموٹ جاب کی اسامی ہے۔ انٹرویو کے لیے اس زوم لنک پر آئیں اور مائیک کنیکٹ کرنے کے لیے Zoom-Plugin.exe ڈاؤن لوڈ کریں۔"
            },
            {
                "sender": "user",
                "text": "زوم کے نام پر پلگ ان ڈاؤن لوڈ کروانا عموماً وائرس یا ہیکنگ ٹول ہوتا ہے۔"
            }
        ],
        "id": "H006"
    },
    {
        "isScam": false,
        "messages": [
            {
                "sender": "scammer",
                "text": "Your Google Workspace admin has enabled 2-Step Verification for your company account. You will be prompted to authenticate on your next login. No link attached."
            },
            {
                "sender": "user",
                "text": "Got it. I'll authenticate through the official Google portal next time I log in."
            }
        ],
        "messagesUrdu": [
            {
                "sender": "scammer",
                "text": "آپ کے گوگل ورک اسپیس ایڈمن نے آپ کے کمپنی اکاؤنٹ کے لیے 2-اسٹیپ ویریفکیشن آن کر دی ہے۔ اگلی بار لاگ ان کرنے پر آپ کو تصدیق کرنی ہوگی۔"
            },
            {
                "sender": "user",
                "text": "ٹھیک ہے۔ میں اگلی بار آفیشل گوگل پورٹل سے تصدیق کر لوں گا۔"
            }
        ],
        "id": "H007"
    },
    {
        "isScam": true,
        "messages": [
            {
                "sender": "scammer",
                "text": "Investment Alert: Your automated trading bot generated $4,320 in profits! Pay the 10% capital gains tax ($432) to our wallet address to withdraw your funds instantly."
            },
            {
                "sender": "user",
                "text": "This is an Advance-fee scam. You just want the $432."
            }
        ],
        "messagesUrdu": [
            {
                "sender": "scammer",
                "text": "انویسٹمنٹ الرٹ: آپ کے ٹریڈنگ بوٹ نے 4,320 ڈالر کا منافع کمایا ہے! اپنے پیسے نکالنے کے لیے 10 فیصد ٹیکس ($432) ہمارے اس والٹ ایڈریس پر بھیجیں۔"
            },
            {
                "sender": "user",
                "text": "یہ ایڈوانس فیس کا فراڈ ہے۔ تمہیں صرف میرے 432 ڈالر چاہیے۔"
            }
        ],
        "id": "H008"
    },
    {
        "isScam": true,
        "messages": [
            {
                "sender": "scammer",
                "text": "(Deepfake Audio): 'Hey, it's me, your cousin Ali. I've been in a terrible car accident and I'm at the hospital. They need an emergency surgery deposit. Please send 50,000 RS to the receptionist's JazzCash right now!'"
            },
            {
                "sender": "user",
                "text": "This sounds like AI cloning. Let me call Ali's parents or his actual number first."
            }
        ],
        "messagesUrdu": [
            {
                "sender": "scammer",
                "text": "(ڈیپ فیک آڈیو): 'یار، میں تمہارا کزن علی بول رہا ہوں۔ میرا خوفناک ایکسیڈنٹ ہو گیا ہے اور میں ہسپتال میں ہوں۔ ایمرجنسی سرجری کے لیے 50 ہزار چاہیے۔ پلیز ریسیپشنسٹ کے جاز کیش پر فوراً بھیج دو!'"
            },
            {
                "sender": "user",
                "text": "یہ آواز اے آئی کی لگ رہی ہے۔ پہلے میں علی کے والدین یا اس کے اصلی نمبر پر کال کر کے تصدیق کروں گا۔"
            }
        ],
        "id": "H009"
    }
],

    get: function(difficulty) {
        return this[difficulty] || this.easy;
    }
};

if (typeof module !== 'undefined') {
    module.exports = JasoosScenarios;
}
