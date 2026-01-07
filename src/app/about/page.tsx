
'use client';

import { Button } from "@/components/ui/button";
import { Home, User, Heart, Award, Languages, Swords, BookOpen, Paintbrush, Play, Pause, RotateCcw, VolumeX, Volume2 } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import React, { useState, useRef, useEffect } from "react";

const images = [
    '/IMG_3998.PNG', '/IMG_3999.JPG', '/IMG_4003.JPG', '/IMG_4122.PNG',
    '/IMG_4140.JPG', '/IMG_4244.JPG', '/IMG_4245.JPG', '/IMG_4255.JPG',
    '/IMG_4256.JPG', '/IMG_4258.JPG', '/IMG_4276.JPG', '/IMG_4279.JPG',
    '/IMG_4280.JPG', '/IMG_4283.JPG', '/IMG_4346.JPG', '/IMG_4356.JPG',
    '/IMG_4359.JPG', '/IMG_4361.JPG'
];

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
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  // We'll rotate images to fill the grid, even if there are more grid cells than images
  const gridImages = Array.from({ length: 24 }, (_, i) => images[i % images.length]);
  
  const handlePlayPause = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play();
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    }
  };

  const handleReplay = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const handleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
    }
  };

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
        const handlePlay = () => setIsPlaying(true);
        const handlePause = () => setIsPlaying(false);

        video.addEventListener('play', handlePlay);
        video.addEventListener('pause', handlePause);

        // Set initial state based on autoplay
        setIsPlaying(!video.paused);
        setIsMuted(video.muted);

        return () => {
            video.removeEventListener('play', handlePlay);
            video.removeEventListener('pause', handlePause);
        };
    }
  }, []);


  return (
    <div className="relative min-h-screen">
      <div className="fixed inset-0 w-full h-full z-0">
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 w-full h-full">
            {gridImages.map((src, i) => (
                <div key={i} className="relative aspect-square">
                    <Image 
                        src={src}
                        alt={`Collage image ${i + 1}`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 33vw, (max-width: 768px) 25vw, 16.6vw"
                        priority={i < 12} // Prioritize loading images visible on first load
                    />
                </div>
            ))}
        </div>
        <div className="absolute inset-0 bg-black/[.65]"></div>
      </div>
      
      <div className="relative z-10 container py-12 md:py-16">
        <div className="flex justify-center mb-8">
            <Button asChild variant="outline" className="bg-white/10 text-white border-white/20 hover:bg-white/20">
                <Link href="/">
                <Home className="h-4 w-4 ml-2" />
                <span>الرئيسية</span>
                </Link>
            </Button>
        </div>
        <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl font-headline text-white">عن عبد العزيز</h2>
            <p className="max-w-2xl mx-auto mt-4 text-lg text-white/80">تعرف على الطفل الملهم وراء هذه القصص والإبداعات.</p>
            <div className="max-w-3xl mx-auto mt-8">
              <video
                ref={videoRef}
                src="/IMG_4505.MP4"
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-auto rounded-xl shadow-2xl"
              >
              </video>
              <div className="mt-4 flex justify-center gap-2">
                <Button onClick={handlePlayPause} variant="outline" size="icon" className="bg-white/10 text-white border-white/20 hover:bg-white/20">
                  {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
                  <span className="sr-only">{isPlaying ? 'Pause' : 'Play'}</span>
                </Button>
                <Button onClick={handleReplay} variant="outline" size="icon" className="bg-white/10 text-white border-white/20 hover:bg-white/20">
                  <RotateCcw className="h-5 w-5" />
                  <span className="sr-only">Replay</span>
                </Button>
                <Button onClick={handleMute} variant="outline" size="icon" className="bg-white/10 text-white border-white/20 hover:bg-white/20">
                  {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
                  <span className="sr-only">{isMuted ? 'Unmute' : 'Mute'}</span>
                </Button>
              </div>
            </div>
        </div>
        <div className="mt-12 max-w-4xl mx-auto space-y-10">
            {sections.map((section, index) => (
                <div key={index} className="flex items-start gap-6">
                    <div className="bg-white/10 text-white p-3 rounded-full">
                        <section.icon className="h-8 w-8" />
                    </div>
                    <div className="flex-1">
                        <h3 className="text-2xl font-bold font-headline text-white mb-2">{section.title}</h3>
                        <p className="text-lg text-white/80 leading-relaxed">{section.content}</p>
                    </div>
                </div>
            ))}

            <div className="grid md:grid-cols-2 gap-8 pt-6">
                <div className="flex items-start gap-6">
                    <div className="bg-white/10 text-white p-3 rounded-full">
                        <Languages className="h-8 w-8" />
                    </div>
                    <div className="flex-1">
                        <h3 className="text-2xl font-bold font-headline text-white mb-2">اللغات</h3>
                        <ul className="list-disc list-inside space-y-1 text-lg text-white/80">
                            <li>العربية</li>
                            <li>الإنجليزية</li>
                            <li>الإسبانية</li>
                        </ul>
                    </div>
                </div>

                <div className="flex items-start gap-6">
                    <div className="bg-white/10 text-white p-3 rounded-full">
                        <Swords className="h-8 w-8" />
                    </div>
                    <div className="flex-1">
                        <h3 className="text-2xl font-bold font-headline text-white mb-2">الرياضة</h3>
                        <p className="text-lg text-white/80 leading-relaxed">أحب ممارسة الرياضة، وألعب كرة القدم والتنس. كما أنني كابتن فريق كرة القدم في أكاديمية مافركس، وهو ما ساعدني على تنمية مهارات القيادة والعمل الجماعي.</p>
                    </div>
                </div>
            </div>
            <div className="flex items-start gap-6 pt-6">
                    <div className="bg-white/10 text-white p-3 rounded-full">
                        <BookOpen className="h-8 w-8" />
                    </div>
                    <div className="flex-1">
                        <h3 className="text-2xl font-bold font-headline text-white mb-2">التحصيل والصفات الشخصية</h3>
                        <p className="text-lg text-white/80 leading-relaxed">أنا طالب نشيط ومتفوق دراسيًا, أحب مساعدة الآخرين, وأسعى دائمًا إلى تطوير نفسي, وبذل جهدي لتحقيق التميز في دراستي وأنشطتي المختلفة.</p>
                    </div>
                </div>
        </div>
      </div>
    </div>
  );
}

    