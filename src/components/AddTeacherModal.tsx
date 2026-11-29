import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import type { Teacher } from '../data/schoolData';

interface AddTeacherModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddTeacher: (teacher: Teacher) => void;
}

export function AddTeacherModal({
  isOpen,
  onClose,
  onAddTeacher,
}: AddTeacherModalProps) {
  const [name, setName] = useState('');
  const [subject, setSubject] = useState('');
  const [address, setAddress] = useState('');
  const [photoDataUrl, setPhotoDataUrl] = useState('');
  const [fileInputKey, setFileInputKey] = useState(0);

  useEffect(() => {
    if (!isOpen) return;
    function handleEscape(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  function resetForm() {
    setName('');
    setSubject('');
    setAddress('');
    setPhotoDataUrl('');
    setFileInputKey((prev) => prev + 1);
  }

  function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) {
      setPhotoDataUrl('');
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      if (ev.target?.result) {
        setPhotoDataUrl(String(ev.target.result));
      }
    };
    reader.readAsDataURL(file);
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedSubject = subject.trim();
    const trimmedAddress = address.trim();
    if (!trimmedName || !trimmedSubject) return;

    onAddTeacher({
      id: `custom-${Date.now()}`,
      name: trimmedName,
      subject: trimmedSubject,
      address: trimmedAddress || 'Bosila, Mohammadpur, Dhaka-1207',
      photoUrl: photoDataUrl || undefined,
    });

    resetForm();
    onClose();
  }

  function handleCancel() {
    resetForm();
    onClose();
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-teacher-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleCancel();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-charcoal-deep/65 backdrop-blur-md"
    >
      <div className="w-full max-w-md rounded-2xl bg-crisp-white/95 backdrop-blur-2xl border border-crisp-white shadow-2xl p-gutter-lg flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between gap-gutter-sm">
          <div>
            <span className="font-label text-label-sm text-light-primary uppercase tracking-wider">
              OUR TEACHERS
            </span>
            <h3
              id="add-teacher-modal-title"
              className="font-headline text-headline-md text-charcoal-deep"
            >
              Add Teacher
            </h3>
          </div>
          <button
            type="button"
            onClick={handleCancel}
            aria-label="Close modal"
            className="w-9 h-9 rounded-full bg-sky-tint text-charcoal-deep hover:bg-sky-accent/30 flex items-center justify-center transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-1">
            <label
              htmlFor="teacher-name-input"
              className="font-label text-label-md text-charcoal-deep"
            >
              Full Name
            </label>
            <input
              id="teacher-name-input"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Md. Rafiqul Islam"
              className="w-full rounded-lg border border-light-outline-variant bg-crisp-white px-gutter-md py-2.5 font-body text-body-md text-charcoal-deep focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-sky-accent/40"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label
              htmlFor="teacher-subject-input"
              className="font-label text-label-md text-charcoal-deep"
            >
              Subject / Designation
            </label>
            <input
              id="teacher-subject-input"
              type="text"
              required
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g. Mathematics"
              className="w-full rounded-lg border border-light-outline-variant bg-crisp-white px-gutter-md py-2.5 font-body text-body-md text-charcoal-deep focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-sky-accent/40"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label
              htmlFor="teacher-address-input"
              className="font-label text-label-md text-charcoal-deep"
            >
              Address
            </label>
            <input
              id="teacher-address-input"
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="e.g. Bosila, Mohammadpur, Dhaka"
              className="w-full rounded-lg border border-light-outline-variant bg-crisp-white px-gutter-md py-2.5 font-body text-body-md text-charcoal-deep focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-sky-accent/40"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label
              htmlFor="teacher-photo-input"
              className="font-label text-label-md text-charcoal-deep"
            >
              Portrait Photo (Optional)
            </label>
            <input
              key={fileInputKey}
              id="teacher-photo-input"
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="w-full rounded-lg border border-light-outline-variant bg-sky-tint/40 px-gutter-sm py-2 font-body text-body-sm text-charcoal-slate file:mr-3 file:rounded-full file:border-0 file:bg-light-primary file:px-3 file:py-1 file:font-label file:text-label-sm file:text-crisp-white hover:file:bg-sky-primary"
            />
          </div>

          <div className="flex items-center justify-end gap-gutter-sm pt-gutter-xs">
            <button
              type="button"
              onClick={handleCancel}
              className="px-gutter-md py-2.5 rounded-full bg-sky-tint text-charcoal-deep font-label text-label-md hover:bg-sky-accent/30 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-gutter-lg py-2.5 rounded-full bg-light-primary text-crisp-white font-label text-label-md shadow-md hover:bg-sky-primary transition-colors cursor-pointer"
            >
              Save Teacher
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
