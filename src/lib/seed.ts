
require('dotenv').config({ path: require('path').resolve(process.cwd(), '.env') });

import { initializeApp } from 'firebase/app';
import { getFirestore, collection, writeBatch } from 'firebase/firestore';
import images from './placeholder-images.json';
import { exit } from 'process';

const firebaseConfig = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

if (!firebaseConfig.projectId) {
    console.error("Firebase project ID is not set in environment variables. Please check your .env file.");
    exit(1);
}

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const stories = [
    {
      id: 'the-monster-who-lost-his-roar',
      title: 'الوحش الذي فقد زئيره',
      coverImageId: 'cover_story_1',
      pages: [
        { type: 'text', content: 'في يوم من الأيام، استيقظ وحش لطيف اسمه "فرحان" واكتشف أنه لا يستطيع أن يزأر. حاول وحاول، ولكن كل ما خرج منه كان صريرًا صغيرًا.' },
        { type: 'image', content: 'story_1_page_2' },
        { type: 'text', content: 'شعر فرحان بالحزن الشديد. كيف يمكن لوحش ألا يزأر؟ ذهب إلى صديقته الحكيمة البومة "حكمة" وطلب منها المساعدة.' },
        { type: 'text', content: 'قالت حكمة: "يا فرحان، الزئير لا يأتي من حلقك فحسب، بل من قلبك. يجب أن تجد شيئًا يجعلك سعيدًا حقًا."' },
        { type: 'text', content: 'بحث فرحان عن السعادة. ساعد سنجابًا صغيرًا في جمع الجوز، ولعب الغميضة مع الأرانب، وحتى أنه غنى مع الطيور. ومع كل عمل طيب، شعر قلبه بالدفء.' },
        { type: 'text', content: 'في نهاية اليوم، رأى فرحان طفلًا صغيرًا يبكي لأنه أضاع لعبته. جرى فرحان ووجد اللعبة وأعادها إليه. ابتسم الطفل وعانق فرحان. في تلك اللحظة، شعر فرحان بسعادة غامرة، وفتح فمه وأطلق أقوى زئير سمعه الجميع في الغابة!' },
      ],
    },
    {
      id: 'the-robot-and-the-star',
      title: 'الروبوت والنجمة',
      coverImageId: 'cover_story_2',
      pages: [
        { type: 'text', content: 'كان هناك روبوت صغير اسمه "فضولي". كان فضولي يحب النظر إلى النجوم كل ليلة ويتساءل كيف تبدو عن قرب.' },
        { type: 'text', content: 'قرر فضولي أنه سيبني سفينة فضاء ويسافر إلى نجمة. عمل بجد لأسابيع، يجمع القطع ويجمعها معًا.' },
        { type: 'image', content: 'story_2_page_3' },
        { type: 'text', content: 'أخيرًا، كانت سفينته جاهزة. انطلق إلى الفضاء، متجاوزًا الكواكب الملونة والمذنبات المتلألئة. كانت رحلة طويلة، لكن فضولي كان متحمسًا.' },
        { type: 'text', content: 'عندما اقترب من نجمة، أدرك أنها ليست مجرد ضوء صغير، بل كرة ضخمة من النار الساخنة! لم يستطع الاقتراب أكثر. شعر بخيبة أمل.' },
        { type: 'text', content: 'لكنه بعد ذلك نظر حوله ورأى جمال الكون. رأى مجرات تدور وكواكب ذات حلقات. أدرك فضولي أن الرحلة نفسها كانت هي المغامرة الحقيقية، وليس فقط الوجهة. عاد إلى المنزل بقلب مليء بالدهشة وقصص ليشاركها.' },
      ],
    },
     {
      id: 'the-magical-friendship-tree',
      title: 'شجرة الصداقة السحرية',
      coverImageId: 'cover_story_3',
      pages: [
        { type: 'text', content: 'في وسط غابة مسحورة، وقفت شجرة قديمة بأوراق تتلألأ بألوان قوس قزح. كانت هذه شجرة الصداقة السحرية.' },
        { type: 'text', content: 'قيل أن أي شخصين يتبادلان هدية تحت أغصانها سيصبحان صديقين إلى الأبد. قرر ثعلب وحيد اسمه "فطين" وأرنب خجول اسمه "قمر" اختبار الأسطورة.' },
        { type: 'text', content: 'أحضر فطين توتة حمراء لامعة وجدها، وأحضر قمر زهرة برية جميلة. التقيا تحت الشجرة وتبادلا هداياهما بتردد.' },
        { type: 'text', content: 'بمجرد أن لمست أيديهما، أضاءت الشجرة فجأة، وأمطرت عليهما وابلًا من الشرر الذهبي. شعر كلاهما بإحساس دافئ وغريب بالراحة.' },
        { type: 'text', content: 'منذ ذلك اليوم، أصبح فطين وقمر أفضل الأصدقاء. لعبا معًا، وشاركا أسرارهما، وكانا دائمًا موجودين لبعضهما البعض. لقد تعلموا أن الصداقة الحقيقية هي بالفعل نوع من السحر.' },
      ],
    },
];

const books = [
    {
      id: 'the-boy-who-planted-a-dream',
      title: 'الولد الذي زرع حلمًا',
      description: 'قصة ملهمة عن صبي صغير يغير مجتمعه من خلال فعل بسيط من أعمال اللطف وزراعة شجرة.',
      coverImageId: 'book_cover_1',
      purchaseUrl: '#',
    },
    {
      id: 'the-adventures-of-the-space-kid',
      title: 'مغامرات فتى الفضاء',
      description: 'انضم إلى عبد العزيز وهو يستكشف مجرات بعيدة، ويلتقي بكائنات فضائية ودودة، ويتعلم دروسًا قيمة عن الشجاعة.',
      coverImageId: 'book_cover_2',
      purchaseUrl: '#',
    },
    {
      id: 'the-secret-of-the-old-clock',
      title: 'سر الساعة القديمة',
      description: 'لغز مثير يأخذ عبد العزيز وأصدقائه في مطاردة كنز عبر مدينتهم، وحل الألغاز على طول الطريق.',
      coverImageId: 'book_cover_3',
      purchaseUrl: '#',
    },
];

const coloringPages = [
    {
      id: 'friendly-lion',
      title: 'الأسد الودود',
      thumbnailId: 'coloring_thumb_1',
      imageFile: '/coloring/coloring-lion.png',
      pdfFile: '/coloring/coloring-lion.pdf',
    },
    {
      id: 'underwater-adventure',
      title: 'مغامرة تحت الماء',
      thumbnailId: 'coloring_thumb_2',
      imageFile: '/coloring/coloring-underwater.png',
      pdfFile: '/coloring/coloring-underwater.pdf',
    },
    {
      id: 'castle-in-the-clouds',
      title: 'قلعة في السحاب',
      thumbnailId: 'coloring_thumb_3',
      imageFile: '/coloring/coloring-castle.png',
      pdfFile: '/coloring/coloring-castle.pdf',
    },
    {
      id: 'waving-robot',
      title: 'روبوت يلوح',
      thumbnailId: 'coloring_thumb_4',
      imageFile: '/coloring/coloring-robot.png',
      pdfFile: '/coloring/coloring-robot.pdf',
    },
];

async function seedDatabase() {
    console.log("Starting to seed database...");
    const batch = writeBatch(db);

    // Seed stories
    const storiesCollection = collection(db, 'stories');
    stories.forEach(story => {
        const docRef = collection(storiesCollection).doc(story.id);
        batch.set(docRef, story);
    });
    console.log(`Preparing to seed ${stories.length} stories.`);

    // Seed books
    const booksCollection = collection(db, 'books');
    books.forEach(book => {
        const docRef = collection(booksCollection).doc(book.id);
        batch.set(docRef, book);
    });
    console.log(`Preparing to seed ${books.length} books.`);

    // Seed coloring pages
    const coloringPagesCollection = collection(db, 'coloringPages');
    coloringPages.forEach(page => {
        const docRef = collection(coloringPagesCollection).doc(page.id);
        batch.set(docRef, page);
    });
    console.log(`Preparing to seed ${coloringPages.length} coloring pages.`);

    // Seed images
    const imagesCollection = collection(db, 'images');
    images.forEach(image => {
        const docRef = collection(imagesCollection).doc(image.id);
        batch.set(docRef, image);
    });
    console.log(`Preparing to seed ${images.length} images.`);

    try {
        await batch.commit();
        console.log("Database seeded successfully!");
    } catch (error) {
        console.error("Error seeding database: ", error);
    }
}

seedDatabase().then(() => {
    console.log("Seeding process finished.");
    // Firebase connection keeps the script running, so we exit manually.
    exit(0);
});
