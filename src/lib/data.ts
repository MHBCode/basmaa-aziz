
export type Story = {
  id: string;
  title: string;
  coverImageId: string;
  pages: {
    type: 'text' | 'image';
    content: string; // content is text or an image ID from placeholder-images
  }[];
};

export type ColoringPage = {
    id: string;
    title: string;
    thumbnailId: string;
    imageFile: string;
    pdfFile: string;
};

export type Book = {
    id: string;
    title: string;
    description: string;
    coverImageId: string;
    purchaseUrl: string;
};

export const stories: Story[] = [
  {
    id: '1',
    title: 'مغامرة الصقر الذهبي',
    coverImageId: 'story-1-cover',
    pages: [
      { type: 'text', content: 'في قلب الصحراء الشاسعة، حيث تلتقي الرمال الذهبية بالسماء الزرقاء الصافية، عاش صقر صغير شجاع يدعى "شهاب". لم يكن شهاب كباقي الصقور، فقد كان قلبه يشتعل برغبة جامحة في المغامرة.' },
      { type: 'text', content: 'منذ نعومة أظفاره، كان شهاب يستمع إلى حكايات الأجداد عن الصقر الذهبي، طائر أسطوري يقال إن ريشه يلمع كالشمس وأنه حارس لكنز قديم.' },
      { type: 'image', content: 'story-1-page-1' },
      { type: 'text', content: 'في إحدى الليالي المقمرة، وبينما كانت النجوم تتلألأ كالألماس، اتخذ شهاب قراره. حان الوقت ليتبع حلمه وينطلق في رحلة البحث عن الصقر الذهبي.' },
      { type: 'text', content: 'حلق شهاب عالياً، مخلفاً وراءه عشه الدافئ. قادته عزيمته عبر الكثبان الرملية الشاهقة والوديان العميقة، مواجهاً رياح الصحراء الحارقة بصبر وثبات.' },
      { type: 'image', content: 'story-1-page-2' },
    ],
  },
  {
    id: '2',
    title: 'لؤلؤة الدوحة المفقودة',
    coverImageId: 'story-2-cover',
    pages: [
      { type: 'text', content: 'على شواطئ الدوحة الهادئة، حيث كانت أمواج الخليج تداعب الرمال البيضاء، وقع حدث هز مجتمع الغواصين: لقد اختفت "دانة الخليج"، أكبر وأجمل لؤلؤة تم العثور عليها.' },
      { type: 'image', content: 'story-2-page-1' },
      { type: 'text', content: 'كانت اللؤلؤة فخر المدينة ومصدر بهجتها. شعر الجميع بالحزن، لكن صيادًا شابًا يدعى "جاسم"، عُرف بمهارته وشجاعته، أقسم على إعادتها.' },
      { type: 'text', content: 'ودّع جاسم عائلته، واستقل قاربه الصغير، وأنزل أشرعته البيضاء متجهاً نحو الأعماق الزرقاء الغامضة. لقد قرر البحث عنها في أبعد نقطة في الخليج، متحدياً الأخطار.' },
      { type: 'image', content: 'story-2-page-2' },
    ],
  },
  {
    id: '3',
    title: 'سر المركب الشراعي',
    coverImageId: 'story-3-cover',
    pages: [
      { type: 'text', content: 'في ميناء الدوحة القديم، كان يرسو مركب شراعي مهيب يُدعى "صقر البحر". كان المركب قديماً جداً، وتناثرت حوله الأقاويل والهمسات بأنه يخفي سراً عظيماً بين أخشابه العتيقة.' },
      { type: 'text', content: 'كانت "نورة" و"حمد"، طفلان فضوليان يمضيان أيامهما في اللعب قرب الميناء، يستمعان لهذه الحكايات بشغف. وفي أحد الأيام، قررا أن الوقت قد حان لكشف هذا السر بأنفسهما.' },
      { type: 'image', content: 'story-3-page-1' },
      { type: 'text', content: 'تحت جنح الظلام، تسلل الطفلان إلى سطح المركب. كان الصمت مخيفاً، ولا يُسمع سوى صرير الخشب القديم مع حركة الأمواج الخفيفة. كانا يشعران بمزيج من الخوف والإثارة.' },
    ],
  },
  {
    id: '4',
    title: 'نجمة في سماء الليل',
    coverImageId: 'story-4-cover',
    pages: [
      { type: 'text', content: 'في أعالي السماء، بين ملايين النجوم اللامعة، كانت هناك نجمة صغيرة اسمها "نجمة". كانت نجمة مختلفة، فهي لم تكن سعيدة بمكانها الثابت. كانت تتمنى لو تستطيع النزول ورؤية العالم عن قرب.' },
      { type: 'image', content: 'story-4-page-1' },
      { type: 'text', content: 'كانت تراقب الأطفال وهم يلعبون في حدائق قطر المضيئة، وتستمع إلى قصصهم وضحكاتهم. وفي إحدى الليالي، بينما كانت تتأمل الأرض بحزن، لمعت أمنيتها في قلبها بقوة.' },
      { type: 'text', content: 'فجأة، وبقوة سحرية لم تفهمها، شعرت بنفسها تسقط برفق من السماء. تحققت أمنيتها! هبطت كنقطة ضوء ناعمة على بتلة زهرة في حديقة هادئة، لتستيقظ على عالم جديد ومدهش.' },
    ],
  },
];

export const coloringPages: ColoringPage[] = [
    {
        id: 'c1',
        title: 'صقر في الصحراء',
        thumbnailId: 'coloring-1',
        imageFile: '/placeholders/coloring-1.png',
        pdfFile: '/placeholders/coloring-1.pdf',
    },
    {
        id: 'c2',
        title: 'مركب شراعي في البحر',
        thumbnailId: 'coloring-2',
        imageFile: '/placeholders/coloring-2.png',
        pdfFile: '/placeholders/coloring-2.pdf',
    },
    {
        id: 'c3',
        title: 'زخارف تراثية',
        thumbnailId: 'coloring-3',
        imageFile: '/placeholders/coloring-3.png',
        pdfFile: '/placeholders/coloring-3.pdf',
    },
     {
        id: 'c4',
        title: 'جمل بين الكثبان',
        thumbnailId: 'coloring-4',
        imageFile: '/placeholders/coloring-4.png',
        pdfFile: '/placeholders/coloring-4.pdf',
    },
];

export const books: Book[] = [
    {
        id: 'b1',
        title: 'حكايات من قطر',
        description: 'مجموعة من القصص القصيرة المستوحاة من التراث والثقافة القطرية.',
        coverImageId: 'book-1',
        purchaseUrl: '#',
    },
    {
        id: 'b2',
        title: 'رحلة عبر الزمن',
        description: 'رواية خيال علمي مثيرة تأخذك في مغامرة بين الماضي والمستقبل.',
        coverImageId: 'book-2',
        purchaseUrl: '#',
    },
    {
        id: 'b3',
        title: 'ألوان الحياة',
        description: 'كتاب مصور للأطفال يعلمهم عن الألوان من خلال البيئة القطرية.',
        coverImageId: 'book-3',
        purchaseUrl: '#',
    },
];
