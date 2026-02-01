import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { User } from "../models/User";
import { Course } from "../models/Course";
import { Root } from "../models/Root";
import { WordForm } from "../models/WordForm";
import { Quiz } from "../models/Quiz";
import { Lesson } from "../models/Lesson";
import { UserProgress } from "../models/UserProgress";
import { UserVocab } from "../models/UserVocab";
import { Question } from "../models/Question";

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/quranic-linguistics";

async function connectDB() {
    if (mongoose.connection.readyState >= 1) return;
    await mongoose.connect(MONGODB_URI);
    console.log("Connected to MongoDB for seeding");
}

async function hashPassword(password: string): Promise<string> {
    return await bcrypt.hash(password, 12);
}


async function seedUsers() {
    const hashedPassword = await hashPassword("password123");

    await User.create([
        {
            name: "Admin User",
            email: "admin@example.com",
            passwordHash: hashedPassword,
            role: "admin",
            preferredLanguage: "en",
            studyGoalMinutes: 15,
            level: "advanced",
        },
        {
            name: "Student User",
            email: "student@example.com",
            passwordHash: hashedPassword,
            role: "student",
            preferredLanguage: "en",
            studyGoalMinutes: 10,
            level: "beginner",
        },
    ]);

    console.log("✅ Users seeded");
}

async function seedCourses() {
    const courses = await Course.create([
        {
            title_en: "Roots & Meaning",
            title_ar: "الجذور والمعاني",
            description_en:
                "Introduction to Arabic root system and semantic meaning extraction",
            description_ar: "مقدمة في نظام الجذور العربية واستخراج المعاني الدلالية",
            level: "beginner",
            tags: ["roots", "vocabulary", "semantics"],
            published: true,
            order: 1,
        },
        {
            title_en: "Morphology Basics",
            title_ar: "أساسيات الصرف",
            description_en: "Understanding patterns (awzan) and word derivation",
            description_ar: "فهم الأوزان واشتقاق الكلمات",
            level: "beginner",
            tags: ["morphology", "sarf", "patterns"],
            published: true,
            order: 2,
        },
        {
            title_en: "Verb Forms & Patterns",
            title_ar: "صيغ الأفعال والأوزان",
            description_en: "Master the ten common verb forms and their meanings",
            description_ar: "إتقان الصيغ العشر الشائعة للأفعال ومعانيها",
            level: "intermediate",
            tags: ["verbs", "morphology", "forms"],
            published: true,
            order: 3,
        },
        {
            title_en: "Syntax: Nominal vs Verbal Sentences",
            title_ar: "النحو: الجملة الاسمية والفعلية",
            description_en: "Understanding sentence structures in the Quran",
            description_ar: "فهم التراكيب الجملية في القرآن",
            level: "intermediate",
            tags: ["syntax", "nahw", "grammar"],
            published: true,
            order: 4,
        },
        {
            title_en: "Balāghah Foundations",
            title_ar: "أسس البلاغة",
            description_en: "Introduction to Quranic rhetoric and eloquence",
            description_ar: "مقدمة في البلاغة القرآنية والفصاحة",
            level: "advanced",
            tags: ["rhetoric", "balaghah", "eloquence"],
            published: true,
            order: 5,
        },
    ]);

    console.log("✅ Courses seeded");
    return courses;
}

async function seedRoots() {
    const roots = await Root.create([
        {
            rootArabic: "ك ت ب",
            transliteration: "k-t-b",
            meanings_en: ["write", "book", "prescribe", "decree"],
            meanings_ar: ["كتابة", "كتاب", "فرض", "قضاء"],
            semanticTags: ["writing", "knowledge", "decree"],
            notes_en: "One of the most common roots in the Quran",
            notes_ar: "من أكثر الجذور شيوعاً في القرآن",
        },
        {
            rootArabic: "ع ل م",
            transliteration: "ʿ-l-m",
            meanings_en: ["know", "knowledge", "learn", "teach"],
            meanings_ar: ["المعرفة", "العلم", "التعلم", "التعليم"],
            semanticTags: ["knowledge", "wisdom", "awareness"],
            notes_en: "Root emphasizing knowledge and awareness",
            notes_ar: "جذر يؤكد على المعرفة والوعي",
        },
        {
            rootArabic: "ق ر أ",
            transliteration: "q-r-ʾ",
            meanings_en: ["read", "recite", "gather", "collect"],
            meanings_ar: ["قراءة", "تلاوة", "جمع"],
            semanticTags: ["recitation", "reading", "gathering"],
            notes_en: "The root from which 'Quran' is derived",
            notes_ar: "الجذر الذي اشتق منه لفظ 'القرآن'",
        },
        {
            rootArabic: "س ج د",
            transliteration: "s-j-d",
            meanings_en: ["prostrate", "bow down", "worship"],
            meanings_ar: ["سجود", "ركوع", "عبادة"],
            semanticTags: ["worship", "submission", "prayer"],
        },
        {
            rootArabic: "ح م د",
            transliteration: "ḥ-m-d",
            meanings_en: ["praise", "thank", "commend"],
            meanings_ar: ["حمد", "شكر", "ثناء"],
            semanticTags: ["praise", "gratitude", "thanks"],
        },
    ]);

    console.log("✅ Roots seeded");
    return roots;
}

async function seedWordForms(roots: any[]) {
    const kitab = roots[0];
    await WordForm.create([
        {
            rootId: kitab._id,
            wordArabic: "كتاب",
            transliteration: "kitāb",
            pattern: "فِعَال",
            type: "noun",
            meanings_en: ["book", "scripture", "writing"],
            meanings_ar: ["كتاب", "مصحف"],
            examples: [
                {
                    surah: 2,
                    ayah: 2,
                    snippet_ar: "ذَٰلِكَ الْكِتَابُ لَا رَيْبَ ۛ فِيهِ",
                    snippet_en: "This is the Book about which there is no doubt",
                },
            ],
        },
        {
            rootId: kitab._id,
            wordArabic: "يكتب",
            transliteration: "yaktubu",
            pattern: "يَفْعُلُ",
            type: "verb",
            meanings_en: ["he writes", "to write"],
            meanings_ar: ["يكتب"],
            examples: [],
        },
    ]);

    console.log("✅ Word forms seeded");
}

async function seedQuizzes() {
    const quizzes = await Quiz.create([
        {
            title_en: "Placement Quiz",
            title_ar: "اختبار تحديد المستوى",
            topic: "mixed",
            level: "beginner",
            modeDefault: "exam",
            durationSeconds: 600,
            published: true,
        },
        {
            title_en: "Root Recognition Quiz",
            title_ar: "اختبار التعرف على الجذور",
            topic: "roots",
            level: "beginner",
            modeDefault: "practice",
            published: true,
        },
    ]);

    console.log("✅ Quizzes seeded");
    return quizzes;
}

async function seedProgress(users: any[], lessons: any[]) {
    const student = users.find(u => u.role === "student");
    if (!student) return;

    await UserProgress.create([
        {
            userId: student._id,
            lessonId: lessons[0]._id,
            completed: true,
            timeSpentSeconds: 600,
        },
    ]);
    console.log("✅ User progress seeded");
}

async function seedUserVocab(users: any[], wordForms: any[]) {
    const student = users.find(u => u.role === "student");
    if (!student) return;

    await UserVocab.create([
        {
            userId: student._id,
            wordFormId: wordForms[0]._id,
            masteryScore: 45,
            nextReviewAt: new Date(),
        },
        {
            userId: student._id,
            wordFormId: wordForms[1]._id,
            masteryScore: 20,
            nextReviewAt: new Date(Date.now() + 86400000), // Tomorrow
        },
    ]);
    console.log("✅ User vocabulary seeded");
}

async function seedQuestions(quizzes: any[]) {
    const rootQuiz = quizzes.find(q => q.topic === "roots");
    if (!rootQuiz) return;

    await Question.create([
        {
            quizId: rootQuiz._id,
            type: "mcq",
            prompt_en: "What is the primary meaning of the root ن ص ر ?",
            prompt_ar: "ما هو المعنى الأساسي للجذر ن ص ر ؟",
            options_en: ["Knowledge", "Help/Victory", "Praise", "Worship"],
            options_ar: ["العلم", "النصر/المساعدة", "الحمد", "العبادة"],
            correctAnswer: "1",
            explanation_en: "The root ن ص ر refers to aid, help, or victory.",
            explanation_ar: "الجذر ن ص ر يشير إلى العون أو النصر.",
            difficulty: 2,
        },
        {
            quizId: rootQuiz._id,
            type: "mcq",
            prompt_en: "Which of these is a derived form of the root ع ل م ?",
            prompt_ar: "أي من هذه مشتق من الجذر ع ل م ؟",
            options_en: ["Mu'allim (Teacher)", "Muslim (Muslim)", "Katib (Writer)"],
            options_ar: ["معلم", "مسلم", "كاتب"],
            correctAnswer: "0",
            explanation_en: "Mu'allim is the one who teaches.",
            explanation_ar: "المعلم هو من يقوم بالتعليم.",
            difficulty: 3,
        }
    ]);
    console.log("✅ Questions seeded");
}

async function main() {
    try {
        await connectDB();
        console.log("🌱 Starting database seeding...");

        // Clear existing data
        await User.deleteMany({});
        await Course.deleteMany({});
        await Root.deleteMany({});
        await WordForm.deleteMany({});
        await Quiz.deleteMany({});
        await Lesson.deleteMany({});
        await UserProgress.deleteMany({});
        await UserVocab.deleteMany({});
        await Question.deleteMany({});

        // Seed in order
        const users = await User.create([
            {
                name: "Admin User",
                email: "admin@example.com",
                passwordHash: await hashPassword("password123"),
                role: "admin",
                preferredLanguage: "en",
                studyGoalMinutes: 15,
                level: "advanced",
                streak: 5,
            },
            {
                name: "Student User",
                email: "student@example.com",
                passwordHash: await hashPassword("password123"),
                role: "student",
                preferredLanguage: "en",
                studyGoalMinutes: 10,
                level: "beginner",
                streak: 7,
            },
        ]);
        console.log("✅ Users seeded");

        const courses = await seedCourses();
        const roots = await seedRoots();
        const wordForms = await WordForm.create([
            {
                rootId: roots[0]._id,
                wordArabic: "كتاب",
                transliteration: "kitāb",
                pattern: "فِعَال",
                type: "noun",
                meanings_en: ["book", "scripture", "writing"],
                meanings_ar: ["كتاب", "مصحف"],
                examples: [
                    {
                        surah: 2,
                        ayah: 2,
                        snippet_ar: "ذَٰلِكَ الْكِتَابُ لَا رَيْبَ ۛ فِيهِ",
                        snippet_en: "This is the Book about which there is no doubt",
                    },
                ],
            },
            {
                rootId: roots[1]._id,
                wordArabic: "علم",
                transliteration: "ʿilm",
                pattern: "فِعْل",
                type: "noun",
                meanings_en: ["knowledge", "science"],
                meanings_ar: ["علم", "معرفة"],
                examples: [],
            },
        ]);
        console.log("✅ Word forms seeded");

        const quizzes = await seedQuizzes();
        const lessons = await Lesson.create([
            {
                courseId: courses[0]._id,
                title_en: "Understanding Arabic Roots",
                title_ar: "فهم الجذور العربية",
                sections: [
                    {
                        heading_en: "Introduction",
                        heading_ar: "مقدمة",
                        content_en: "Every Arabic word fundamentally grows from a 3-letter building block called a 'Root'.",
                        content_ar: "كل كلمة عربية تنمو أساساً من لبنة مكونة من 3 أحرف تسمى 'الجذر'.",
                        examples: ["K-T-B (Writing)"]
                    }
                ],
                estimatedMinutes: 10,
                order: 1,
                published: true,
            }
        ]);
        console.log("✅ Lessons seeded");

        await seedProgress(users, lessons);
        await seedUserVocab(users, wordForms);
        await seedQuestions(quizzes);

        console.log("🎉 Database seeded successfully!");
        process.exit(0);
    } catch (error) {
        console.error("❌ Seeding failed:", error);
        process.exit(1);
    }
}

main();
