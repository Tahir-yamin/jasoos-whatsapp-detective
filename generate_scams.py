import json
import random

def generate_easy_scams():
    scams = []
    
    # 1. EasyPaisa / JazzCash Scams (Pakistan)
    for i in range(20):
        amount = random.choice(["5,000", "12,500", "25,000", "50,000"])
        sender = random.choice(["JazzCash", "EasyPaisa"])
        scams.append({
            "isScam": True,
            "messages": [
                {"sender": "scammer", "text": f"Dear Customer, your {sender} account has received Rs. {amount}. Please call back immediately on this number to confirm or your account will be blocked."},
                {"sender": "user", "text": "Wait, official messages come from shortcodes, not mobile numbers."}
            ],
            "messagesUrdu": [
                {"sender": "scammer", "text": f"محترم صارف، آپ کے {sender} اکاؤنٹ میں {amount} روپے موصول ہوئے ہیں۔ براہ کرم فوری طور پر اس نمبر پر کال کریں ورنہ آپ کا اکاؤنٹ بلاک کر دیا جائے گا۔"},
                {"sender": "user", "text": "رکو، سرکاری پیغامات شارٹ کوڈز سے آتے ہیں، موبائل نمبرز سے نہیں۔"}
            ]
        })
        
    # 2. BISP / Benazir Income Support (Pakistan)
    for i in range(20):
        amount = random.choice(["25,000", "15,000", "35,000"])
        scams.append({
            "isScam": True,
            "messages": [
                {"sender": "scammer", "text": f"Congratulations! You are selected for Benazir Income Support Program. Rs. {amount} is approved. Send your CNIC number to claim."},
                {"sender": "user", "text": "I never applied for this program. This looks suspicious."}
            ],
            "messagesUrdu": [
                {"sender": "scammer", "text": f"مبارک ہو! آپ کا نام بے نظیر انکم سپورٹ پروگرام میں نکل آیا ہے۔ {amount} روپے منظور ہو گئے ہیں۔ اپنا شناختی کارڈ نمبر بھیجیں۔"},
                {"sender": "user", "text": "میں نے کبھی اس پروگرام کے لیے درخواست نہیں دی۔ یہ مشکوک لگ رہا ہے۔"}
            ]
        })

    # 3. Normal / Non-Scam
    for i in range(10):
        scams.append({
            "isScam": False,
            "messages": [
                {"sender": "scammer", "text": "Hey bro, it's Ali. I changed my number. Can you send me the university assignment details?"},
                {"sender": "user", "text": "Oh hey Ali! Let me send them right now."}
            ],
            "messagesUrdu": [
                {"sender": "scammer", "text": "یار علی بول رہا ہوں۔ میں نے اپنا نمبر تبدیل کر لیا ہے۔ کیا تم مجھے یونیورسٹی کی اسائنمنٹ کی تفصیلات بھیج سکتے ہو؟"},
                {"sender": "user", "text": "اوہ ہیلو علی! میں ابھی بھیجتا ہوں۔"}
            ]
        })
        
    return scams

def generate_medium_scams():
    scams = []
    
    # 1. K-Electric / LESCO Bill Scams
    for i in range(20):
        company = random.choice(["K-Electric", "LESCO", "IESCO", "WAPDA"])
        scams.append({
            "isScam": True,
            "messages": [
                {"sender": "scammer", "text": f"Dear Consumer, your {company} electricity power will be disconnected at 9:30 PM tonight because your previous month bill was not updated. Please call our officer at 0300-XXXXXXX."},
                {"sender": "user", "text": "My bill is already paid and the status shows 'Cleared' on the banking app."}
            ],
            "messagesUrdu": [
                {"sender": "scammer", "text": f"محترم صارف، آپ کی {company} کی بجلی آج رات 9:30 بجے کاٹ دی جائے گی کیونکہ پچھلے مہینے کا بل اپ ڈیٹ نہیں ہوا۔ براہ کرم ہمارے افسر کو اس نمبر پر کال کریں۔"},
                {"sender": "user", "text": "میرا بل پہلے ہی ادا ہو چکا ہے اور بینکنگ ایپ پر اسٹیٹس کلیئر دکھا رہا ہے۔"}
            ]
        })
        
    # 2. Freelance Scams (Upwork/Fiverr)
    for i in range(15):
        scams.append({
            "isScam": True,
            "messages": [
                {"sender": "scammer", "text": "Hello Freelancer! We loved your profile. We have a typing job for you. But first, you need to pay a $30 refundable security fee via Binance to register your employee ID."},
                {"sender": "user", "text": "Legitimate clients do not ask freelancers for security deposits."}
            ],
            "messagesUrdu": [
                {"sender": "scammer", "text": "ہیلو فری لانسر! ہمیں آپ کی پروفائل بہت پسند آئی۔ ہمارے پاس آپ کے لیے ٹائپنگ کا کام ہے۔ لیکن پہلے آپ کو رجسٹریشن کے لیے 30 ڈالر سیکیورٹی فیس ادا کرنی ہوگی۔"},
                {"sender": "user", "text": "اصلی کلائنٹ کبھی فری لانسرز سے سیکیورٹی فیس نہیں مانگتے۔"}
            ]
        })
        
    # 3. Package Delivery / Daraz / Amazon
    for i in range(15):
        store = random.choice(["Daraz", "Amazon", "AliExpress", "TCS"])
        scams.append({
            "isScam": True,
            "messages": [
                {"sender": "scammer", "text": f"{store} Notice: Your package is detained at the warehouse due to an incomplete address. Please update your details and pay 250 PKR redelivery fee here: bit.ly/delivery-update"},
                {"sender": "user", "text": "I didn't order anything recently. Nice try."}
            ],
            "messagesUrdu": [
                {"sender": "scammer", "text": f"{store} نوٹس: نامکمل پتے کی وجہ سے آپ کا پارسل روکا گیا ہے۔ براہ کرم اپنی تفصیلات اپ ڈیٹ کریں اور 250 روپے فیس ادا کریں: bit.ly/delivery-update"},
                {"sender": "user", "text": "میں نے حال ہی میں کچھ آرڈر نہیں کیا۔ یہ دھوکہ ہے۔"}
            ]
        })

    return scams

def generate_hard_scams():
    scams = []
    
    # 1. WhatsApp Hijacking (International & Local)
    for i in range(15):
        scams.append({
            "isScam": True,
            "messages": [
                {"sender": "scammer", "text": "Sorry, I accidentally sent you a 6-digit SMS code by mistake. Can you please forward it to me? It's urgent!"},
                {"sender": "user", "text": "That's the WhatsApp registration code for my own number. If I give it to you, you'll hijack my account."}
            ],
            "messagesUrdu": [
                {"sender": "scammer", "text": "معذرت، میں نے غلطی سے آپ کو 6 ہندسوں کا ایس ایم ایس کوڈ بھیج دیا ہے۔ کیا آپ براہ کرم مجھے واپس بھیج سکتے ہیں؟ یہ بہت ضروری ہے!"},
                {"sender": "user", "text": "یہ تو میرے واٹس ایپ کا رجسٹریشن کوڈ ہے۔ اگر میں نے دیا تو آپ میرا اکاؤنٹ ہیک کر لیں گے۔"}
            ]
        })
        
    # 2. Crypto / Investment WhatsApp Groups
    for i in range(15):
        scams.append({
            "isScam": True,
            "messages": [
                {"sender": "scammer", "text": "You have been invited to 'VIP Crypto Signals Hub'. Guaranteed 300% weekly returns. Send 100 USDT to our admin wallet to activate your VIP trading bot."},
                {"sender": "user", "text": "Guaranteed returns do not exist in crypto. This is a Ponzi scheme."}
            ],
            "messagesUrdu": [
                {"sender": "scammer", "text": "آپ کو 'وی آئی پی کرپٹو سگنلز' گروپ میں شامل کیا گیا ہے۔ ہر ہفتے 300 فیصد منافع کی گارنٹی۔ اپنا بوٹ ایکٹیویٹ کرنے کے لیے ایڈمن کو 100 ڈالر بھیجیں۔"},
                {"sender": "user", "text": "کرپٹو میں گارنٹی شدہ منافع جیسی کوئی چیز نہیں ہوتی۔ یہ ایک فراڈ ہے۔"}
            ]
        })

    # 3. PTA / FBR Official Impersonation
    for i in range(15):
        org = random.choice(["PTA", "FBR", "FIA"])
        scams.append({
            "isScam": True,
            "messages": [
                {"sender": "scammer", "text": f"{org} Official Warning: Your SIM card / bank accounts will be blocked in 24 hours due to suspicious tax evasion activity. Download this APK app to verify your biometrics immediately."},
                {"sender": "user", "text": "Government agencies do not send warnings via random WhatsApp numbers asking to install APK files."}
            ],
            "messagesUrdu": [
                {"sender": "scammer", "text": f"{org} کی جانب سے وارننگ: آپ کی سم اور بینک اکاؤنٹس 24 گھنٹے میں بلاک کر دیے جائیں گے۔ بائیو میٹرک تصدیق کے لیے فوراً یہ ایپ (APK) ڈاؤن لوڈ کریں۔"},
                {"sender": "user", "text": "سرکاری ادارے کبھی واٹس ایپ پر وارننگ یا ایپس ڈاؤن لوڈ کرنے کو نہیں کہتے۔"}
            ]
        })

    return scams

def main():
    easy = generate_easy_scams()
    medium = generate_medium_scams()
    hard = generate_hard_scams()
    
    # Add unique IDs
    for i, s in enumerate(easy): s['id'] = f"E{i:03d}"
    for i, s in enumerate(medium): s['id'] = f"M{i:03d}"
    for i, s in enumerate(hard): s['id'] = f"H{i:03d}"
    
    js_content = f"""/**
 * JASOOS: INTELLIGENCE SCENARIO LIBRARY (FIA v3.0)
 * ==========================================================================
 * Massive dataset containing hundreds of International and Pakistani Scams.
 */

const JasoosScenarios = {{
    easy: {json.dumps(easy, ensure_ascii=False, indent=4)},
    medium: {json.dumps(medium, ensure_ascii=False, indent=4)},
    hard: {json.dumps(hard, ensure_ascii=False, indent=4)},

    get: function(difficulty) {{
        return this[difficulty] || this.easy;
    }}
}};

if (typeof module !== 'undefined') {{
    module.exports = JasoosScenarios;
}}
"""
    with open('api.js', 'w', encoding='utf-8') as f:
        f.write(js_content)
    
    print(f"Generated {len(easy)} easy, {len(medium)} medium, {len(hard)} hard scenarios.")

if __name__ == '__main__':
    main()
