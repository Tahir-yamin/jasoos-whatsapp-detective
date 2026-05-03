import re
import random

success_bases = [
    "ہاہاہا! استاد! کیا جاسوس دماغ پایا ہے۔ فراڈیے کو نانی یاد دلا دی۔",
    "ارے واہ! فل جاسوسی سینٹر کھول لو تم تو۔ سکیمر کی ہوا ٹائٹ کر دی۔",
    "ہاہاہا! بھائی جان! تم نے تو ہیکر کی پینٹ گیلی کر دی! زبردست!",
    "واہ جی واہ! تم تو اصلی ایف آئی اے والے نکلے۔ ہیکر بیچارہ رو رہا ہوگا۔",
    "چھا گیا میرے شیر! فراڈیے کو ایسا چونا لگایا کہ ساری زندگی یاد رکھے گا۔",
    "ارے جاسوس بھائی! مان گئے تمہاری نظر کو، سکیمر کو چکر آ گئے۔",
    "ہاہاہا! فراڈیا سوچ رہا ہوگا کہ کس غلط بندے سے پنگا لے لیا۔",
    "کیا بات ہے! تم نے تو سکیمر کا دھندا ہی چوپٹ کر دیا۔ زبردست!",
    "ہاہاہا! استاد جی، آپ تو سکیمر کے بھی باپ نکلے۔",
    "بہت اعلیٰ! ہیکر بیچار اپنا کی بورڈ توڑ رہا ہوگا۔"
]

failure_bases = [
    "ہاہاہا! ابے یار! اتنی اسان گیم تھی، اور تم فل ٹائم پوپٹ بن گئے۔ کٹ گیا تمہارا۔",
    "ہاہاہا! او بھائی! کیا چونا لگا ہے تمہیں! ساری زندگی کی جمع پونجی گئی۔",
    "ہاہاہا! ارے بھائی! تھوڑا دیکھ کر تو کلک کر لیتا! اب بیٹھ کر رو۔",
    "ہاہاہا! تمہارے ساتھ تو فل کراچی والا سین ہو گیا۔ ہیکر عیاشی کر رہا ہے۔",
    "ارے بیوقوف! فراڈیے نے تمھیں لڈو سمجھ کر کھا لیا۔ ختم! ٹاٹا! بائے بائے!",
    "ہاہاہا! مبارک ہو، تم نے اپنا اکاؤنٹ ہیکر کو تحفے میں دے دیا۔",
    "ابے یار، دماغ گھاس چرنے گیا تھا کیا؟ فراڈیے نے فل بیوقوف بنایا۔",
    "ہاہاہا! لگتا ہے تمہارا دماغ اسمارٹ فون سے زیادہ سلو ہے۔ کٹ گیا تمہارا۔",
    "ارے بھائی، اتنی جلدی کیا تھی؟ لوٹ گیا تمہارا سارا ڈیٹا۔ ہاہاہا!",
    "لو جی، ہو گیا بیڑا غرق! اب ہیکر تمہارے پیسوں پر پیزا کھائے گا۔"
]

success_additions = [" مزہ آ گیا۔", " فل ٹائم ایکشن!", " کیا سین آن کیا ہے۔", " ہیکر کی چیخیں نکل گئیں۔", " زبردست پرفارمنس!"]
failure_additions = [" شرم کرو یار۔", " اتنا بھی کوئی بیوقوف ہوتا ہے۔", " ہائے رے قسمت۔", " اب پچھتائے کیا ہوت، جب چڑیاں چگ گئیں کھیت۔", " رو مت اب۔"]

success_phrases = []
failure_phrases = []

for i in range(50):
    s = random.choice(success_bases) + random.choice(success_additions)
    if s not in success_phrases: success_phrases.append(s)
    
for i in range(50):
    f = random.choice(failure_bases) + random.choice(failure_additions)
    if f not in failure_phrases: failure_phrases.append(f)

# make them exactly 50
while len(success_phrases) < 50:
    s = random.choice(success_bases) + random.choice(success_additions) + random.choice([" واہ!", " ہاہاہا!"])
    if s not in success_phrases: success_phrases.append(s)

while len(failure_phrases) < 50:
    f = random.choice(failure_bases) + random.choice(failure_additions) + random.choice([" افوہ!", " ہاہاہا!"])
    if f not in failure_phrases: failure_phrases.append(f)

success_js = "[\n" + ",\n".join([f'                    "{x}"' for x in success_phrases]) + "\n                ]"
failure_js = "[\n" + ",\n".join([f'                    "{x}"' for x in failure_phrases]) + "\n                ]"

with open('audio.js', 'r', encoding='utf-8') as f:
    content = f.read()

# Update speak function for female voice and high pitch
new_speak = """    speak: function(text, lang) {
        if (!('speechSynthesis' in window)) return;
        this.stop();

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = lang === 'ur' ? 'ur-PK' : 'en-GB';
        utterance.pitch = lang === 'ur' ? 1.6 : 1.4; // High pitch for female voice effect
        utterance.rate = 1.05;

        if (lang === 'ur' && !this.hasVoiceFor('ur')) {
            utterance.lang = 'hi-IN';
        }

        const voices = window.speechSynthesis.getVoices();
        let targetLang = lang === 'ur' ? 'ur' : 'en';
        let femaleVoice = voices.find(v => v.lang.includes(targetLang) && (v.name.toLowerCase().includes('female') || v.name.toLowerCase().includes('zira') || v.name.toLowerCase().includes('uzma') || v.name.toLowerCase().includes('sara')));
        
        if (femaleVoice) {
            utterance.voice = femaleVoice;
        } else {
            // Fallback to any voice for the language
            let anyVoice = voices.find(v => v.lang.includes(targetLang));
            if(anyVoice) utterance.voice = anyVoice;
        }

        window.speechSynthesis.speak(utterance);
    },"""

content = re.sub(r'    speak: function\(text, lang\) \{.*?    \},', new_speak, content, flags=re.DOTALL)

# Inject the massive dictionary
dict_regex = r'ur: \{\s*success: \[.*?\],\s*failure: \[.*?\]\s*\}'
new_dict = f"""ur: {{
                success: {success_js},
                failure: {failure_js}
            }}"""

content = re.sub(dict_regex, new_dict, content, flags=re.DOTALL)

with open('audio.js', 'w', encoding='utf-8') as f:
    f.write(content)
print("Injected 100 voices into audio.js and updated female TTS settings.")
