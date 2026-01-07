
import type { Story, ColoringPage, Book } from './types';
import { images } from './placeholder-images';

function findImage(id: string) {
    const image = images.find(img => img.id === id);
    if (!image) {
        console.warn(`Image with id "${id}" not found.`);
        return 'https://placehold.co/600x400?text=Image+Not+Found';
    }
    return image.imageUrl;
}

export const stories: Story[] = [
    {
        id: 'abdulaziz-and-honesty',
        title: 'عبدالعزيز والصدق',
        coverImageURL: findImage('abdulaziz-and-honesty-cover'),
        pages: [
            {
                type: 'text',
                content: 'في قصة اليوم، سنتعلم عن أهمية الصدق وكيف أن الكذبة الصغيرة يمكن أن تؤدي إلى مشاكل كبيرة. عبدالعزيز، بطل قصتنا، تعلم هذا الدرس بالطريقة الصعبة.'
            },
            {
                type: 'image',
                content: findImage('abdulaziz-and-honesty-cover')
            }
        ]
    },
    {
        id: 'the-lost-roar',
        title: 'الأسد الذي فقد زئيره',
        coverImageURL: findImage('the-lost-roar-cover'),
        pages: [
            {
                type: 'text',
                content: 'في غابة بعيدة، عاش شبل أسد صغير اسمه "زيزو". كان زيزو محبوبًا من الجميع، لكنه كان حزينًا لأنه لم يكن يعرف كيف يزأر مثل باقي الأسود.'
            },
            {
                type: 'image',
                content: findImage('the-lost-roar-p2')
            },
            {
                type: 'text',
                content: 'حاول زيزو تقليد والده، لكن صوته كان ضعيفًا ومضحكًا. ضحكت منه الحيوانات الصغيرة، فشعر بالخجل والحزن.'
            },
            {
                type: 'image',
                content: findImage('the-lost-roar-p4')
            },
            {
                type: 'text',
                content: 'في يوم من الأيام، رأى زيزو صيادًا يحاول الإمساك بغزال صغير. نسي زيزو خوفه وجمع كل قوته وصرخ بأعلى صوته "اتركه وشأنه!".'
            },
            {
                type: 'image',
                content: findImage('the-lost-roar-p6')
            },
            {
                type: 'text',
                content: 'فجأة، خرج من فمه زئير قوي أرعب الصياد وجعله يهرب. فرح زيزو كثيرًا لأنه أخيرًا وجد زئيره، لكنه تعلم أن الشجاعة الحقيقية تأتي من القلب، وليس من الصوت.'
            },
        ],
    },
    {
        id: 'the-kind-bear',
        title: 'الدب الطيب',
        coverImageURL: findImage('the-kind-bear-cover'),
        pages: [
            {
                type: 'text',
                content: 'كان هناك دب ضخم يعيش في الغابة. كانت كل الحيوانات تخاف منه بسبب حجمه الكبير وصوته العميق.'
            },
            {
                type: 'image',
                content: findImage('the-kind-bear-p2')
            },
            {
                type: 'text',
                content: 'لكن الدب كان طيب القلب. في أحد الأيام، رأى أرنبًا صغيرًا عالقًا في حفرة. اقترب الدب بحذر ومد يده الكبيرة وساعد الأرنب على الخروج.'
            },
            {
                type: 'image',
                content: findImage('the-kind-bear-p4')
            },
            {
                type: 'text',
                content: 'منذ ذلك اليوم، أدركت حيوانات الغابة أن المظاهر يمكن أن تكون خادعة، وأن اللطف هو أهم شيء. أصبح الدب صديقًا للجميع.'
            },
        ],
    },
];

export const coloringPages: ColoringPage[] = [
    {
        id: 'coloring-lion',
        title: 'أسد شجاع',
        imageURL: findImage('coloring-thumb-1'),
        pdfURL: '#'
    },
    {
        id: 'coloring-butterfly',
        title: 'فراشة ملونة',
        imageURL: findImage('coloring-thumb-2'),
        pdfURL: '#'
    },
    {
        id: 'coloring-car',
        title: 'سيارة سباق',
        imageURL: findImage('coloring-thumb-3'),
        pdfURL: '#'
    },
    {
        id: 'coloring-castle',
        title: 'قلعة الأحلام',
        imageURL: findImage('coloring-thumb-4'),
        pdfURL: '#'
    }
];

export const books: Book[] = [
    {
        id: 'balsam-aziz',
        title: 'بصمة عزيز',
        description: 'مجموعة قصصية تهدف إلى غرس القيم الأخلاقية في نفوس الأطفال.',
        coverImageURL: findImage('book-cover-1'),
        purchaseURL: '#',
    },
    {
        id: 'forest-adventures',
        title: 'مغامرات في الغابة',
        description: 'انضم إلى أصدقاء الغابة في مغامراتهم المثيرة وتعلم منهم دروسًا قيمة.',
        coverImageURL: findImage('book-cover-2'),
        purchaseURL: '#',
    },
    {
        id: 'sea-secrets',
        title: 'أسرار البحر',
        description: 'اكتشف عالم ما تحت الماء الساحر وتعرف على مخلوقاته المدهشة.',
        coverImageURL: findImage('book-cover-3'),
        purchaseURL: '#',
    }
];
