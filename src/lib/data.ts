
import type { Story, Book, ColoringPage } from './types';

export const stories: Story[] = [
    {
        id: 'the-lost-roar',
        title: 'الأسد الذي فقد زئيره',
        coverImageId: 'the-lost-roar-cover',
        pages: [
            { type: 'text', content: 'في غابة خضراء واسعة، عاش أسد صغير اسمه "زيزو". كان زيزو أسدًا شجاعًا ومحبوبًا من الجميع، وكان يمضي أيامه في اللعب والاستكشاف مع أصدقائه الحيوانات.' },
            { type: 'image', content: 'the-lost-roar-p2' },
            { type: 'text', content: 'في صباح أحد الأيام، استيقظ زيزو وحاول أن يطلق زئيره القوي كعادته، لكنه تفاجأ بصوت ضعيف ومبحوح يخرج منه. حاول مرة أخرى، ولكن دون جدوى. لقد فقد زيزو زئيره!' },
            { type: 'text', content: 'شعر زيزو بالحزن والخوف. كيف لأسد مثله أن يفقد زئيره؟ انطلق في رحلة عبر الغابة، باحثًا عن أي شخص يمكنه مساعدته.' },
            { type: 'image', content: 'the-lost-roar-p4' },
            { type: 'text', content: 'في طريقه، التقى زيزو بالحكيم "بومة"، الذي نصحه بالذهاب إلى "شلال الحكمة" وشرب من مائه الصافي. قال له الحكيم إن الماء سيعيد له قوته وصوته.' },
            { type: 'text', content: 'وصل زيزو إلى الشلال وشرب من الماء البارد والمنعش. شعر بطاقة تسري في جسده، وعندما حاول أن يزأر، انطلق صوت قوي وهادر هز أركان الغابة. لقد عاد زئيره أقوى من أي وقت مضى!' },
            { type: 'image', content: 'the-lost-roar-p6' },
            { type: 'text', content: 'فرح زيزو وعاد إلى أصدقائه، الذين استقبلوه بسعادة غامرة. تعلم زيزو في ذلك اليوم أن الشجاعة الحقيقية لا تكمن في قوة الصوت، بل في الإصرار على التغلب على الصعاب وعدم الاستسلام.' },
        ],
    },
    {
        id: 'the-kind-bear',
        title: 'الدب الطيب',
        coverImageId: 'the-kind-bear-cover',
        pages: [
            { type: 'text', content: 'كان يا مكان، في غابة بعيدة، يعيش دب ضخم اسمه "فروة". كان فروة معروفًا بحجمه الكبير، وكانت الحيوانات الصغيرة تخاف منه وتهرب عند رؤيته.' },
            { type: 'image', content: 'the-kind-bear-p2' },
            { type: 'text', content: 'في أعماقه، كان فروة دبًا لطيفًا وطيب القلب. كان يتمنى أن يكون لديه أصدقاء، لكن مظهره كان يمنعه من ذلك. قرر فروة أن يثبت للجميع أنه ليس مخيفًا.' },
            { type: 'text', content: 'في أحد الأيام، رأى فروة أرنبًا صغيرًا عالقًا في حفرة. اقترب منه بحذر ومد يده الضخمة ليساعده على الخروج. شعر الأرنب بالخوف في البداية، لكنه سرعان ما أدرك أن فروة يريد مساعدته.' },
            { type: 'image', content: 'the-kind-bear-p4' },
            { type: 'text', content: 'بعد أن أخرجه من الحفرة، شكر الأرنب فروة وأصبح صديقه. بدأ الأرنب يخبر باقي حيوانات الغابة عن طيبة فروة وكيف أنه ساعده.' },
            { type: 'text', content: 'شيئًا فشيئًا، بدأت الحيوانات الصغيرة تقترب من فروة وتلعب معه. أصبح فروة لديه الكثير من الأصدقاء، وتعلم الجميع أن المظاهر ليست كل شيء، وأن القلب الطيب هو الأهم.' },
        ],
    },
];

export const books: Book[] = [
    {
        id: 'book-1',
        title: 'بصمة عزيز',
        description: 'مجموعة قصصية تهدف إلى غرس القيم الأخلاقية في نفوس الأطفال، وتعزيز السلوكيات الإيجابية.',
        coverImageId: 'book-cover-1',
        purchaseUrl: '#',
    },
    {
        id: 'book-2',
        title: 'مغامرات في الغابة',
        description: 'انضم إلى أبطالنا في رحلة مثيرة عبر الغابة، حيث يواجهون التحديات ويتعلمون دروسًا قيمة.',
        coverImageId: 'book-cover-2',
        purchaseUrl: '#',
    },
    {
        id: 'book-3',
        title: 'أسرار البحر',
        description: 'اكتشف عالم ما تحت الماء الساحر مع هذه القصة المليئة بالألوان والمخلوقات العجيبة.',
        coverImageId: 'book-cover-3',
        purchaseUrl: '#',
    },
];

export const coloringPages: ColoringPage[] = [
    {
        id: 'coloring-1',
        title: 'أسد الغابة',
        thumbnailId: 'coloring-thumb-1',
        imageFile: '/coloring/coloring-lion.png',
        pdfFile: '/coloring/coloring-lion.pdf',
    },
    {
        id: 'coloring-2',
        title: 'فراشة ملونة',
        thumbnailId: 'coloring-thumb-2',
        imageFile: '/coloring/coloring-butterfly.png',
        pdfFile: '/coloring/coloring-butterfly.pdf',
    },
    {
        id: 'coloring-3',
        title: 'سيارة السباق',
        thumbnailId: 'coloring-thumb-3',
        imageFile: '/coloring/coloring-car.png',
        pdfFile: '/coloring/coloring-car.pdf',
    },
    {
        id: 'coloring-4',
        title: 'قلعة الأحلام',
        thumbnailId: 'coloring-thumb-4',
        imageFile: '/coloring/coloring-castle.png',
        pdfFile: '/coloring/coloring-castle.pdf',
    },
];
