"use client";

import React, { useState } from "react";
import { Eye, Plus, Printer, Trash2 } from "lucide-react";
import { DashboardShell } from "@/components/layout";
import {
  Badge,
  Button,
  FormField,
  Input,
  Modal,
  Select,
  Tabs,
  Textarea,
} from "@/components/ui";
import { usePortalState } from "@/context/PortalStateContext";
import type {
  CandidateProfile,
  ResumeEducation,
  ResumeExperience,
  ResumeProject,
  ResumeSkill,
} from "@/types";

interface CandidateResumeBuilderClientProps {
  initialProfile: CandidateProfile;
}

type BuilderTab = "summary" | "experience" | "projects" | "education" | "skills";

export function CandidateResumeBuilderClient({
  initialProfile,
}: CandidateResumeBuilderClientProps) {
  const { showToast } = usePortalState();
  const [activeTab, setActiveTab] = useState<BuilderTab>("summary");
  const [previewOpen, setPreviewOpen] = useState(false);

  const [headline, setHeadline] = useState(initialProfile.headline);
  const [summary, setSummary] = useState(initialProfile.summary);
  const [experiences, setExperiences] = useState<ResumeExperience[]>(
    initialProfile.experiences
  );
  const [projects, setProjects] = useState<ResumeProject[]>(
    initialProfile.projects
  );
  const [education, setEducation] = useState<ResumeEducation[]>(
    initialProfile.education
  );
  const [skills, setSkills] = useState<ResumeSkill[]>(
    initialProfile.skillRecords
  );

  // Quick Add states
  const [expTitle, setExpTitle] = useState("");
  const [expCompany, setExpCompany] = useState("");
  const [expDates, setExpDates] = useState("");
  const [expDesc, setExpDesc] = useState("");

  const [projTitle, setProjTitle] = useState("");
  const [projRole, setProjRole] = useState("");
  const [projDesc, setProjDesc] = useState("");

  const [eduDegree, setEduDegree] = useState("");
  const [eduSchool, setEduSchool] = useState("");
  const [eduYear, setEduYear] = useState("2025");

  const [newSkillName, setNewSkillName] = useState("");
  const [newSkillLevel, setNewSkillLevel] =
    useState<ResumeSkill["level"]>("Intermediate");

  const addExperience = (e: React.FormEvent) => {
    e.preventDefault();
    if (!expTitle.trim() || !expCompany.trim()) {
      showToast("Job title and company name are required.", "warning");
      return;
    }
    setExperiences((prev) => [
      {
        id: `exp-${Date.now()}`,
        title: expTitle.trim(),
        company: expCompany.trim(),
        location: "India",
        startDate: expDates.trim() || "2025",
        endDate: "Present",
        isCurrent: true,
        description:
          expDesc.trim() || "Key contributor shipping measurable product impact.",
      },
      ...prev,
    ]);
    setExpTitle("");
    setExpCompany("");
    setExpDates("");
    setExpDesc("");
    showToast("Work experience entry added.", "success");
  };

  const addProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!projTitle.trim()) {
      showToast("Project title is required.", "warning");
      return;
    }
    setProjects((prev) => [
      {
        id: `proj-${Date.now()}`,
        title: projTitle.trim(),
        role: projRole.trim() || "Contributor",
        startDate: "2026",
        endDate: "Present",
        isOngoing: true,
        description:
          projDesc.trim() ||
          "Built responsive workflow and tested end-to-end usability.",
      },
      ...prev,
    ]);
    setProjTitle("");
    setProjRole("");
    setProjDesc("");
    showToast("Project added to ATS resume.", "success");
  };

  const addEducation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!eduDegree.trim() || !eduSchool.trim()) {
      showToast("Degree and institution are required.", "warning");
      return;
    }
    setEducation((prev) => [
      ...prev,
      {
        id: `edu-${Date.now()}`,
        degree: eduDegree.trim(),
        field: "Specialization",
        institution: eduSchool.trim(),
        location: "India",
        year: eduYear.trim() || "2025",
      },
    ]);
    setEduDegree("");
    setEduSchool("");
    showToast("Education added.", "success");
  };

  const addSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSkillName.trim()) return;
    setSkills((prev) => [
      ...prev,
      {
        id: `sk-${Date.now()}`,
        name: newSkillName.trim(),
        yearsLabel: "1+ Year",
        level: newSkillLevel,
      },
    ]);
    setNewSkillName("");
    showToast("Skill added to resume.", "success");
  };

  return (
    <DashboardShell
      role="candidate"
      title="ATS Resume Builder"
      subtitle="Craft a single-column, recruiter-readable Indian CV with structured experience and project metrics."
      headerActions={
        <Button variant="primary" size="sm" pill onClick={() => setPreviewOpen(true)}>
          <Eye className="h-3.5 w-3.5" />
          Live ATS Preview
        </Button>
      }
    >
      <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-card sm:p-6">
        <Tabs
          items={[
            { id: "summary", label: "Summary" },
            { id: "experience", label: "Experience", count: experiences.length },
            { id: "projects", label: "Projects", count: projects.length },
            { id: "education", label: "Education", count: education.length },
            { id: "skills", label: "Skills", count: skills.length },
          ]}
          activeId={activeTab}
          onChange={(id) => setActiveTab(id as BuilderTab)}
        />

        <div className="mt-6">
          {activeTab === "summary" && (
            <div className="space-y-4">
              <FormField label="Resume Headline" htmlFor="rb-headline">
                <Input
                  id="rb-headline"
                  value={headline}
                  onChange={(e) => setHeadline(e.target.value)}
                />
              </FormField>
              <FormField label="Career Summary" htmlFor="rb-summary">
                <Textarea
                  id="rb-summary"
                  rows={5}
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                />
              </FormField>
              <Button
                variant="emerald"
                pill
                onClick={() =>
                  showToast("Resume summary updated in demo builder.", "success")
                }
              >
                Save Summary Draft
              </Button>
            </div>
          )}

          {activeTab === "experience" && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="space-y-3 lg:col-span-7">
                {experiences.map((exp) => (
                  <div
                    key={exp.id}
                    className="flex items-start justify-between gap-3 rounded-2xl border border-slate-200/75 bg-slate-50/75 p-4"
                  >
                    <div>
                      <p className="font-heading text-sm font-bold text-slate-900">
                        {exp.title}
                      </p>
                      <p className="text-xs font-semibold text-blue-700">
                        {exp.company} · {exp.startDate} – {exp.endDate}
                      </p>
                      <p className="mt-1.5 text-xs text-slate-600">
                        {exp.description}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setExperiences((prev) =>
                          prev.filter((item) => item.id !== exp.id)
                        )
                      }
                      aria-label={`Remove ${exp.title}`}
                      className="text-rose-500 hover:text-rose-700 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>

              <form
                onSubmit={addExperience}
                className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 lg:col-span-5"
              >
                <h3 className="font-heading text-sm font-bold text-slate-900">
                  Add Experience
                </h3>
                <Input
                  value={expTitle}
                  onChange={(e) => setExpTitle(e.target.value)}
                  placeholder="Role Title (e.g., Frontend Engineer)"
                />
                <Input
                  value={expCompany}
                  onChange={(e) => setExpCompany(e.target.value)}
                  placeholder="Company Name"
                />
                <Input
                  value={expDates}
                  onChange={(e) => setExpDates(e.target.value)}
                  placeholder="Start Year / Month"
                />
                <Textarea
                  rows={3}
                  value={expDesc}
                  onChange={(e) => setExpDesc(e.target.value)}
                  placeholder="Key impact or technologies used..."
                />
                <Button type="submit" variant="primary" size="sm" fullWidth pill>
                  <Plus className="h-3.5 w-3.5" />
                  Add Experience
                </Button>
              </form>
            </div>
          )}

          {activeTab === "projects" && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="space-y-3 lg:col-span-7">
                {projects.map((proj) => (
                  <div
                    key={proj.id}
                    className="flex items-start justify-between gap-3 rounded-2xl border border-slate-200/75 bg-slate-50/75 p-4"
                  >
                    <div>
                      <p className="font-heading text-sm font-bold text-slate-900">
                        {proj.title}
                      </p>
                      <p className="text-xs font-semibold text-emerald-700">
                        {proj.role}
                      </p>
                      <p className="mt-1.5 text-xs text-slate-600">
                        {proj.description}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setProjects((prev) =>
                          prev.filter((item) => item.id !== proj.id)
                        )
                      }
                      aria-label={`Remove ${proj.title}`}
                      className="text-rose-500 hover:text-rose-700 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>

              <form
                onSubmit={addProject}
                className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 lg:col-span-5"
              >
                <h3 className="font-heading text-sm font-bold text-slate-900">
                  Add Key Project
                </h3>
                <Input
                  value={projTitle}
                  onChange={(e) => setProjTitle(e.target.value)}
                  placeholder="Project Title"
                />
                <Input
                  value={projRole}
                  onChange={(e) => setProjRole(e.target.value)}
                  placeholder="Your Role / Tech Stack"
                />
                <Textarea
                  rows={3}
                  value={projDesc}
                  onChange={(e) => setProjDesc(e.target.value)}
                  placeholder="Problem solved and measurable metric..."
                />
                <Button type="submit" variant="primary" size="sm" fullWidth pill>
                  <Plus className="h-3.5 w-3.5" />
                  Add Project
                </Button>
              </form>
            </div>
          )}

          {activeTab === "education" && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="space-y-3 lg:col-span-7">
                {education.map((edu) => (
                  <div
                    key={edu.id}
                    className="flex items-start justify-between gap-3 rounded-2xl border border-slate-200/75 bg-slate-50/75 p-4"
                  >
                    <div>
                      <p className="font-heading text-sm font-bold text-slate-900">
                        {edu.degree}
                      </p>
                      <p className="text-xs text-slate-600">
                        {edu.institution} · {edu.year}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setEducation((prev) =>
                          prev.filter((item) => item.id !== edu.id)
                        )
                      }
                      aria-label={`Remove ${edu.degree}`}
                      className="text-rose-500 hover:text-rose-700 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>

              <form
                onSubmit={addEducation}
                className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 lg:col-span-5"
              >
                <h3 className="font-heading text-sm font-bold text-slate-900">
                  Add Education
                </h3>
                <Input
                  value={eduDegree}
                  onChange={(e) => setEduDegree(e.target.value)}
                  placeholder="Degree (e.g., B.Tech Computer Science)"
                />
                <Input
                  value={eduSchool}
                  onChange={(e) => setEduSchool(e.target.value)}
                  placeholder="University / Institute"
                />
                <Input
                  value={eduYear}
                  onChange={(e) => setEduYear(e.target.value)}
                  placeholder="Graduation Year"
                />
                <Button type="submit" variant="primary" size="sm" fullWidth pill>
                  <Plus className="h-3.5 w-3.5" />
                  Add Education
                </Button>
              </form>
            </div>
          )}

          {activeTab === "skills" && (
            <div className="space-y-5">
              <form
                onSubmit={addSkill}
                className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:flex-row"
              >
                <div className="flex-1">
                  <Input
                    value={newSkillName}
                    onChange={(e) => setNewSkillName(e.target.value)}
                    placeholder="Add skill (e.g., GraphQL, FastAPI, Docker)..."
                  />
                </div>
                <div className="w-full sm:w-44">
                  <Select
                    value={newSkillLevel}
                    onChange={(e) =>
                      setNewSkillLevel(e.target.value as ResumeSkill["level"])
                    }
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                    <option value="Expert">Expert</option>
                  </Select>
                </div>
                <Button type="submit" variant="primary" pill>
                  <Plus className="h-4 w-4" />
                  Add Skill
                </Button>
              </form>

              <div className="flex flex-wrap gap-2.5">
                {skills.map((sk) => (
                  <span
                    key={sk.id}
                    className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1.5 text-xs font-semibold text-blue-800"
                  >
                    <span>
                      {sk.name} · {sk.level}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setSkills((prev) =>
                          prev.filter((item) => item.id !== sk.id)
                        )
                      }
                      aria-label={`Remove ${sk.name}`}
                      className="text-blue-500 hover:text-rose-600 cursor-pointer"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Live ATS Resume Modal */}
      <Modal
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
        title="ATS Single-Column Resume Preview"
        subtitle={`${initialProfile.fullName} · ${initialProfile.location}`}
        size="lg"
        footer={
          <>
            <Button variant="ghost" onClick={() => setPreviewOpen(false)}>
              Close
            </Button>
            <Button
              variant="emerald"
              pill
              onClick={() => {
                if (typeof window !== "undefined") window.print();
              }}
            >
              <Printer className="h-4 w-4" />
              Print / Save PDF
            </Button>
          </>
        }
      >
        <div className="space-y-5 text-sm text-slate-800">
          <div className="border-b border-slate-200 pb-4">
            <h4 className="font-heading text-xl font-extrabold text-slate-900">
              {initialProfile.fullName}
            </h4>
            <p className="font-semibold text-blue-700">{headline}</p>
            <p className="mt-1 text-xs text-slate-500">
              {initialProfile.email} · {initialProfile.phone} ·{" "}
              {initialProfile.location}
            </p>
          </div>

          <div>
            <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Summary
            </h5>
            <p className="mt-1 text-xs leading-relaxed text-slate-700 sm:text-sm">
              {summary}
            </p>
          </div>

          <div>
            <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Core Skills
            </h5>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {skills.map((sk) => (
                <Badge key={sk.id} variant="slate">
                  {sk.name}
                </Badge>
              ))}
            </div>
          </div>

          <div>
            <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Experience
            </h5>
            <div className="mt-2 space-y-3">
              {experiences.map((exp) => (
                <div key={exp.id}>
                  <p className="font-bold text-slate-900">
                    {exp.title} — {exp.company}
                  </p>
                  <p className="text-xs text-slate-500">
                    {exp.startDate} – {exp.endDate}
                  </p>
                  <p className="mt-1 text-xs text-slate-700">
                    {exp.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Projects
            </h5>
            <div className="mt-2 space-y-2">
              {projects.map((p) => (
                <div key={p.id}>
                  <p className="font-bold text-slate-900">
                    {p.title} ({p.role})
                  </p>
                  <p className="text-xs text-slate-700">{p.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Education
            </h5>
            {education.map((ed) => (
              <p key={ed.id} className="mt-1 text-xs text-slate-700">
                <span className="font-bold text-slate-900">{ed.degree}</span> ·{" "}
                {ed.institution} ({ed.year})
              </p>
            ))}
          </div>
        </div>
      </Modal>
    </DashboardShell>
  );
}
