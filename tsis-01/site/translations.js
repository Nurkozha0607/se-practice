"use strict";
const translations = {
  en: {
    title:"Nurkozha Kadyrbek — Code & Sport", description:"Nurkozha Kadyrbek — Information Systems student, aspiring Python developer and table tennis athlete.", skip:"Skip to content", brand:"CODE / SPORT", navLabel:"Main navigation", language:"Language",
    home:"Home", education:"Education", skills:"Skills", achievements:"Achievements", goals:"Interests & goals", contact:"Contact", privacy:"Privacy",
    heroTag:"INFORMATION SYSTEMS · KBTU", firstName:"Nurkozha", lastName:"Kadyrbek", intro:"I bring the discipline of table tennis to my learning in software development. My goal is to become a Python developer.", explore:"Explore my profile", artTag:"PRECISION · PROGRESS", ticker:"CODE / SPORT / LEARNING / DISCIPLINE",
    currentEducation:"Current education", previousEducation:"Previous education", major:"Information Systems", skillIntro:"Technologies I am learning and practising.", searchLabel:"Find a skill", searchPlaceholder:"e.g. Python", search:"Search", reset:"Show all",
    worldSkills:"Participant", sportTitle:"Table tennis", sportAchievement:"International Master of Sport in table tennis", hobbyText:"My sport and a source of motivation to keep improving.", careerLabel:"Next goal", career:"Python developer", careerText:"Build practical software and continue developing my programming skills.", contactText:"Explore my public GitHub profile.", github:"Open GitHub profile",
    privacyText:"This static website does not request accounts or collect personal information through its own forms. Skill searches run locally in your browser. The hosting provider and external websites may have their own privacy policies.", backTop:"Back to top ↑",
    empty:"Enter a skill name.", noResults:"No skills match your search.", count:"Matching skills: {count}.", all:"All skills shown."
  },
  kk: {
    title:"Нұрқожа Қадырбек — Код және спорт", description:"Нұрқожа Қадырбек — ақпараттық жүйелер студенті, болашақ Python әзірлеушісі және үстел теннисі спортшысы.", skip:"Негізгі мазмұнға өту", brand:"КОД / СПОРТ", navLabel:"Негізгі навигация", language:"Тіл",
    home:"Басты бет", education:"Білім", skills:"Дағдылар", achievements:"Жетістіктер", goals:"Қызығушылықтар мен мақсаттар", contact:"Байланыс", privacy:"Құпиялылық",
    heroTag:"АҚПАРАТТЫҚ ЖҮЙЕЛЕР · ҚБТУ", firstName:"Нұрқожа", lastName:"Қадырбек", intro:"Үстел теннисінен үйренген тәртіпті бағдарламалауды меңгеруде қолданамын. Мақсатым — Python әзірлеушісі болу.", explore:"Профилімді қарау", artTag:"ДӘЛДІК · ДАМУ", ticker:"КОД / СПОРТ / БІЛІМ / ТӘРТІП",
    currentEducation:"Қазіргі білімім", previousEducation:"Алдыңғы оқу орным", major:"Ақпараттық жүйелер", skillIntro:"Үйреніп, тәжірибеде қолданып жүрген технологиялар.", searchLabel:"Дағдыны іздеу", searchPlaceholder:"мысалы, Python", search:"Іздеу", reset:"Барлығын көрсету",
    worldSkills:"Қатысушы", sportTitle:"Үстел теннисі", sportAchievement:"Үстел теннисінен халықаралық дәрежедегі спорт шебері", hobbyText:"Өзімді үнемі жетілдіруге ынталандыратын спорт түрі.", careerLabel:"Келесі мақсат", career:"Python әзірлеушісі", careerText:"Пайдалы бағдарламалар жасап, бағдарламалау дағдыларымды дамыту.", contactText:"GitHub-тағы ашық профилімді қараңыз.", github:"GitHub профилін ашу",
    privacyText:"Бұл статикалық сайт тіркелуді талап етпейді және өз нысандары арқылы жеке деректерді жинамайды. Дағдыларды іздеу браузеріңізде орындалады. Хостинг провайдері мен сыртқы сайттардың өз құпиялылық саясаты болуы мүмкін.", backTop:"Жоғарыға ↑",
    empty:"Дағды атауын енгізіңіз.", noResults:"Іздеуге сәйкес дағдылар табылмады.", count:"Табылған дағдылар: {count}.", all:"Барлық дағдылар көрсетілді."
  },
  ru: {
    title:"Нуркожа Кадырбек — Код и спорт", description:"Нуркожа Кадырбек — студент информационных систем, будущий Python-разработчик и спортсмен по настольному теннису.", skip:"Перейти к содержанию", brand:"КОД / СПОРТ", navLabel:"Основная навигация", language:"Язык",
    home:"Главная", education:"Образование", skills:"Навыки", achievements:"Достижения", goals:"Интересы и цели", contact:"Контакты", privacy:"Конфиденциальность",
    heroTag:"ИНФОРМАЦИОННЫЕ СИСТЕМЫ · КБТУ", firstName:"Нуркожа", lastName:"Кадырбек", intro:"Дисциплина, которую я приобрёл в настольном теннисе, помогает мне изучать разработку программного обеспечения. Моя цель — стать Python-разработчиком.", explore:"Посмотреть профиль", artTag:"ТОЧНОСТЬ · РАЗВИТИЕ", ticker:"КОД / СПОРТ / УЧЁБА / ДИСЦИПЛИНА",
    currentEducation:"Текущее образование", previousEducation:"Предыдущее учебное заведение", major:"Информационные системы", skillIntro:"Технологии, которые я изучаю и применяю на практике.", searchLabel:"Найти навык", searchPlaceholder:"например, Python", search:"Поиск", reset:"Показать все",
    worldSkills:"Участник", sportTitle:"Настольный теннис", sportAchievement:"Мастер спорта международного класса по настольному теннису", hobbyText:"Мой вид спорта и мотивация постоянно совершенствоваться.", careerLabel:"Следующая цель", career:"Python-разработчик", careerText:"Создавать полезные программы и развивать навыки программирования.", contactText:"Посмотрите мой открытый профиль на GitHub.", github:"Открыть профиль GitHub",
    privacyText:"Этот статический сайт не требует регистрации и не собирает персональные данные через собственные формы. Поиск навыков выполняется локально в браузере. У хостинга и внешних сайтов могут быть собственные политики конфиденциальности.", backTop:"Наверх ↑",
    empty:"Введите название навыка.", noResults:"Подходящие навыки не найдены.", count:"Найдено навыков: {count}.", all:"Показаны все навыки."
  }
};
