import { useState, useRef, useEffect } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { useReactToPrint } from "react-to-print";
import { Link } from "wouter";
import { ArrowLeft, Plus, Trash2, Download, LayoutTemplate, Sparkles, Loader2, Save } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertResumeSchema, type InsertResume } from "@shared/schema";
import { useCreateResume } from "@/hooks/use-resumes";
import { ResumePreview } from "@/components/ResumePreview";
import { AiButton } from "@/components/AiButton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

// Initial empty state for the form
const defaultValues: InsertResume = {
  personalInfo: {
    fullName: "",
    email: "",
    phone: "",
    location: "",
    linkedin: "",
    portfolio: "",
  },
  summary: "",
  experience: [],
  education: [],
  skills: [],
};

export default function Builder() {
  const { toast } = useToast();
  const createResume = useCreateResume();
  const resumeRef = useRef<HTMLDivElement>(null);

  // Hook Form Setup
  const form = useForm<InsertResume>({
    resolver: zodResolver(insertResumeSchema),
    defaultValues,
    mode: "onChange",
  });

  const { register, control, watch, setValue, formState: { errors } } = form;
  const formData = watch(); // Watch all form changes for real-time preview

  // Field Arrays for dynamic sections
  const { fields: expFields, append: appendExp, remove: removeExp } = useFieldArray({
    control,
    name: "experience",
  });

  const { fields: eduFields, append: appendEdu, remove: removeEdu } = useFieldArray({
    control,
    name: "education",
  });

  // PDF Printing
  const handlePrint = useReactToPrint({
    contentRef: resumeRef,
    documentTitle: `${formData.personalInfo.fullName || 'Resume'}_FreeAIResumeBuilder`,
  });

  // Save functionality
  const handleSave = async (data: InsertResume) => {
    try {
      await createResume.mutateAsync(data);
      toast({
        title: "Resume saved!",
        description: "Your resume has been saved to your account.",
      });
    } catch (error) {
      toast({
        title: "Error saving",
        description: "There was a problem saving your resume.",
        variant: "destructive",
      });
    }
  };

  // Add initial fields if empty
  useEffect(() => {
    if (expFields.length === 0) appendExp({ company: "", position: "", startDate: "", endDate: "", description: "" });
    if (eduFields.length === 0) appendEdu({ school: "", degree: "", graduationDate: "" });
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Builder Header */}
      <header className="bg-white border-b h-16 sticky top-0 z-40 px-6 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-4">
          <Link href="/">
            <Button variant="ghost" size="sm" className="gap-2 text-slate-500 hover:text-slate-900">
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>
          </Link>
          <div className="h-6 w-px bg-slate-200" />
          <span className="font-semibold text-slate-900">Untitled Resume</span>
        </div>
        
        <div className="flex items-center gap-3">
          <Button 
            variant="outline" 
            onClick={() => handleSave(form.getValues())}
            disabled={createResume.isPending}
            className="gap-2"
          >
            {createResume.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            Save
          </Button>
          
          <Button 
            onClick={() => handlePrint()} 
            className="bg-primary hover:bg-primary/90 text-white gap-2 shadow-lg shadow-primary/20"
          >
            <Download className="w-4 h-4" />
            Download PDF
          </Button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* LEFT PANEL: Editor Form */}
        <div className="w-full lg:w-[45%] xl:w-[40%] bg-white border-r overflow-y-auto">
          <div className="p-6 pb-24">
            <div className="mb-6">
              <h2 className="text-2xl font-bold font-display text-slate-900">Resume Editor</h2>
              <p className="text-slate-500 text-sm">Fill in your details to generate your resume.</p>
            </div>

            <Tabs defaultValue="personal" className="w-full">
              <TabsList className="w-full justify-start h-auto p-1 bg-slate-100 mb-6 flex-wrap gap-1">
                <TabsTrigger value="personal" className="flex-1 min-w-[100px]">Personal</TabsTrigger>
                <TabsTrigger value="experience" className="flex-1 min-w-[100px]">Experience</TabsTrigger>
                <TabsTrigger value="education" className="flex-1 min-w-[100px]">Education</TabsTrigger>
                <TabsTrigger value="skills" className="flex-1 min-w-[100px]">Skills</TabsTrigger>
                <TabsTrigger value="summary" className="flex-1 min-w-[100px]">Summary</TabsTrigger>
              </TabsList>

              {/* PERSONAL INFO TAB */}
              <TabsContent value="personal" className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
                <Card>
                  <CardHeader>
                    <CardTitle>Personal Information</CardTitle>
                    <CardDescription>How recruiters can reach you.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Full Name</Label>
                        <Input {...register("personalInfo.fullName")} placeholder="Jane Doe" />
                      </div>
                      <div className="space-y-2">
                        <Label>Job Title</Label>
                        <Input placeholder="Software Engineer" />
                      </div>
                      <div className="space-y-2">
                        <Label>Email</Label>
                        <Input {...register("personalInfo.email")} placeholder="jane@example.com" />
                      </div>
                      <div className="space-y-2">
                        <Label>Phone</Label>
                        <Input {...register("personalInfo.phone")} placeholder="+1 (555) 000-0000" />
                      </div>
                      <div className="space-y-2">
                        <Label>Location</Label>
                        <Input {...register("personalInfo.location")} placeholder="San Francisco, CA" />
                      </div>
                      <div className="space-y-2">
                        <Label>LinkedIn URL</Label>
                        <Input {...register("personalInfo.linkedin")} placeholder="linkedin.com/in/jane" />
                      </div>
                      <div className="space-y-2 md:col-span-2">
                        <Label>Portfolio / Website</Label>
                        <Input {...register("personalInfo.portfolio")} placeholder="janedoe.com" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* EXPERIENCE TAB */}
              <TabsContent value="experience" className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-semibold text-lg">Work Experience</h3>
                  <Button variant="outline" size="sm" onClick={() => appendExp({ company: "", position: "", startDate: "", endDate: "", description: "" })}>
                    <Plus className="w-4 h-4 mr-2" /> Add Position
                  </Button>
                </div>
                
                {expFields.map((field, index) => (
                  <Card key={field.id} className="relative group">
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-red-500 hover:bg-red-50" onClick={() => removeExp(index)}>
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                    <CardContent className="p-6 space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label>Job Title</Label>
                          <Input {...register(`experience.${index}.position`)} placeholder="Senior Developer" />
                        </div>
                        <div className="space-y-2">
                          <Label>Company</Label>
                          <Input {...register(`experience.${index}.company`)} placeholder="Acme Corp" />
                        </div>
                        <div className="space-y-2">
                          <Label>Start Date</Label>
                          <Input {...register(`experience.${index}.startDate`)} placeholder="Jan 2020" />
                        </div>
                        <div className="space-y-2">
                          <Label>End Date</Label>
                          <Input {...register(`experience.${index}.endDate`)} placeholder="Present" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <Label>Description</Label>
                          <AiButton 
                            type="experience"
                            context={watch(`experience.${index}.description`)}
                            onGenerate={(content) => setValue(`experience.${index}.description`, content)}
                          />
                        </div>
                        <Textarea 
                          {...register(`experience.${index}.description`)} 
                          placeholder="• Led a team of 5 engineers..."
                          className="min-h-[120px]"
                        />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>

              {/* EDUCATION TAB */}
              <TabsContent value="education" className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-semibold text-lg">Education</h3>
                  <Button variant="outline" size="sm" onClick={() => appendEdu({ school: "", degree: "", graduationDate: "" })}>
                    <Plus className="w-4 h-4 mr-2" /> Add Education
                  </Button>
                </div>

                {eduFields.map((field, index) => (
                  <Card key={field.id} className="relative group">
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-red-500 hover:bg-red-50" onClick={() => removeEdu(index)}>
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                    <CardContent className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>School / University</Label>
                        <Input {...register(`education.${index}.school`)} placeholder="Stanford University" />
                      </div>
                      <div className="space-y-2">
                        <Label>Degree</Label>
                        <Input {...register(`education.${index}.degree`)} placeholder="B.S. Computer Science" />
                      </div>
                      <div className="space-y-2 md:col-span-2">
                        <Label>Graduation Date</Label>
                        <Input {...register(`education.${index}.graduationDate`)} placeholder="May 2019" />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>

              {/* SKILLS TAB */}
              <TabsContent value="skills" className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
                <Card>
                  <CardHeader>
                    <CardTitle>Skills</CardTitle>
                    <CardDescription>Add relevant skills to highlight your expertise.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <Label>Skills (Comma separated)</Label>
                        <AiButton 
                          type="skills"
                          context={watch("experience")?.map(e => e.description).join(" ") || "Software engineering skills"}
                          onGenerate={(content) => {
                            // Convert comma string to array
                            const skillArray = content.split(",").map(s => s.trim());
                            setValue("skills", skillArray);
                          }}
                        />
                      </div>
                      <Textarea 
                        placeholder="React, TypeScript, Node.js, Project Management..." 
                        value={watch("skills")?.join(", ")}
                        onChange={(e) => setValue("skills", e.target.value.split(",").map(s => s.trim()))}
                        className="min-h-[100px]"
                      />
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* SUMMARY TAB */}
              <TabsContent value="summary" className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
                <Card>
                  <CardHeader>
                    <CardTitle>Professional Summary</CardTitle>
                    <CardDescription>A brief overview of your career and goals.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <Label>Summary</Label>
                        <AiButton 
                          type="summary"
                          context={JSON.stringify(watch("experience"))}
                          onGenerate={(content) => setValue("summary", content)}
                        />
                      </div>
                      <Textarea 
                        {...register("summary")} 
                        placeholder="Experienced software engineer with a passion for building scalable applications..."
                        className="min-h-[200px]"
                      />
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>

        {/* RIGHT PANEL: Live Preview */}
        <div className="flex-1 bg-slate-100 overflow-y-auto flex items-start justify-center p-8 lg:p-12 relative">
          <div className="sticky top-8 scale-[0.85] lg:scale-100 origin-top transition-transform">
             <div className="shadow-2xl">
               <ResumePreview 
                 data={formData} 
                 forwardedRef={resumeRef}
               />
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
