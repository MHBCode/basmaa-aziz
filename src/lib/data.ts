
import type { ColoringPage, Book } from './types';
import { images } from './placeholder-images';

function findImage(id: string) {
    const image = images.find(img => img.id === id);
    if (!image) {
        console.warn(`Image with id "${id}" not found.`);
        return 'https://placehold.co/600x400?text=Image+Not+Found';
    }
    return image.imageUrl;
}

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
