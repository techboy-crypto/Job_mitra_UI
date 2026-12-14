"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  Download,
  FileText,
  Star,
  Trash2,
  UploadCloud,
} from "lucide-react";
import { DashboardShell } from "@/components/layout";
import {
  Badge,
  Button,
  ButtonLink,
  FormField,
  Input,
  Select,
  Textarea,
} from "@/components/ui";
import { usePortalState } from "@/context/PortalStateContext";
import type { ResumeDocument } from "@/types";

interface CandidateResumeUploadClientProps {
  initialCvs: ResumeDocument[];
}

export function CandidateResumeUploadClient({
  initialCvs,
}: CandidateResumeUploadClientProps) {
  const { showToast } = usePortalState();
  const [cvs, setCvs] = useState<ResumeDocument[]>(initialCvs);
  const [title, setTitle] = useState("");
  const [templateStyle, setTemplateStyle] =
    useState<ResumeDocument["templateStyle"]>("Minimal ATS");
  const [fileName, setFileName] = useState("");
  const [notes, setNotes] = useState("");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
      if (!title) {
        setTitle(file.name.replace(/\.[^/.]+$/, "").replace(/[_-]+/g, " "));
      }
    }
  };

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    const resolvedFile = fileName.trim() || "Candidate_Updated_Resume_2026.pdf";
    const resolvedTitle = title.trim() || "Targeted Role Resume (2026)";

    const nextDoc: ResumeDocument = {
      id: `cv-${Date.now()}`,
      title: resolvedTitle,
      fileName: resolvedFile,
      templateStyle,
      isDefault: cvs.length === 0,
      updatedAt: "Just now",
      downloadsCount: 0,
      usedInApplications: 0,
      notes: notes.trim() || undefined,
    };

    setCvs((prev) => [nextDoc, ...prev]);
    setTitle("");
    setFileName("");
    setNotes("");
    showToast(
      `Added "${resolvedTitle}" to your resume library (demo session).`,
      "success"
    );
  };

  const handleSetDefault = (id: string) => {
    setCvs((prev) => prev.map((cv) => ({ ...cv, isDefault: cv.id === id })));
    showToast("Default application resume updated.", "success");
  };

  const handleDelete = (id: string, docTitle: string) => {
    setCvs((prev) => prev.filter((cv) => cv.id !== id));
    showToast(`Removed "${docTitle}" from demo library.`, "info");
  };

  return (
    <DashboardShell
      role="candidate"
      title="Resume Upload & CV Manager"
      subtitle="Upload multiple tailored PDF/DOCX CVs for engineering, lead, or fresher applications."
      headerActions={
        <ButtonLink href="/candidate/resume/builder" variant="emerald" size="sm" pill>
          Open ATS Resume Builder
        </ButtonLink>
      }
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Upload Form */}
        <form
          onSubmit={handleUpload}
          className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card lg:col-span-5"
        >
          <h2 className="font-heading text-lg font-bold text-slate-900">
            Upload New CV Version
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Supported formats: PDF, DOCX up to 5 MB (frontend demo preview).
          </p>

          <label className="mt-5 flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-blue-200 bg-blue-50/45 px-4 py-7 text-center transition-colors hover:border-blue-400 hover:bg-blue-50">
            <UploadCloud className="h-8 w-8 text-blue-600" />
            <span className="mt-2 text-sm font-bold text-slate-800">
              {fileName || "Choose PDF or DOCX file"}
            </span>
            <span className="mt-1 text-xs text-slate-500">
              Click to select from your computer
            </span>
            <input
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={handleFileChange}
              className="sr-only"
            />
          </label>

          <div className="mt-5 space-y-4">
            <FormField label="Resume Version Title" htmlFor="cv-title" required>
              <Input
                id="cv-title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Full Stack React + Django CV"
              />
            </FormField>

            <FormField label="Format Style" htmlFor="cv-style">
              <Select
                id="cv-style"
                value={templateStyle}
                onChange={(e) =>
                  setTemplateStyle(
                    e.target.value as ResumeDocument["templateStyle"]
                  )
                }
              >
                <option value="Minimal ATS">Minimal ATS</option>
                <option value="Modern Visual">Modern Visual</option>
                <option value="Executive">Executive</option>
                <option value="Fresher Clean">Fresher Clean</option>
              </Select>
            </FormField>

            <FormField label="Internal Notes" htmlFor="cv-notes">
              <Textarea
                id="cv-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Which roles should use this resume version?"
              />
            </FormField>

            <Button type="submit" variant="primary" fullWidth pill>
              <UploadCloud className="h-4 w-4" />
              Add CV Version (Demo)
            </Button>
          </div>
        </form>

        {/* Uploaded Library */}
        <div className="space-y-4 lg:col-span-7">
          <div className="flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white px-5 py-4 shadow-card">
            <h2 className="font-heading text-base font-bold text-slate-900">
              Saved Resumes ({cvs.length})
            </h2>
            <span className="text-xs text-slate-500">
              Default CV appears first in Quick Apply
            </span>
          </div>

          {cvs.map((cv) => (
            <article
              key={cv.id}
              className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-card"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="flex items-start gap-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                    <FileText className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-heading text-base font-bold text-slate-900">
                        {cv.title}
                      </h3>
                      {cv.isDefault && (
                        <Badge variant="emerald">
                          <CheckCircle2 className="h-3 w-3" />
                          Default
                        </Badge>
                      )}
                      <Badge variant="slate">{cv.templateStyle}</Badge>
                    </div>
                    <p className="mt-1 text-xs font-medium text-slate-500">
                      {cv.fileName} · Updated {cv.updatedAt}
                    </p>
                    {cv.notes && (
                      <p className="mt-2 text-xs leading-relaxed text-slate-600">
                        {cv.notes}
                      </p>
                    )}
                    <p className="mt-2 text-[11px] font-semibold text-slate-400">
                      Used in {cv.usedInApplications} applications ·{" "}
                      {cv.downloadsCount} recruiter downloads
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {!cv.isDefault && (
                    <Button
                      variant="outline"
                      size="sm"
                      pill
                      onClick={() => handleSetDefault(cv.id)}
                    >
                      <Star className="h-3.5 w-3.5" />
                      Set Default
                    </Button>
                  )}
                  <Button
                    variant="secondary"
                    size="sm"
                    pill
                    onClick={() =>
                      showToast(
                        `Downloading preview copy of ${cv.fileName} (demo).`,
                        "info"
                      )
                    }
                  >
                    <Download className="h-3.5 w-3.5" />
                    Preview
                  </Button>
                  <button
                    type="button"
                    onClick={() => handleDelete(cv.id, cv.title)}
                    aria-label={`Delete ${cv.title}`}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-rose-200 bg-rose-50 text-rose-600 transition-colors hover:bg-rose-100 cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </DashboardShell>
  );
}
