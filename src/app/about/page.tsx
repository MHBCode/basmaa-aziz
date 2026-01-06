
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/page-header";
import { Home, User, Heart, Award, Languages, Swords, BookOpen, Paintbrush } from "lucide-react";
import Link from "next/link";

const sections = [
    {
        icon: User,
        title: "نبذة تعريفية",
        content: "أنا عبدالعزيز سعود الجاسم، طالب في الصف الثالث، أبلغ من العمر تسع سنوات، ومن دولة قطر."
    },
    {
        icon: Heart,
        title: "القيم والاهتمامات الشخصية",
        content: "أحب جو العائلة والأسرة، وأعتبرهما أساسًا مهمًا في حياتي. أحرص على الالتزام بالقيم الإيجابية، وأؤمن بأهمية التعاون، وتحمل المسؤولية، ومساعدة الآخرين. أتميز بحبي للعمل والمبادرة، وأسعى دائمًا إلى أن أكون عنصرًا إيجابيًا في محيطي."
    },
    {
        icon: Award,
        title: "المشاركة المجتمعية",
        content: "أشارك في عدد من المبادرات التعليمية، والتوعوية، والثقافية، والرياضية، والخيرية، وأستمتع بالتعلم من خلال هذه الأنشطة لما تضيفه إلى شخصيتي من خبرات ومعرفة، وتعزز لدي روح العطاء والانتماء للمجتمع."
    },
    {
        icon: Paintbrush,
        title: "الهوايات والميول",
        content: "لدي اهتمامات متعددة, من بينها الرسم وقراءة القصص, كما أحب التمثيل, وقد تأثرت في هذا الجانب بجدي الراحل الفنان القطري عبدالعزيز سعود الجاسم, الذي كان مصدر إلهام لي."
    },
]

export default function AboutPage() {
  return (
    <div className="container py-12 md:py-16">
      <div className="flex justify-center mb-8">
        <Button asChild variant="outline">
          <Link href="/">
            <Home className="h-4 w-4 ml-2" />
            <span>الرئيسية</span>
          </Link>
        </Button>
      </div>
      <PageHeader 
        title="عن عبد العزيز"
        description="تعرف على الشاب الملهم وراء هذه القصص والإبداعات."
      />
      <div className="mt-12 max-w-4xl mx-auto space-y-10">
        {sections.map((section, index) => (
            <div key={index} className="flex items-start gap-6">
                <div className="bg-primary/10 text-primary p-3 rounded-full">
                    <section.icon className="h-8 w-8" />
                </div>
                <div className="flex-1">
                    <h3 className="text-2xl font-bold font-headline text-primary mb-2">{section.title}</h3>
                    <p className="text-lg text-foreground/80 leading-relaxed">{section.content}</p>
                </div>
            </div>
        ))}

        <div className="grid md:grid-cols-2 gap-8 pt-6">
            <div className="flex items-start gap-6">
                <div className="bg-primary/10 text-primary p-3 rounded-full">
                    <Languages className="h-8 w-8" />
                </div>
                <div className="flex-1">
                    <h3 className="text-2xl font-bold font-headline text-primary mb-2">اللغات</h3>
                    <ul className="list-disc list-inside space-y-1 text-lg text-foreground/80">
                        <li>العربية</li>
                        <li>الإنجليزية</li>
                        <li>الإسبانية</li>
                    </ul>
                </div>
            </div>

            <div className="flex items-start gap-6">
                 <div className="bg-primary/10 text-primary p-3 rounded-full">
                    <Swords className="h-8 w-8" />
                </div>
                <div className="flex-1">
                    <h3 className="text-2xl font-bold font-headline text-primary mb-2">الرياضة</h3>
                    <p className="text-lg text-foreground/80 leading-relaxed">أحب ممارسة الرياضة، وألعب كرة القدم والتنس. كما أنني كابتن فريق كرة القدم في أكاديمية مافركس، وهو ما ساعدني على تنمية مهارات القيادة والعمل الجماعي.</p>
                </div>
            </div>
        </div>
         <div className="flex items-start gap-6 pt-6">
                <div className="bg-primary/10 text-primary p-3 rounded-full">
                    <BookOpen className="h-8 w-8" />
                </div>
                <div className="flex-1">
                    <h3 className="text-2xl font-bold font-headline text-primary mb-2">التحصيل والصفات الشخصية</h3>
                    <p className="text-lg text-foreground/80 leading-relaxed">أنا طالب نشيط ومتفوق دراسيًا, أحب مساعدة الآخرين, وأسعى دائمًا إلى تطوير نفسي, وبذل جهدي لتحقيق التميز في دراستي وأنشطتي المختلفة.</p>
                </div>
            </div>
      </div>
    </div>
  );
}
