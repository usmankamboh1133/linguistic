"use client";

import { useTranslations, useLocale } from "next-intl";
import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
    Plus,
    BookOpen,
    FileText,
    Hash,
    Users,
    Settings,
    MoreVertical,
    Edit,
    Trash2,
    ExternalLink,
    Loader2
} from "lucide-react";

export default function AdminStudioPage() {
    const t = useTranslations("common");
    const locale = useLocale();
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    // CRUD State
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [formType, setFormType] = useState<"course" | "root">("course");
    const [currentItem, setCurrentItem] = useState<any>(null);
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState<any>({});

    const [isLessonDialogOpen, setIsLessonDialogOpen] = useState(false);
    const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);
    const [courseLessons, setCourseLessons] = useState<any[]>([]);
    const [isLessonFormOpen, setIsLessonFormOpen] = useState(false);
    const [lessonFormData, setLessonFormData] = useState<any>({});
    const [editingLessonId, setEditingLessonId] = useState<string | null>(null);

    const fetchAdminStats = async () => {
        setLoading(true);
        try {
            const res = await fetch("/api/admin/stats");
            const result = await res.json();
            setData(result);
        } catch (err) {
            console.error("Failed to fetch admin stats", err);
        } finally {
            setLoading(false);
        }
    };

    const fetchCourseLessons = async (courseId: string) => {
        try {
            const res = await fetch(`/api/courses/${courseId}`);
            const data = await res.json();
            setCourseLessons(data.lessons || []);
        } catch (err) {
            console.error("Failed to fetch lessons", err);
        }
    };

    useEffect(() => {
        fetchAdminStats();
    }, []);

    const handleDelete = async (type: "course" | "root", id: string) => {
        if (!confirm(`Are you sure you want to delete this ${type}?`)) return;

        try {
            const res = await fetch(`/api/${type === "root" ? "roots" : "courses"}/${id}`, {
                method: "DELETE",
            });
            if (res.ok) {
                fetchAdminStats();
            } else {
                alert("Failed to delete");
            }
        } catch (err) {
            console.error("Delete failed", err);
        }
    };

    const handleOpenCreate = (type: "course" | "root") => {
        setFormType(type);
        setIsEditing(false);
        setCurrentItem(null);
        setFormData(type === "course" ? {
            title_en: "",
            title_ar: "",
            description_en: "",
            description_ar: "",
            level: "beginner",
            published: false,
            order: 0
        } : {
            rootArabic: "",
            transliteration: "",
            meanings_en: [],
            meanings_ar: []
        });
        setIsDialogOpen(true);
    };

    const handleOpenEdit = (type: "course" | "root", item: any) => {
        setFormType(type);
        setIsEditing(true);
        setCurrentItem(item);
        setFormData({ ...item });
        setIsDialogOpen(true);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const url = isEditing
            ? `/api/${formType === "root" ? "roots" : "courses"}/${currentItem._id}`
            : `/api/${formType === "root" ? "roots" : "courses"}`;

        try {
            const res = await fetch(url, {
                method: isEditing ? "PUT" : "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            if (res.ok) {
                setIsDialogOpen(false);
                fetchAdminStats();
            } else {
                const errData = await res.json();
                alert(errData.error || "Operation failed");
            }
        } catch (err) {
            console.error("Submit failed", err);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[calc(100vh-64px)]">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
            </div>
        );
    }

    if (!data || data.error) {
        return (
            <div className="container mx-auto px-4 py-8 text-center">
                <h1 className="text-2xl font-bold text-destructive">Unauthorized</h1>
                <p className="text-muted-foreground mt-2">You do not have permission to access the Content Studio.</p>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                <div>
                    <h1 className="text-4xl font-bold text-foreground">Content Studio</h1>
                    <p className="text-muted-foreground">Manage courses, lessons, and linguistic data</p>
                </div>
                <Button className="bg-primary gap-2" onClick={() => handleOpenCreate("course")}>
                    <Plus className="h-4 w-4" /> New Course
                </Button>
                <Button variant="outline" className="gap-2" onClick={() => handleOpenCreate("root")}>
                    <Plus className="h-4 w-4" /> New Root
                </Button>
            </div>

            <Tabs defaultValue="courses" className="space-y-6">
                <TabsList className="bg-primary/5 p-1 h-12">
                    <TabsTrigger value="courses" className="gap-2 px-6">
                        <BookOpen className="h-4 w-4" /> Courses ({data.stats.courses})
                    </TabsTrigger>
                    <TabsTrigger value="roots" className="gap-2 px-6">
                        <Hash className="h-4 w-4" /> Root Library ({data.stats.roots})
                    </TabsTrigger>
                    <TabsTrigger value="users" className="gap-2 px-6">
                        <Users className="h-4 w-4" /> Users ({data.stats.users})
                    </TabsTrigger>
                    <TabsTrigger value="analytics" className="gap-2 px-6">
                        <Settings className="h-4 w-4" /> Settings
                    </TabsTrigger>
                </TabsList>

                <TabsContent value="courses" className="space-y-4">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {data.courses.map((course: any) => (
                            <Card key={course._id} className="group overflow-hidden">
                                <div className="h-32 bg-primary/10 relative flex items-center justify-center">
                                    <BookOpen className="h-12 w-12 text-primary/30" />
                                    <Badge className="absolute top-2 right-2 bg-emerald-600">
                                        {course.published ? "Published" : "Draft"}
                                    </Badge>
                                </div>
                                <CardHeader>
                                    <CardTitle className="text-xl">
                                        {locale === "ar" ? course.title_ar : course.title_en}
                                    </CardTitle>
                                    <CardDescription>
                                        Level: {course.level} • Rank: {course.order}
                                    </CardDescription>
                                </CardHeader>
                                <CardFooter className="border-t bg-muted/20 p-4 flex justify-between">
                                    <Button variant="ghost" size="sm" className="gap-1" onClick={() => {
                                        setSelectedCourseId(course._id);
                                        fetchCourseLessons(course._id);
                                        setIsLessonDialogOpen(true);
                                    }}>
                                        <FileText className="h-4 w-4" /> Lessons
                                    </Button>
                                    <Button variant="ghost" size="sm" className="gap-1" onClick={() => handleOpenEdit("course", course)}>
                                        <Edit className="h-4 w-4" /> Edit
                                    </Button>
                                    <Button variant="ghost" size="sm" className="text-destructive gap-1" onClick={() => handleDelete("course", course._id)}>
                                        <Trash2 className="h-4 w-4" /> Delete
                                    </Button>
                                </CardFooter>
                            </Card>
                        ))}
                    </div>
                </TabsContent>

                <TabsContent value="roots">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between">
                            <div>
                                <CardTitle>Linguistic Roots Database</CardTitle>
                                <CardDescription>Total roots in system: {data.stats.roots}</CardDescription>
                            </div>
                            <div className="flex items-center gap-2">
                                <Input placeholder="Filter roots..." className="w-64" />
                                <Button variant="outline" size="icon"><MoreVertical className="h-4 w-4" /></Button>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="border rounded-lg overflow-hidden">
                                <table className="w-full text-sm">
                                    <thead className="bg-muted">
                                        <tr>
                                            <th className="px-4 py-3 text-left font-semibold">Root (Arabic)</th>
                                            <th className="px-4 py-3 text-left font-semibold">Transliteration</th>
                                            <th className="px-4 py-3 text-left font-semibold">Meanings</th>
                                            <th className="px-4 py-3 text-right font-semibold">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y">
                                        {data.roots.map((r: any) => (
                                            <tr key={r._id} className="hover:bg-muted/30">
                                                <td className="px-4 py-3 font-arabic text-xl">{r.rootArabic}</td>
                                                <td className="px-4 py-3 italic">{r.transliteration}</td>
                                                <td className="px-4 py-3">
                                                    {locale === "ar" ? r.meanings_ar.join(", ") : r.meanings_en.join(", ")}
                                                </td>
                                                <td className="px-4 py-3 text-right">
                                                    <div className="flex gap-2 justify-end">
                                                        <Button variant="ghost" size="icon" onClick={() => handleOpenEdit("root", r)}>
                                                            <Edit className="h-4 w-4" />
                                                        </Button>
                                                        <Button variant="ghost" size="icon" className="text-destructive" onClick={() => handleDelete("root", r._id)}>
                                                            <Trash2 className="h-4 w-4" />
                                                        </Button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>

            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogContent className="max-w-2xl">
                    <DialogHeader>
                        <DialogTitle>{isEditing ? "Edit" : "Create New"} {formType === "course" ? "Course" : "Root"}</DialogTitle>
                        <DialogDescription>
                            Enter the details for the {formType}. All fields are required.
                        </DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleSubmit} className="space-y-4 py-4">
                        {formType === "course" ? (
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Title (English)</label>
                                    <Input
                                        value={formData.title_en || ""}
                                        onChange={(e) => setFormData({ ...formData, title_en: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Title (Arabic)</label>
                                    <Input
                                        value={formData.title_ar || ""}
                                        onChange={(e) => setFormData({ ...formData, title_ar: e.target.value })}
                                        className="text-right"
                                        required
                                    />
                                </div>
                                <div className="col-span-2 space-y-2">
                                    <label className="text-sm font-medium">Description (English)</label>
                                    <textarea
                                        value={formData.description_en || ""}
                                        onChange={(e) => setFormData({ ...formData, description_en: e.target.value })}
                                        className="w-full min-h-[80px] p-2 rounded-md border text-sm"
                                        required
                                    />
                                </div>
                                <div className="col-span-2 space-y-2">
                                    <label className="text-sm font-medium">Description (Arabic)</label>
                                    <textarea
                                        value={formData.description_ar || ""}
                                        onChange={(e) => setFormData({ ...formData, description_ar: e.target.value })}
                                        className="w-full min-h-[80px] p-2 rounded-md border text-sm text-right font-arabic"
                                        required
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Level</label>
                                    <Select
                                        value={formData.level}
                                        onValueChange={(val) => setFormData({ ...formData, level: val })}
                                    >
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="beginner">Beginner</SelectItem>
                                            <SelectItem value="intermediate">Intermediate</SelectItem>
                                            <SelectItem value="advanced">Advanced</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Order</label>
                                    <Input
                                        type="number"
                                        value={formData.order || 0}
                                        onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) })}
                                    />
                                </div>
                                <div className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        checked={formData.published}
                                        onChange={(e) => setFormData({ ...formData, published: e.target.checked })}
                                        id="published"
                                    />
                                    <label htmlFor="published" className="text-sm font-medium cursor-pointer">Published</label>
                                </div>
                            </div>
                        ) : (
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Root (Arabic)</label>
                                    <Input
                                        value={formData.rootArabic || ""}
                                        onChange={(e) => setFormData({ ...formData, rootArabic: e.target.value })}
                                        className="text-right text-xl"
                                        required
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Transliteration</label>
                                    <Input
                                        value={formData.transliteration || ""}
                                        onChange={(e) => setFormData({ ...formData, transliteration: e.target.value })}
                                        className="italic"
                                        required
                                    />
                                </div>
                                <div className="col-span-2 space-y-2">
                                    <label className="text-sm font-medium">Meanings (English - comma separated)</label>
                                    <Input
                                        value={formData.meanings_en?.join(", ") || ""}
                                        onChange={(e) => setFormData({ ...formData, meanings_en: e.target.value.split(",").map(s => s.trim()) })}
                                        required
                                    />
                                </div>
                                <div className="col-span-2 space-y-2">
                                    <label className="text-sm font-medium">Meanings (Arabic - comma separated)</label>
                                    <Input
                                        value={formData.meanings_ar?.join(", ") || ""}
                                        onChange={(e) => setFormData({ ...formData, meanings_ar: e.target.value.split(",").map(s => s.trim()) })}
                                        className="text-right"
                                        required
                                    />
                                </div>
                            </div>
                        )}
                        <DialogFooter className="pt-4">
                            <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                            <Button type="submit">Save Changes</Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>

            {/* Lessons Management Dialog */}
            <Dialog open={isLessonDialogOpen} onOpenChange={setIsLessonDialogOpen}>
                <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle>Manage Lessons</DialogTitle>
                        <DialogDescription>Add, edit, or remove lessons for the selected course.</DialogDescription>
                    </DialogHeader>

                    <div className="space-y-4 py-4">
                        <div className="flex justify-between items-center">
                            <h3 className="font-bold">Course Lessons</h3>
                            <Button size="sm" onClick={() => {
                                setEditingLessonId(null);
                                setLessonFormData({
                                    courseId: selectedCourseId,
                                    title_en: "",
                                    title_ar: "",
                                    estimatedMinutes: 10,
                                    order: courseLessons.length,
                                    published: false,
                                    sections: []
                                });
                                setIsLessonFormOpen(true);
                            }}>
                                <Plus className="h-4 w-4 mr-2" /> Add Lesson
                            </Button>
                        </div>

                        <div className="border rounded-lg">
                            <table className="w-full text-sm">
                                <thead className="bg-muted">
                                    <tr>
                                        <th className="px-4 py-2 text-left">Order</th>
                                        <th className="px-4 py-2 text-left">Title</th>
                                        <th className="px-4 py-2 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y">
                                    {courseLessons.map((l: any) => (
                                        <tr key={l._id}>
                                            <td className="px-4 py-2">{l.order}</td>
                                            <td className="px-4 py-2 font-arabic">{l.title_ar} / {l.title_en}</td>
                                            <td className="px-4 py-2 text-right space-x-2">
                                                <Button variant="ghost" size="icon" onClick={() => {
                                                    setEditingLessonId(l._id);
                                                    setLessonFormData({ ...l });
                                                    setIsLessonFormOpen(true);
                                                }}>
                                                    <Edit className="h-4 w-4" />
                                                </Button>
                                                <Button variant="ghost" size="icon" className="text-destructive" onClick={async () => {
                                                    if (confirm("Delete lesson?")) {
                                                        await fetch(`/api/lessons/${l._id}`, { method: "DELETE" });
                                                        fetchCourseLessons(selectedCourseId!);
                                                    }
                                                }}>
                                                    <Trash2 className="h-4 w-4" />
                                                </Button>
                                            </td>
                                        </tr>
                                    ))}
                                    {courseLessons.length === 0 && (
                                        <tr><td colSpan={3} className="p-4 text-center text-muted-foreground">No lessons yet.</td></tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {isLessonFormOpen && (
                        <div className="border-t pt-4 space-y-4">
                            <h3 className="font-bold">{editingLessonId ? "Edit" : "New"} Lesson</h3>
                            <div className="grid grid-cols-2 gap-4">
                                <Input
                                    placeholder="Title (English)"
                                    value={lessonFormData.title_en}
                                    onChange={(e) => setLessonFormData({ ...lessonFormData, title_en: e.target.value })}
                                />
                                <Input
                                    placeholder="Title (Arabic)"
                                    value={lessonFormData.title_ar}
                                    onChange={(e) => setLessonFormData({ ...lessonFormData, title_ar: e.target.value })}
                                    className="text-right"
                                />
                                <Input
                                    type="number"
                                    placeholder="Minutes"
                                    value={lessonFormData.estimatedMinutes}
                                    onChange={(e) => setLessonFormData({ ...lessonFormData, estimatedMinutes: parseInt(e.target.value) })}
                                />
                                <div className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        checked={lessonFormData.published}
                                        onChange={(e) => setLessonFormData({ ...lessonFormData, published: e.target.checked })}
                                        id="lesson-published"
                                    />
                                    <label htmlFor="lesson-published" className="text-sm">Published</label>
                                </div>
                            </div>
                            <Button className="w-full" onClick={async () => {
                                const url = editingLessonId ? `/api/lessons/${editingLessonId}` : "/api/lessons";
                                await fetch(url, {
                                    method: editingLessonId ? "PUT" : "POST",
                                    headers: { "Content-Type": "application/json" },
                                    body: JSON.stringify(lessonFormData),
                                });
                                setIsLessonFormOpen(false);
                                fetchCourseLessons(selectedCourseId!);
                            }}>
                                Save Lesson
                            </Button>
                        </div>
                    )}
                </DialogContent>
            </Dialog>
        </div>
    );
}
